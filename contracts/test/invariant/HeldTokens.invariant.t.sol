pragma solidity ^0.8.24;

import "forge-std/Test.sol";
import "../../src/TokenAuction.sol";
import "../../src/BondingCurve.sol";
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract HeldMockUSDC is ERC20 {
    constructor() ERC20("Mock USDC", "mUSDC") {}

    function mint(address to, uint256 amount) external {
        _mint(to, amount);
    }
}

/// @dev A pool whose price the fuzzer moves at will.
contract MovablePool {
    uint160 public sqrtPriceX96;

    function setPrice(uint160 price) external {
        sqrtPriceX96 = price;
    }

    function slot0() external view returns (uint160, int24, uint16, uint16, uint16, uint8, bool) {
        return (sqrtPriceX96, ReservePlacement.tickAt(sqrtPriceX96), 0, 0, 0, 0, true);
    }
}

/// @dev Uniswap's rule for a one-sided position: a range holds only token0
///      when the pool's tick is below it, and only token1 when at or above
///      its end. Anything else is refused. Fees are paid from what it holds.
contract OneSidedPositionManager {
    MovablePool public pool = new MovablePool();
    uint256 public nextId = 1;
    mapping(uint256 => address) public tokenOf;

    function createAndInitializePoolIfNecessary(address, address, uint24, uint160) external view returns (address) {
        return address(pool);
    }

    function mint(INonfungiblePositionManager.MintParams calldata p)
        external
        returns (uint256 id, uint128, uint256, uint256)
    {
        (, int24 tick,,,,,) = pool.slot0();
        require(p.tickLower < p.tickUpper, "TLU");
        require(p.amount0Desired == 0 || p.amount1Desired == 0, "one side only");
        require(p.amount0Desired == 0 || tick < p.tickLower, "range holds token1");
        require(p.amount1Desired == 0 || tick >= p.tickUpper, "range holds token0");
        id = nextId++;
        tokenOf[id] = p.amount0Desired > 0 ? p.token0 : p.token1;
        IERC20(tokenOf[id]).transferFrom(msg.sender, address(this), p.amount0Desired + p.amount1Desired);
        return (id, 1, p.amount0Desired, p.amount1Desired);
    }

    function collect(INonfungiblePositionManager.CollectParams calldata p) external returns (uint256, uint256) {
        address token = tokenOf[p.tokenId];
        uint256 fee = IERC20(token).balanceOf(address(this)) / 1_000;
        IERC20(token).transfer(p.recipient, fee);
        bool isToken0 = token == INamedToken(address(this)).token0();
        return isToken0 ? (fee, uint256(0)) : (uint256(0), fee);
    }

    address public token0;

    function setToken0(address token) external {
        token0 = token;
    }
}

interface INamedToken {
    function token0() external view returns (address);
}

/// @dev Drives a migrated auction whose pool was opened too high: the price
///      moves anywhere, and anyone places, collects, claims, donates or sweeps.
contract HeldTokensHandler is Test {
    TokenAuction public auction;
    OneSidedPositionManager public manager;
    AuctionToken public token;
    IERC20 public usdc;
    address public creator;
    address public owner;
    address public holder;
    uint160 public target;
    bool public tokenIsToken0;

    uint256 public ghostPlacements;
    bool public ghostPlacedTooHigh;
    uint256 public ghostDonated;
    uint256 public ghostSwept;

    constructor(TokenAuction _auction, OneSidedPositionManager _manager, address _creator, address _owner, address _holder) {
        auction = _auction;
        manager = _manager;
        creator = _creator;
        owner = _owner;
        holder = _holder;
        (TokenAuction.AuctionConfig memory cfg,,, uint256 sold) = auction.auctions(0);
        token = cfg.token;
        usdc = cfg.paymentToken;
        tokenIsToken0 = address(token) < address(usdc);
        target = ReservePlacement.sqrtPriceFor(BondingCurve.spotPrice(sold, cfg.basePrice, cfg.slope), tokenIsToken0);
    }

    /// Anywhere from 1/16 to 16 times the target's square root.
    function movePrice(uint256 seed) external {
        manager.pool().setPrice(uint160(bound(seed, uint256(target) / 16, uint256(target) * 16)));
    }

    function place() external {
        uint160 price = manager.pool().sqrtPriceX96();
        try auction.placeHeldTokens(0) {
            ghostPlacements++;
            // Two tick spacings (4%) above the target, 2% as a square root.
            ghostPlacedTooHigh = ghostPlacedTooHigh
                || (tokenIsToken0
                        ? uint256(price) > (uint256(target) * 1021) / 1000
                        : uint256(price) < (uint256(target) * 1000) / 1021);
        } catch {}
    }

    function collectFees() external {
        auction.collectFees(0);
    }

    function claim() external {
        vm.startPrank(creator);
        try auction.claim(IERC20(address(token))) {} catch {}
        try auction.claim(usdc) {} catch {}
        vm.stopPrank();
        try auction.claimProtocolFees(IERC20(address(token))) {} catch {}
        try auction.claimProtocolFees(usdc) {} catch {}
    }

    function donate(uint256 amount) external {
        amount = bound(amount, 0, token.balanceOf(holder) / 10);
        vm.prank(holder);
        token.transfer(address(auction), amount);
        ghostDonated += amount;
    }

    function sweep() external {
        uint256 before = token.balanceOf(owner);
        vm.prank(owner);
        try auction.sweep(IERC20(address(token)), owner) {
            ghostSwept += token.balanceOf(owner) - before;
        } catch {}
    }
}

