pragma solidity ^0.8.24;

import "../../src/HeldTokensPlacer.sol";
import "./TokenAuction.migrate.fork.t.sol";
import "../../src/ReservePlacement.sol";

interface IPoolRaw {
    function mint(address recipient, int24 tickLower, int24 tickUpper, uint128 amount, bytes calldata data)
        external
        returns (uint256 amount0, uint256 amount1);
    function maxLiquidityPerTick() external view returns (uint128);
    function token0() external view returns (address);
    function token1() external view returns (address);
}

/// Adds raw liquidity straight to a pool, paying from its own balance.
contract RawMinter {
    function mint(address pool, int24 lower, int24 upper, uint128 liquidity) external returns (uint256, uint256) {
        return IPoolRaw(pool).mint(address(this), lower, upper, liquidity, "");
    }

    function uniswapV3MintCallback(uint256 owed0, uint256 owed1, bytes calldata) external {
        if (owed0 > 0) IERC20(IPoolRaw(msg.sender).token0()).transfer(msg.sender, owed0);
        if (owed1 > 0) IERC20(IPoolRaw(msg.sender).token1()).transfer(msg.sender, owed1);
    }
}

/// Sells its tokens until the pool reaches a price, then stops.
contract StoppingSeller is IUniswapV3SwapCallback {
    function sell(address pool, bool tokenIsToken0, uint160 limit) external {
        IERC20 token = IERC20(tokenIsToken0 ? IPoolRaw(pool).token0() : IPoolRaw(pool).token1());
        IUniswapV3Pool(pool).swap(address(this), tokenIsToken0, int256(token.balanceOf(address(this))), limit, "");
    }

    function uniswapV3SwapCallback(int256 owed0, int256 owed1, bytes calldata) external {
        if (owed0 > 0) IERC20(IPoolRaw(msg.sender).token0()).transfer(msg.sender, uint256(owed0));
        if (owed1 > 0) IERC20(IPoolRaw(msg.sender).token1()).transfer(msg.sender, uint256(owed1));
    }
}

