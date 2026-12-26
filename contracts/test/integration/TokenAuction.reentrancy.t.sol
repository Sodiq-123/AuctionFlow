pragma solidity ^0.8.24;

import "forge-std/Test.sol";
import "../../src/TokenAuction.sol";
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "../mocks/MockUniswap.sol";

/// A payment token that calls back into the auction while it is being moved,
/// and records how the call failed.
contract CallbackToken is ERC20 {
    address private target;
    bytes private data;
    bool public called;
    bytes public result;

    constructor() ERC20("Callback", "CALL") {
        _mint(msg.sender, 1e30);
    }

    function arm(address target_, bytes calldata data_) external {
        (target, data, called) = (target_, data_, false);
    }

    function _update(address from, address to, uint256 value) internal override {
        super._update(from, to, value);
        if (target == address(0)) return;
        address t = target;
        target = address(0);
        bool ok;
        (ok, result) = t.call(data);
        called = true;
        require(!ok, "reentered");
    }
}

/// Every function that moves value refuses to run inside another. No known
/// attack needs the guard, as state changes come before transfers, but nothing
/// failed when it was removed (found in the independent review).
contract TokenAuctionReentrancyTest is Test {
    TokenAuction auction;
    CallbackToken pay;
    uint256 id;

    function setUp() public {
        pay = new CallbackToken();
        auction = new TokenAuction(
            makeAddr("feeRecipient"), 250, INonfungiblePositionManager(address(new AcceptingPositionManager())),
            IWETH9(address(0))
        );
        auction.setPaymentTokenAllowed(address(pay), true);
        id = auction.createAuction(
            TokenAuction.AuctionParams({
                name: "TestToken",
                symbol: "TT",
                metadataURI: "",
                maxSupply: 1_000_000_000e18,
                paymentToken: address(pay),
                basePrice: 1e22,
                slope: 1e18,
                maxRaise: 10_500_000,
                liquidityBps: 8_000
            }),
            auction.termsVersion()
        );
        pay.approve(address(auction), type(uint256).max);
        auction.buyTokens(id, 100e18, type(uint256).max);
    }

    function _guarded() internal view returns (bytes[] memory calls) {
        calls = new bytes[](11);
        calls[0] = abi.encodeCall(auction.buyTokens, (id, 1e18, type(uint256).max));
        calls[1] = abi.encodeCall(auction.buyTokensWithETH, (id, 1e18));
        calls[2] = abi.encodeCall(auction.sellTokens, (id, 1e18, 0));
        calls[3] = abi.encodeCall(auction.sellTokensForETH, (id, 1e18, 0));
        calls[4] = abi.encodeCall(auction.withdrawProceeds, (id));
        calls[5] = abi.encodeCall(auction.migrate, (id));
        calls[6] = abi.encodeCall(auction.placeHeldTokens, (id));
        calls[7] = abi.encodeCall(auction.collectFees, (id));
        calls[8] = abi.encodeCall(auction.claim, (pay));
        calls[9] = abi.encodeCall(auction.claimProtocolFees, (pay));
        calls[10] = abi.encodeCall(auction.sweep, (pay, address(this)));
    }

    function _assertRefused() internal view {
        assertTrue(pay.called(), "called back");
        assertEq(
            bytes4(pay.result()), ReentrancyGuard.ReentrancyGuardReentrantCall.selector, "stopped by the guard itself"
        );
    }

    /// Each guarded function, called while a sale is paying out.
    function test_reentrancy_everyGuardedFunctionIsRefused() public {
        bytes[] memory calls = _guarded();
        for (uint256 i; i < calls.length; i++) {
            pay.arm(address(auction), calls[i]);
            auction.sellTokens(id, 1e18, 0);
            _assertRefused();
        }
    }

    /// The other functions that move the payment token hold the guard too.
    function test_reentrancy_everyPayingFunctionHoldsTheGuard() public {
        bytes memory reenter = abi.encodeCall(auction.claim, (pay));
        pay.arm(address(auction), reenter);
        auction.buyTokens(id, 1e18, type(uint256).max);
        _assertRefused();

        pay.arm(address(auction), reenter);
        auction.claimProtocolFees(pay);
        _assertRefused();

        pay.transfer(address(auction), 1e6);
        pay.arm(address(auction), reenter);
        auction.sweep(pay, address(this));
        _assertRefused();

        auction.buyTokens(id, 5_000e18, type(uint256).max); // graduates
        pay.arm(address(auction), reenter);
        auction.withdrawProceeds(id);
        _assertRefused();

        pay.arm(address(auction), reenter);
        auction.migrate(id);
        _assertRefused();
    }
}
