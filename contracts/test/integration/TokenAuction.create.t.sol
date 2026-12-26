pragma solidity ^0.8.24;
import "forge-std/Test.sol";
import "../../src/TokenAuction.sol";
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MockUSDC is ERC20 {
    constructor() ERC20("Mock USDC", "mUSDC") {
        _mint(msg.sender, 1_000_000 * 1e6);
    }
}

contract TokenAuctionCreateTest is Test {
    TokenAuction auction;
    MockUSDC usdc;
    address creator = makeAddr("creator");
    address feeRecipient = makeAddr("feeRecipient");
    address stranger = makeAddr("stranger");

    function setUp() public {
        usdc = new MockUSDC();
        auction = new TokenAuction(feeRecipient, 250, INonfungiblePositionManager(makeAddr("positionManager")), IWETH9(address(0)));
        auction.setPaymentTokenAllowed(address(usdc), true);
        usdc.transfer(creator, 10_000 * 1e6);
    }

    function _params() internal view returns (TokenAuction.AuctionParams memory) {
        return TokenAuction.AuctionParams({
            name: "TestToken",
            symbol: "TT",
            metadataURI: "ipfs://test-token",
            maxSupply: 1_000_000e18,
            paymentToken: address(usdc),
            basePrice: 1e24, // 1 USDC per token (× 1e18)
            slope: 1e21,
            maxRaise: 50_000e6,
            liquidityBps: 8_000
        });
    }

    function _preset() internal view returns (TokenAuction.LaunchPreset memory) {
        return TokenAuction.LaunchPreset({
            paymentToken: address(usdc),
            maxSupply: 1_000_000_000e18,
            basePrice: 1e22, // 0.01 USDC per token (× 1e18)
            slope: 1e18,
            maxRaise: 10_500_000,
            liquidityBps: 8_000
        });
    }

    function _expectCreateRevert(TokenAuction.AuctionParams memory p, string memory reason) internal {
        uint256 terms = auction.termsVersion();
        vm.prank(creator);
        vm.expectRevert(bytes(reason));
        auction.createAuction(p, terms);
    }

    // --- createAuction --------------------------------------------------------

    function test_createAuction_emitsEvent() public {
        // Only the indexed topics (auctionId, creator) are checked; the token
        // address is assigned inside createAuction, so data is not matched.
        vm.expectEmit(true, true, false, false);
        emit TokenAuction.AuctionCreated(
            0, creator, address(0), address(usdc), 1e24, 1e21, 50_000e6, 5_000, "ipfs://test-token"
        );
        uint256 terms = auction.termsVersion();
        vm.prank(creator);
        auction.createAuction(_params(), terms);
    }

    function test_createAuction_incrementsIdAndStoresConfig() public {
        uint256 terms = auction.termsVersion();
        vm.prank(creator);
        uint256 id = auction.createAuction(_params(), terms);
        assertEq(id, 0, "first auction id is 0");
        assertEq(auction.auctionCount(), 1, "count incremented");

        (
            TokenAuction.AuctionConfig memory cfg,
            TokenAuction.AuctionState state,
            uint256 raised,
            uint256 sold
        ) = auction.auctions(id);

        assertEq(cfg.creator, creator, "creator stored");
        assertEq(address(cfg.paymentToken), address(usdc), "payment token stored");
        assertEq(cfg.basePrice, 1e24);
        assertEq(cfg.protocolFeeBps, 250, "inherits default fee");
        assertEq(uint256(state), uint256(TokenAuction.AuctionState.ACTIVE), "trading starts immediately");
        assertEq(raised, 0);
        assertEq(sold, 0);
    }

    function test_createAuction_storesMetadataOnToken() public {
        uint256 terms = auction.termsVersion();
        vm.prank(creator);
        uint256 id = auction.createAuction(_params(), terms);
        (TokenAuction.AuctionConfig memory cfg,,,) = auction.auctions(id);
        assertEq(cfg.token.metadataURI(), "ipfs://test-token");
        assertEq(cfg.token.owner(), address(auction), "auction contract owns the token until migration");
    }

    // --- one-click launch -----------------------------------------------------

    function test_launch_revertsWithoutPreset() public {
        uint256 terms = auction.termsVersion();
        vm.prank(creator);
        vm.expectRevert("No launch preset");
        auction.launch("Meme", "MEME", "ipfs://meme", address(usdc), terms);
    }

    function test_launch_usesPresetAndCreatorDetails() public {
        auction.setLaunchPreset(_preset());

        uint256 terms = auction.termsVersion();
        vm.prank(creator);
        uint256 id = auction.launch("Meme", "MEME", "ipfs://meme", address(usdc), terms);

        (TokenAuction.AuctionConfig memory cfg, TokenAuction.AuctionState state,,) = auction.auctions(id);
        assertEq(cfg.creator, creator, "launcher is the creator");
        assertEq(cfg.token.name(), "Meme");
        assertEq(cfg.token.symbol(), "MEME");
        assertEq(cfg.token.metadataURI(), "ipfs://meme");
        assertEq(cfg.token.maxSupply(), 1_000_000_000e18, "supply from preset");
        assertEq(address(cfg.paymentToken), address(usdc), "payment token from preset");
        assertEq(cfg.basePrice, 1e22);
        assertEq(cfg.maxRaise, 10_500_000);
        assertEq(cfg.liquidityBps, 8_000);
        assertEq(uint256(state), uint256(TokenAuction.AuctionState.ACTIVE));
    }

    function test_setLaunchPreset_onlyOwner() public {
        TokenAuction.LaunchPreset memory preset = _preset();
        vm.prank(stranger);
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, stranger));
        auction.setLaunchPreset(preset);
    }

    function test_setLaunchPreset_validatesLikeCreateAuction() public {
        TokenAuction.LaunchPreset memory preset = _preset();
        preset.liquidityBps = auction.MIN_LIQUIDITY_BPS() - 1;
        vm.expectRevert("Invalid liquidity share");
        auction.setLaunchPreset(preset);

        preset = _preset();
        preset.paymentToken = address(0);
        vm.expectRevert("Zero payment token");
        auction.setLaunchPreset(preset);
    }

    // --- terms the creator saw ----------------------------------------------

    /// Changes `change`, then checks that launches signed before it revert.
    function _assertStale(bytes memory change) internal {
        TokenAuction.AuctionParams memory p = _params();
        uint256 seen = auction.termsVersion();
        (bool ok,) = address(auction).call(change);
        assertTrue(ok);

        vm.startPrank(creator);
        vm.expectRevert("Terms changed");
        auction.launch("Meme", "MEME", "", address(usdc), seen);
        vm.expectRevert("Terms changed");
        auction.createAuction(p, seen);
        auction.launch("Meme", "MEME", "", address(usdc), seen + 1);
        auction.createAuction(p, seen + 1);
        vm.stopPrank();
    }

    /// The owner's changes reach new auctions at once. One landing between a
    /// creator signing and their launch would otherwise apply to it, up to a
    /// 10% fee and half the pool fees.
    function test_launch_revertsIfTermsChangedAfterSigning() public {
        TokenAuction.LaunchPreset memory preset = _preset();
        auction.setLaunchPreset(preset);
        _assertStale(abi.encodeCall(auction.setDefaultFeeBps, (1_000)));
        _assertStale(abi.encodeCall(auction.setDefaultLpFeeShareBps, (5_000)));
        preset.maxRaise /= 2;
        _assertStale(abi.encodeCall(auction.setLaunchPreset, (preset)));
    }

    function test_launch_rejectsAVersionThatDoesNotExistYet() public {
        auction.setLaunchPreset(_preset());
        uint256 ahead = auction.termsVersion() + 1;
        vm.expectRevert("Terms changed");
        auction.launch("Meme", "MEME", "", address(usdc), ahead);
    }

    // --- parameter validation ----------------------------------------------

    function test_createAuction_storesLiquidityShare() public {
        TokenAuction.AuctionParams memory p = _params();
        p.liquidityBps = 9_000;
        uint256 terms = auction.termsVersion();
        vm.prank(creator);
        uint256 id = auction.createAuction(p, terms);
        (TokenAuction.AuctionConfig memory cfg,,,) = auction.auctions(id);
        assertEq(cfg.liquidityBps, 9_000);
    }

    /// What doesn't go to the pool is what a creator can take by graduating
    /// their own auction with a flash loan (threat model, accepted risks).
    function test_createAuction_creatorTakesAtMostAFifth() public view {
        assertEq(auction.MIN_LIQUIDITY_BPS(), 8_000);
    }

    function test_createAuction_rejectsLiquidityBelowFloor() public {
        TokenAuction.AuctionParams memory p = _params();
        p.liquidityBps = auction.MIN_LIQUIDITY_BPS() - 1;
        _expectCreateRevert(p, "Invalid liquidity share");
    }

    function test_createAuction_rejectsLiquidityAbove100Percent() public {
        TokenAuction.AuctionParams memory p = _params();
        p.liquidityBps = 10_001;
        _expectCreateRevert(p, "Invalid liquidity share");
    }

    function test_createAuction_acceptsLiquidityBounds() public {
        TokenAuction.AuctionParams memory p = _params();
        p.liquidityBps = auction.MIN_LIQUIDITY_BPS();
        uint256 terms = auction.termsVersion();
        vm.prank(creator);
        auction.createAuction(p, terms);
        p.liquidityBps = 10_000;
        vm.prank(creator);
        auction.createAuction(p, terms);
    }

    function test_createAuction_rejectsBasePriceBelowFloor() public {
        TokenAuction.AuctionParams memory p = _params();
        p.basePrice = 1e6 - 1;
        _expectCreateRevert(p, "Base price too low");
    }

    /// Liquidity so deep that it nears a tick's cap: 100 ETH-sized raise of a
    /// token at 1e-14 payment units per token wei.
    function test_createAuction_rejectsPoolLiquidityTooHigh() public {
        TokenAuction.AuctionParams memory p = _params();
        p.maxSupply = 1e35;
        p.basePrice = 1e22;
        p.slope = 0;
        p.maxRaise = 1e20;
        _expectCreateRevert(p, "Pool liquidity out of range");
    }

    /// Liquidity so thin Uniswap could round the position to nothing: a raise
    /// of 2 units at 100 USDC per token.
    function test_createAuction_rejectsPoolLiquidityTooLow() public {
        TokenAuction.AuctionParams memory p = _params();
        p.basePrice = 1e26;
        p.slope = 0;
        p.maxRaise = 2;
        _expectCreateRevert(p, "Pool liquidity out of range");
    }

    function test_createAuction_rejectsZeroMaxRaise() public {
        TokenAuction.AuctionParams memory p = _params();
        p.maxRaise = 0;
        _expectCreateRevert(p, "Zero max raise");
    }

    /// The supply must hold the sold-out sale plus the tokens minted for the
    /// Uniswap pool at migration.
    function test_createAuction_rejectsSupplyWithoutRoomForLiquidity() public {
        TokenAuction.AuctionParams memory p = _params();
        // At these prices a sold-out sale moves ~9,050 tokens and the 80%
        // liquidity reserve needs ~3,980 more: 10,000 fits the sale alone.
        p.maxSupply = 10_000e18;
        _expectCreateRevert(p, "Supply too small for liquidity");
    }

    function test_createAuction_rejectsOverflowingCurve() public {
        TokenAuction.AuctionParams memory p = _params();
        p.slope = type(uint256).max / 1e30;
        _expectCreateRevert(p, "Curve overflows");
    }
}