/// Attacks on migration found in review, against real Uniswap v3 on a Base
/// mainnet fork. Each once worked; these keep them from coming back.
abstract contract MigrateAttacksForkBase is MigrateForkBase {
    /// Base's per-transaction gas cap (EIP-7825), less the 21k intrinsic cost.
    uint256 constant TX_GAS = 16_777_216 - 21_000;

    function _reserve(uint256 id) internal view returns (uint256) {
        (TokenAuction.AuctionConfig memory cfg,, uint256 raised,) = auction.auctions(id);
        return (raised * cfg.liquidityBps) / 10_000;
    }

    function _token(uint256 id) internal view returns (AuctionToken) {
        (TokenAuction.AuctionConfig memory cfg,,,) = auction.auctions(id);
        return cfg.token;
    }

    /// Migrate as one Base transaction would: within its gas cap.
    function _migrateWithinGasCap(uint256 id) internal returns (bool ok) {
        (ok,) = address(auction).call{gas: TX_GAS}(abi.encodeCall(auction.migrate, (id)));
    }

    /// Fill a tick to Uniswap's per-tick liquidity cap with a payment-only
    /// range next to it. Returns the payment it took.
    function _fillTick(address pool, AuctionToken token, int24 tick) internal returns (uint256 spent) {
        RawMinter minter = new RawMinter();
        usdc.mint(address(minter), 1e40);
        uint128 cap = IPoolRaw(pool).maxLiquidityPerTick();
        (uint256 a0, uint256 a1) = _tokenIsToken0(token)
            ? minter.mint(pool, tick, tick + 200, cap) // below the price: USDC only
            : minter.mint(pool, tick - 200, tick, cap); // above it: USDC only
        spent = a0 + a1;
    }

    /// The reserve's far tick, as ReservePlacement computes it.
    function _farTick(uint256 id, AuctionToken token) internal view returns (int24) {
        bool t0 = _tokenIsToken0(token);
        int24 t = ReservePlacement.tickAt(_sqrtPriceX96(_spot(id), t0));
        int24 edge = t0 ? ReservePlacement.floorTick(t - 2) : ReservePlacement.floorTick(t + 2) + 200;
        return t0 ? edge - 92_200 : edge + 92_200;
    }

    /// Buy with `spend` USDC straight from the pool; returns tokens received.
    function _buyFrom(address pool, AuctionToken token, uint256 spend) internal returns (uint256 got) {
        (address t0, address t1) = _sorted(token);
        uint256 before = token.balanceOf(address(swapper));
        swapper.swap(IUniswapV3Pool(pool), t0, t1, !_tokenIsToken0(token), spend);
        got = token.balanceOf(address(swapper)) - before;
    }

    // --- Uniswap refusing the position -------------------------------------

    /// The reserve once ran to Uniswap's extreme tick, where a payment-only
    /// position fills the tick's liquidity cap for ~2e13 raw units (0.00002
    /// ETH, or a $21M flash loan of USDC). Uniswap then refused migration's
    /// position and the reserve was credited to the creator: the whole raise
    /// for them, no pool for holders.
    function test_attack_fillingTheExtremeTickNoLongerRefusesThePosition() public {
        uint256 id = _launchCheap();
        AuctionToken token = _token(id);
        address pool = _preInitialize(token, _spot(id));
        uint256 spent = _fillTick(pool, token, _tokenIsToken0(token) ? int24(-887200) : int24(887200));
        assertLt(spent, 1e14, "the extreme tick is cheap to fill");

        assertTrue(_migrateWithinGasCap(id), "migration completes");
        assertTrue(auction.positionId(id) != 0, "position placed");
        assertEq(auction.claimable(address(usdc), creator), 0, "nothing credited to the creator");
        assertApproxEqAbs(usdc.balanceOf(pool) - spent, _reserve(id), 2, "the whole reserve is in the pool");
    }

    /// The tick the reserve does use costs far more to fill than the reserve
    /// is worth, and filling it only stalls migration: nothing is paid out.
    function test_attack_fillingTheReservesTickCostsOverWhatItBlocks() public {
        uint256 id = _launchCheap();
        AuctionToken token = _token(id);
        address pool = _preInitialize(token, _spot(id));
        uint256 spent = _fillTick(pool, token, _farTick(id, token));
        emit log_named_uint("USDC raw units to fill the reserve's tick", spent);
        assertGt(spent, _reserve(id) * 100_000, "over 100,000 times the reserve");

        vm.expectRevert("Liquidity not placed");
        auction.migrate(id);
        assertEq(auction.claimable(address(usdc), creator), 0, "nothing credited");
    }

    // --- gas ----------------------------------------------------------------

    /// Correcting a pool opened too high once sold through every position
    /// parked above the target, ~27k gas each: 620 dust positions (~$1-2 of
    /// gas) pushed migration past Base's transaction gas cap for good. A pool
    /// opened too high is no longer corrected.
    function test_attack_dustPositionsCannotPushMigratePastTheGasCap() public {
        uint256 id = _launchCheap();
        AuctionToken token = _token(id);
        bool t0 = _tokenIsToken0(token);
        int24 target = _tickAt(token, _sqrtPriceX96(_spot(id), t0));
        address pool = _preInitialize(token, _spot(id) * 1_000_000);
        RawMinter minter = new RawMinter();
        usdc.mint(address(minter), 1e30);
        int24 start = t0 ? _ceilTick(target) : _floorTick(target);
        for (uint256 i; i < 620; i++) {
            int24 lo = t0 ? start + int24(int256(i)) * 200 : start - int24(int256(i + 1)) * 200;
            minter.mint(pool, lo, lo + 200, 1);
        }

        uint256 gasBefore = gasleft();
        assertTrue(_migrateWithinGasCap(id), "migration fits in one transaction");
        emit log_named_uint("migrate gas", gasBefore - gasleft());
        assertTrue(auction.positionId(id) != 0, "position placed");
    }

    // --- any starting pool ----------------------------------------------------

    /// Whatever price the pool was opened at, and whatever USDC was parked
    /// beside it, migration fits in one transaction, puts the whole reserve
    /// in the pool, pays the creator nothing, never sells the reserve's
    /// tokens below the auction price, and lets a holder sell near it.
    function testFuzz_attack_anyStartingPool(uint256 factorBps, bool above, uint256 parked) public {
        uint256 id = _launchCheap();
        AuctionToken token = _token(id);
        uint256 price = _spot(id);
        factorBps = bound(factorBps, 10_001, 10_000 * 1_000_000); // 1.0001x to 1,000,000x
        uint256 opened = above ? (price * factorBps) / 10_000 : (price * 10_000) / factorBps;
        parked = bound(parked, 0, 1_000_000e6);
        // Parking needs room between the two prices for a tick-spaced range.
        if (above && parked > 1e3 && factorBps >= 10_500) {
            _park(token, price, factorBps - 10_000, parked);
        } else {
            _preInitialize(token, opened);
        }

        assertTrue(_migrateWithinGasCap(id), "migration fits in one transaction");
        address pool = auction.poolOf(id);
        assertTrue(auction.positionId(id) != 0, "position placed");
        assertEq(auction.claimable(address(usdc), creator), 0, "nothing credited to the creator");
        uint256 held = auction.heldTokens(id);
        assertEq(token.balanceOf(address(auction)), held, "spare tokens burned");
        assertEq(auction.custodied(address(token)), held, "held tokens are owed to the pool");
        assertGe(usdc.balanceOf(pool) + 2, _reserve(id), "the whole reserve is in the pool");

        // 0.01 USDC buys no more tokens than the auction price allows.
        uint256 got = _buyFrom(pool, token, 10_000);
        assertLe(got * price, 10_000 * 1e36, "no tokens below the auction price");

        // A holder can sell near the auction price (within the pool's fee,
        // the reserve's edge and the trade's impact).
        uint256 sale = 1_000e18;
        uint256 received = _sellInto(pool, token, sale);
        assertGe(received, (sale * price * 96) / 100 / 1e36, "holders exit near the auction price");

        // However the pool was opened, a sale back to the auction price is
        // enough to give it an honest migration's depth.
        if (held > 0) {
            if (_poolPrice(pool, token) > price) _sellInto(pool, token, token.balanceOf(buyer) / 2);
            if (_poolPrice(pool, token) > price) return; // more was parked than half the supply can buy
            auction.placeHeldTokens(id);
        }
        _assertHonestDepth(id, pool, token, price);
    }

    /// 1 USDC buys at least 40% of what the auction price would give, and
    /// never more: the reserve's tokens are for sale from that price up.
    function _assertHonestDepth(uint256 id, address pool, AuctionToken token, uint256 price) internal {
        // Back up through the payment side first, so only the token side is measured.
        while (_poolPrice(pool, token) < price) _buyFrom(pool, token, 1e6);
        uint256 got = _buyFrom(pool, token, 1e6);
        assertLe(got * price, 1e6 * 1e36, "no tokens below the auction price");
        assertGe(got * price, (1e6 * 1e36 * 40) / 100, "real depth above it");
        assertEq(auction.heldTokens(id), 0);
    }

    // --- tokens held back -------------------------------------------------------

    /// Open the pool at the end of Uniswap's range, and park one unit of USDC
    /// above the target so no one can walk the empty pool back for free.
    function _openAtExtreme(uint256 id) internal returns (AuctionToken token, address pool) {
        token = _token(id);
        bool t0 = _tokenIsToken0(token);
        (address a, address b) = _sorted(token);
        pool = NPM.createAndInitializePoolIfNecessary(
            a, b, FEE, t0 ? 1461446703485210103287273052203988822378723970342 - 1 : 4295128739
        );
        RawMinter minter = new RawMinter();
        usdc.mint(address(minter), 1e30);
        int24 target = _tickAt(token, _sqrtPriceX96(_spot(id), t0));
        int24 lo = t0 ? _ceilTick(target) + 200 : _floorTick(target) - 400;
        minter.mint(pool, lo, lo + 200, 1e6);
    }

    /// The reserve's tokens once went above whatever price the pool was opened
    /// at. At an extreme one they couldn't be placed and were burned, for
    /// ~4.7M gas: 100 USDC then bought 0.99M tokens instead of 264M.
    function test_attack_extremePoolPriceNoLongerStripsTheTokenSide() public {
        uint256 id = _launchCheap();
        uint256 price = _spot(id);
        uint256 snapshot = vm.snapshotState();
        auction.migrate(id);
        usdc.mint(address(swapper), 100e6);
        _sellInto(auction.poolOf(id), _token(id), 1_000_000e18);
        uint256 honest = _buyFrom(auction.poolOf(id), _token(id), 100e6);
        vm.revertToState(snapshot);

        (AuctionToken token, address pool) = _openAtExtreme(id);
        assertTrue(_migrateWithinGasCap(id), "migrates");
        uint256 held = auction.heldTokens(id);
        assertGt(held, 0, "tokens held, not burned");
        vm.expectRevert("Pool above auction price");
        auction.placeHeldTokens(id);

        _sellInto(pool, token, 1_000_000e18);
        vm.prank(attacker); // anyone may place them
        auction.placeHeldTokens(id);
        assertEq(auction.custodied(address(token)), 0, "nothing left owed");
        assertLt(token.balanceOf(address(auction)), 1e18, "all of it is in the pool, bar rounding dust");
        usdc.mint(address(swapper), 100e6);
        uint256 got = _buyFrom(pool, token, 100e6);
        assertApproxEqRel(got, honest, 0.03e18, "as deep as an honest pool");
        assertLe(got * price, 101e6 * 1e36, "never below the auction price");

        vm.expectRevert("Nothing held");
        auction.placeHeldTokens(id);
    }

    /// Tokens can be transferred once migration is done, so anyone can fill
    /// Uniswap's last tick with a dust of them. A position reaching it would be
    /// refused from then on, and the tokens held for good.
    function test_attack_fillingTheLastTickCannotBlockHeldTokens() public {
        uint256 id = _launchCheap();
        (AuctionToken token, address pool) = _openAtExtreme(id);
        auction.migrate(id);
        _sellInto(pool, token, 1_000_000e18);

        bool t0 = _tokenIsToken0(token);
        RawMinter minter = new RawMinter();
        vm.prank(buyer);
        token.transfer(address(minter), 1e18);
        uint128 cap = IPoolRaw(pool).maxLiquidityPerTick();
        (uint256 a0, uint256 a1) =
            t0 ? minter.mint(pool, 887_000, 887_200, cap) : minter.mint(pool, -887_200, -887_000, cap);
        assertLt(a0 + a1, 1e15, "costs a thousandth of a token");

        auction.placeHeldTokens(id);
        _assertHonestDepth(id, pool, token, _spot(id));
    }

    /// Pushing the price back up before the tokens go in only delays them:
    /// the next sale clears it, and nothing is lost meanwhile.
    function test_attack_raisingThePriceAgainOnlyDelaysHeldTokens() public {
        uint256 id = _launchCheap();
        (AuctionToken token, address pool) = _openAtExtreme(id);
        auction.migrate(id);
        uint256 held = auction.heldTokens(id);
        for (uint256 i; i < 3; i++) {
            _sellInto(pool, token, 1_000_000e18);
            _buyFrom(pool, token, 1e6); // buys it all and runs to the end of the range
            vm.expectRevert("Pool above auction price");
            auction.placeHeldTokens(id);
        }
        assertEq(auction.heldTokens(id), held, "still all there");
        _sellInto(pool, token, 2_000_000e18);
        auction.placeHeldTokens(id);
        _assertHonestDepth(id, pool, token, _spot(id));
    }

    // --- selling and placing in one transaction ------------------------------

    function _placer(uint256 allowance) internal returns (HeldTokensPlacer placer) {
        placer = new HeldTokensPlacer(auction);
        AuctionToken token = _token(0);
        vm.prank(buyer);
        token.approve(address(placer), allowance);
    }

    /// Nothing can come between the sale and the placement, and the caller
    /// parts with no more than the sale needed, at the auction price or better.
    function testFuzz_placer_sellsOnlyWhatIsNeededAndPlaces(uint256 parked, uint256 premiumBps) public {
        uint256 id = _launchCheap();
        AuctionToken token = _token(id);
        uint256 price = _spot(id);
        premiumBps = bound(premiumBps, 500, 10_000_000); // 5% to 1,000x above
        _park(token, price, premiumBps, bound(parked, 1e3, 5e6)); // up to 5 USDC
        auction.migrate(id);
        assertGt(auction.heldTokens(id), 0, "tokens held");
        address pool = auction.poolOf(id);

        uint256 tokensBefore = token.balanceOf(buyer);
        uint256 usdcBefore = usdc.balanceOf(buyer);
        HeldTokensPlacer placer = _placer(tokensBefore);
        vm.prank(buyer);
        (uint256 sold, uint256 received) = placer.sellAndPlace(id, tokensBefore);

        assertEq(tokensBefore - token.balanceOf(buyer), sold, "only what was sold is taken");
        assertEq(usdc.balanceOf(buyer) - usdcBefore, received, "the caller is paid");
        assertGe((received + 2) * 1e36, (sold * price * 989) / 1000, "auction price or better, less the 1% fee");
        assertEq(token.balanceOf(address(placer)) + usdc.balanceOf(address(placer)), 0, "keeps nothing");
        _assertHonestDepth(id, pool, token, price);
    }

    function test_placer_worksAtTheExtremePrice() public {
        uint256 id = _launchCheap();
        (AuctionToken token, address pool) = _openAtExtreme(id);
        auction.migrate(id);
        HeldTokensPlacer placer = _placer(type(uint256).max);
        vm.prank(buyer);
        placer.sellAndPlace(id, 1_000_000e18);
        _assertHonestDepth(id, pool, token, _spot(id));

        vm.prank(buyer);
        vm.expectRevert("Nothing held");
        placer.sellAndPlace(id, 1_000_000e18);
    }

    /// Too small a sale reverts whole, so the caller never sells for nothing.
    function test_placer_revertsWithoutSellingWhenItIsNotEnough() public {
        uint256 id = _launchCheap();
        AuctionToken token = _token(id);
        _park(token, _spot(id), 100_000, 1_000_000e6);
        auction.migrate(id);
        uint256 before = token.balanceOf(buyer);
        HeldTokensPlacer placer = _placer(type(uint256).max);
        vm.startPrank(buyer);
        vm.expectRevert("Pool above auction price");
        placer.sellAndPlace(id, 1e18);
        vm.expectRevert("Pool above auction price");
        placer.sellAndPlace(id, 0);
        vm.expectRevert("Amount too large");
        placer.sellAndPlace(id, type(uint256).max);
        vm.stopPrank();
        assertEq(token.balanceOf(buyer), before, "nothing sold");
    }

    /// Once the price is back, no tokens are needed at all.
    function test_placer_placesWithoutSellingOnceThePriceIsBack() public {
        uint256 id = _launchCheap();
        (AuctionToken token, address pool) = _openAtExtreme(id);
        auction.migrate(id);
        _sellInto(pool, token, 1_000_000e18);
        HeldTokensPlacer placer = new HeldTokensPlacer(auction);
        vm.prank(attacker);
        (uint256 sold,) = placer.sellAndPlace(id, 0);
        assertEq(sold, 0);
        assertEq(auction.heldTokens(id), 0);
    }

    /// The callback spends allowances, so only the pool being sold into, and
    /// only during that sale, may call it.
    function test_placer_callbackRejectsStrangers() public {
        uint256 id = _launchCheap();
        (AuctionToken token, address pool) = _openAtExtreme(id);
        auction.migrate(id);
        HeldTokensPlacer placer = _placer(type(uint256).max);
        bytes memory data = abi.encode(address(token), buyer);
        vm.prank(attacker);
        vm.expectRevert("Unauthorized callback");
        placer.uniswapV3SwapCallback(1e18, 0, data);
        // Outside a sale even the pool is refused.
        vm.prank(pool);
        vm.expectRevert("Unauthorized callback");
        placer.uniswapV3SwapCallback(1e18, 0, data);
    }

    /// Open the pool at the end of Uniswap's range and leave a liquidity of 1
    /// in every other range above the target: dust that makes a sale touch
    /// `2 * ranges` ticks on its way down.
    function _dustLadder(uint256 id, uint256 ranges) internal returns (AuctionToken token, address pool) {
        token = _token(id);
        bool t0 = _tokenIsToken0(token);
        (address a, address b) = _sorted(token);
        pool = NPM.createAndInitializePoolIfNecessary(
            a, b, FEE, t0 ? 1461446703485210103287273052203988822378723970342 - 1 : 4295128739
        );
        int24 target = _tickAt(token, _sqrtPriceX96(_spot(id), t0));
        RawMinter minter = new RawMinter();
        usdc.mint(address(minter), 1e6);
        for (uint256 i; i < ranges; i++) {
            int24 lo = t0 ? _ceilTick(target) + 200 + int24(int256(i)) * 400 : _floorTick(target) - 400 - int24(int256(i)) * 400;
            minter.mint(pool, lo, lo + 200, 1);
        }
        assertLt(1e6 - usdc.balanceOf(address(minter)), 1e4, "costs the attacker under a cent, plus gas");
    }

    function _asBuyerWithinGasCap(address to, bytes memory data) internal returns (bool ok) {
        vm.prank(buyer);
        (ok,) = to.call{gas: TX_GAS}(data);
    }

    /// Found in the independent review: for about 0.0002 ETH of gas, a ladder
    /// of dust takes more gas to sell through than one transaction has, and
    /// `sellAndPlace` alone can never get past it. `sellDown` clears it in
    /// steps that each keep what they cleared.
    function test_attack_dustLadderIsClearedInSteps() public {
        uint256 id = _launchCheap();
        (AuctionToken token, address pool) = _dustLadder(id, 1_000);
        assertTrue(_migrateWithinGasCap(id), "migrates");
        HeldTokensPlacer placer = _placer(type(uint256).max);
        bytes memory place = abi.encodeCall(placer.sellAndPlace, (id, 1_000e18));
        assertFalse(_asBuyerWithinGasCap(address(placer), place), "too much for one transaction");

        bool t0 = _tokenIsToken0(token);
        uint256 before = token.balanceOf(buyer);
        uint256 steps;
        // Each step moves the price by about 1.0001^60,000, or 150 parked ranges.
        for (uint256 factor = 1e18; !_asBuyerWithinGasCap(address(placer), place); factor /= 400) {
            uint160 limit = _sqrtPriceX96(_spot(id) * (factor == 0 ? 1 : factor), t0);
            bytes memory step = abi.encodeCall(placer.sellDown, (id, 1_000e18, limit));
            assertTrue(_asBuyerWithinGasCap(address(placer), step), "each step fits");
            assertLt(++steps, 10);
        }
        assertGt(steps, 1, "it took steps");
        assertLt(before - token.balanceOf(buyer), 1e18, "for dust");
        _assertHonestDepth(id, pool, token, _spot(id));
    }

    /// Whatever limit it is given, a step takes only the caller's tokens, only
    /// up to the maximum, and never sells below the auction price.
    function testFuzz_placer_sellDownStopsAtTheAuctionPrice(uint160 limit, uint256 maxTokens, uint256 parked) public {
        uint256 id = _launchCheap();
        AuctionToken token = _token(id);
        uint256 price = _spot(id);
        _park(token, price, 100_000, bound(parked, 1e3, 5e6)); // 10x above
        auction.migrate(id);
        uint256 held = auction.heldTokens(id);
        _assertStepIsFair(id, price, bound(maxTokens, 0, token.balanceOf(buyer)), limit);
        assertGe(_poolPrice(auction.poolOf(id), token) * 1_000_001, price * 1_000_000, "stops at the auction price");
        assertEq(auction.heldTokens(id), held, "places nothing");
    }

    function _assertStepIsFair(uint256 id, uint256 price, uint256 maxTokens, uint160 limit) internal {
        AuctionToken token = _token(id);
        HeldTokensPlacer placer = _placer(type(uint256).max);
        uint256 tokensBefore = token.balanceOf(buyer);
        uint256 usdcBefore = usdc.balanceOf(buyer);
        vm.prank(buyer);
        (uint256 sold, uint256 received) = placer.sellDown(id, maxTokens, limit);
        assertLe(sold, maxTokens, "no more than allowed");
        assertEq(tokensBefore - token.balanceOf(buyer), sold);
        assertEq(usdc.balanceOf(buyer) - usdcBefore, received);
        assertGe((received + 2) * 1e36, (sold * price * 989) / 1000, "auction price or better, less the 1% fee");
        assertEq(token.balanceOf(address(placer)) + usdc.balanceOf(address(placer)), 0, "keeps nothing");
    }

    function test_placer_sellDownNeedsHeldTokens() public {
        uint256 id = _launchCheap();
        auction.migrate(id);
        HeldTokensPlacer placer = _placer(type(uint256).max);
        vm.prank(buyer);
        vm.expectRevert("Nothing held");
        placer.sellDown(id, 1e18, 0);
    }

    /// Anyone can put a bid above the auction price just before a placement.
    /// It pays that price or better, but would buy a caller's whole balance:
    /// `maxTokens` is what bounds it.
    function test_placer_maxTokensBoundsWhatALateBidTakes() public {
        uint256 id = _launchCheap();
        AuctionToken token = _token(id);
        _park(token, _spot(id), 500, 1_000_000e6);
        auction.migrate(id);
        HeldTokensPlacer placer = _placer(type(uint256).max);
        uint256 before = token.balanceOf(buyer);
        vm.prank(buyer);
        (uint256 sold,) = placer.sellDown(id, 5e18, 0);
        assertEq(sold, 5e18, "the bid takes all it may");
        assertEq(before - token.balanceOf(buyer), 5e18, "and no more");
    }

    /// A creator can buy out their own auction with a flash loan, take their
    /// share of the raise and sell into the pool (threat model, accepted
    /// risks). Whatever buyers paid in, that is worth less than the share.
    function testFuzz_attack_creatorNeverGainsMoreThanTheirShare(uint256 paidIn, uint256 liquidityBps) public {
        liquidityBps = bound(liquidityBps, auction.MIN_LIQUIDITY_BPS(), 10_000);
        auction.setDefaultFeeBps(0); // the creator's best case
        TokenAuction.AuctionParams memory p = TokenAuction.AuctionParams({
            name: "Cheap",
            symbol: "CHEAP",
            metadataURI: "",
            maxSupply: 2_000_000_000e18,
            paymentToken: address(usdc),
            basePrice: 2e15,
            slope: 4e7,
            maxRaise: 10e6,
            liquidityBps: liquidityBps
        });
        uint256 terms = auction.termsVersion();
        vm.prank(creator);
        uint256 id = auction.createAuction(p, terms);
        uint256 amount = BondingCurve.maxBuyable(0, bound(paidIn, 0.1e6, 9.9e6), p.basePrice, p.slope, p.maxSupply);
        vm.startPrank(buyer);
        usdc.approve(address(auction), type(uint256).max);
        auction.buyTokens(id, amount, type(uint256).max);
        vm.stopPrank();

        uint256 loan = 1_000e6;
        usdc.mint(creator, loan);
        vm.startPrank(creator);
        usdc.approve(address(auction), type(uint256).max);
        auction.buyTokens(id, p.maxSupply, type(uint256).max);
        auction.migrate(id);
        if (liquidityBps < 10_000) auction.withdrawProceeds(id);
        vm.stopPrank();
        _sellAll(creator, _token(id), auction.poolOf(id));

        (,, uint256 raised,) = auction.auctions(id);
        assertLe(usdc.balanceOf(creator), loan + raised - (raised * liquidityBps) / 10_000, "at most the advertised share");
    }

    /// The pause is for new money. It must not keep the pool without its tokens.
    function test_pause_stillAllowsPlacingHeldTokens() public {
        uint256 id = _launchCheap();
        _openAtExtreme(id);
        auction.migrate(id);
        auction.pause();
        HeldTokensPlacer placer = _placer(type(uint256).max);
        vm.prank(buyer);
        placer.sellAndPlace(id, 1_000_000e18);
        assertEq(auction.heldTokens(id), 0);
    }

    /// 620 parked ranges take more gas to sell through than one transaction
    /// has, but a sale can stop part way and the next carry on.
    function test_attack_parkedRangesAreClearedOverSeveralSales() public {
        uint256 id = _launchCheap();
        AuctionToken token = _token(id);
        bool t0 = _tokenIsToken0(token);
        int24 target = _tickAt(token, _sqrtPriceX96(_spot(id), t0));
        address pool = _preInitialize(token, _spot(id) * 1_000_000);
        RawMinter minter = new RawMinter();
        usdc.mint(address(minter), 1e30);
        int24 start = t0 ? _ceilTick(target) : _floorTick(target);
        for (uint256 i; i < 620; i++) {
            int24 lo = t0 ? start + int24(int256(i)) * 200 : start - int24(int256(i + 1)) * 200;
            minter.mint(pool, lo, lo + 200, 1);
        }
        assertTrue(_migrateWithinGasCap(id), "migrates");

        StoppingSeller seller = new StoppingSeller();
        vm.prank(buyer);
        token.transfer(address(seller), 1_000_000e18);
        for (uint256 factor = 1_000; factor > 0; factor /= 1_000) {
            uint160 limit = _sqrtPriceX96((_spot(id) * factor * 99) / 100, t0);
            (bool ok,) = address(seller).call{gas: TX_GAS}(abi.encodeCall(seller.sell, (pool, t0, limit)));
            assertTrue(ok, "each sale fits in one transaction");
        }
        auction.placeHeldTokens(id);
        _assertHonestDepth(id, pool, token, _spot(id));
    }

    /// Held tokens can't be swept, claimed or collected, whatever happens in
    /// between: the only way out is into the position.
    function testFuzz_heldTokens_onlyLeaveIntoThePosition(uint256 seed) public {
        uint256 id = _launchCheap();
        (AuctionToken token, address pool) = _openAtExtreme(id);
        auction.migrate(id);
        uint256 held = auction.heldTokens(id);
        for (uint256 i; i < 8; i++) {
            uint256 action = uint256(keccak256(abi.encode(seed, i))) % 6;
            if (action == 0) _sellInto(pool, token, 1_000_000e18);
            if (action == 1) {
                _sellInto(pool, token, 1e18); // a pool already at the end of its range refuses buys
                _buyFrom(pool, token, 1e6);
            }
            if (action == 2) auction.collectFees(id);
            if (action == 3) try auction.sweep(IERC20(address(token)), attacker) {} catch {}
            if (action == 4) try auction.claimProtocolFees(IERC20(address(token))) {} catch {}
            if (action == 5) {
                vm.prank(creator);
                try auction.claim(IERC20(address(token))) {} catch {}
            }
            assertEq(auction.heldTokens(id), held, "untouched");
            assertGe(token.balanceOf(address(auction)), auction.custodied(address(token)), "custody covered");
            assertGe(auction.custodied(address(token)), held, "still owed");
        }
        _sellInto(pool, token, 100_000_000e18);
        uint256 inPool = token.balanceOf(pool);
        auction.placeHeldTokens(id);
        assertApproxEqAbs(token.balanceOf(pool) - inPool, held, 1e18, "all of it goes into the pool");
        assertGe(token.balanceOf(address(auction)), auction.custodied(address(token)), "custody covered");
    }

    /// Migration is open to any caller, who picks its gas limit. Too little
    /// must fail outright, never leave the token side worse off.
    function test_attack_lowGasCannotChangeTheOutcome() public {
        uint256 id = _launchCheap();
        AuctionToken token = _token(id);
        _preInitialize(token, (_spot(id) * 10_001) / 10_000); // tokens placed in a second position at once
        uint256 snapshot = vm.snapshotState();
        auction.migrate(id);
        uint256 held = auction.heldTokens(id);
        uint256 completed;
        for (uint256 g = 700_000; g < 3_000_000; g += 20_000) {
            vm.revertToState(snapshot);
            snapshot = vm.snapshotState();
            (bool ok,) = address(auction).call{gas: g}(abi.encodeCall(auction.migrate, (id)));
            if (!ok) continue;
            completed++;
            assertEq(auction.heldTokens(id), held, "same outcome at any gas");
        }
        assertGt(completed, 0);
    }

    // --- the tick estimate ----------------------------------------------------

    /// ReservePlacement.tickAt agrees with Uniswap's own tick for any price,
    /// to within one tick (the margin ReservePlacement allows for).
    function testFuzz_tickAt_matchesUniswap(uint160 sqrtP) public {
        sqrtP = uint160(bound(sqrtP, 4295128739, 1461446703485210103287273052203988822378723970342 - 1));
        ForkUSDC a = new ForkUSDC();
        ForkUSDC b = new ForkUSDC();
        (address t0, address t1) = address(a) < address(b) ? (address(a), address(b)) : (address(b), address(a));
        (, int24 tick,,,,,) = IUniswapV3Pool(NPM.createAndInitializePoolIfNecessary(t0, t1, 3000, sqrtP)).slot0();
        int24 estimate = ReservePlacement.tickAt(sqrtP);
        assertGe(estimate, tick - 1, "at most one tick low");
        assertLe(estimate, tick + 1, "at most one tick high");
    }
}

contract MigrateAttacksForkPaymentToken0 is MigrateAttacksForkBase {
    function paymentAddress() internal pure override returns (address) {
        return address(uint160(0x10000));
    }
}

contract MigrateAttacksForkPaymentToken1 is MigrateAttacksForkBase {
    function paymentAddress() internal pure override returns (address) {
        return address(uint160(type(uint160).max - 0xFFFF));
    }
}