abstract contract HeldTokensInvariantBase is Test {
    TokenAuction auction;
    OneSidedPositionManager manager;
    HeldTokensHandler handler;
    AuctionToken token;
    uint256 heldAtMigration;

    address creator = makeAddr("creator");
    address feeRecipient = makeAddr("feeRecipient");
    address holder = makeAddr("holder");
    address owner = makeAddr("owner");

    function paymentAddress() internal pure virtual returns (address);

    function setUp() public {
        deployCodeTo("HeldTokens.invariant.t.sol:HeldMockUSDC", paymentAddress());
        HeldMockUSDC usdc = HeldMockUSDC(paymentAddress());
        manager = new OneSidedPositionManager();
        auction = new TokenAuction(
            feeRecipient, 100, INonfungiblePositionManager(address(manager)), IWETH9(address(0))
        );
        auction.setPaymentTokenAllowed(address(usdc), true);
        uint256 terms = auction.termsVersion();
        vm.prank(creator);
        auction.createAuction(
            TokenAuction.AuctionParams({
                name: "TestToken",
                symbol: "TT",
                metadataURI: "",
                maxSupply: 1_000_000_000e18,
                paymentToken: address(usdc),
                basePrice: 2e15,
                slope: 4e7,
                maxRaise: 10e6,
                liquidityBps: 8_000
            }),
            terms
        );
        (TokenAuction.AuctionConfig memory cfg,,,) = auction.auctions(0);
        token = cfg.token;
        usdc.mint(holder, 100e6);
        vm.startPrank(holder);
        usdc.approve(address(auction), type(uint256).max);
        auction.buyTokens(0, 900_000_000e18, type(uint256).max);
        vm.stopPrank();

        bool tokenIsToken0 = address(token) < address(usdc);
        manager.setToken0(tokenIsToken0 ? address(token) : address(usdc));
        auction.transferOwnership(owner);
        vm.prank(owner);
        auction.acceptOwnership();
        handler = new HeldTokensHandler(auction, manager, creator, owner, holder);
        uint160 target = handler.target();
        manager.pool().setPrice(tokenIsToken0 ? target * 16 : target / 16);
        auction.migrate(0);
        heldAtMigration = auction.heldTokens(0);
        assertGt(heldAtMigration, 0, "tokens held");

        bytes4[] memory selectors = new bytes4[](6);
        selectors[0] = HeldTokensHandler.movePrice.selector;
        selectors[1] = HeldTokensHandler.place.selector;
        selectors[2] = HeldTokensHandler.collectFees.selector;
        selectors[3] = HeldTokensHandler.claim.selector;
        selectors[4] = HeldTokensHandler.donate.selector;
        selectors[5] = HeldTokensHandler.sweep.selector;
        targetSelector(FuzzSelector({addr: address(handler), selectors: selectors}));
        targetContract(address(handler));
    }

    /// Tokens owed are exactly those held for the pool plus unclaimed fees.
    function invariant_custodiedIncludesHeldTokens() public view {
        assertEq(
            auction.custodied(address(token)),
            auction.heldTokens(0) + auction.claimable(address(token), creator) + auction.protocolFees(address(token))
        );
    }

    /// The balance is what is owed plus donations not yet swept, so neither
    /// sweeping nor claiming ever reaches held tokens.
    function invariant_onlyDonationsCanBeSwept() public view {
        assertEq(
            token.balanceOf(address(auction)),
            auction.custodied(address(token)) + handler.ghostDonated() - handler.ghostSwept()
        );
    }

    /// Held tokens leave all at once, once, and never while the pool is above
    /// the auction price.
    function invariant_heldTokensLeaveOnceAtTheAuctionPrice() public view {
        assertEq(auction.heldTokens(0), handler.ghostPlacements() == 0 ? heldAtMigration : 0);
        assertLe(handler.ghostPlacements(), 1);
        assertFalse(handler.ghostPlacedTooHigh());
    }
}

/// Payment token sorts first: the auction token is token1.
contract HeldTokensInvariantPaymentToken0 is HeldTokensInvariantBase {
    function paymentAddress() internal pure override returns (address) {
        return address(uint160(0x10000));
    }
}

/// Payment token sorts last: the auction token is token0.
contract HeldTokensInvariantPaymentToken1 is HeldTokensInvariantBase {
    function paymentAddress() internal pure override returns (address) {
        return address(uint160(type(uint160).max - 0xFFFF));
    }
}
