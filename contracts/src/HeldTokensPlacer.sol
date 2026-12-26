pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "./BondingCurve.sol";
import "./ReservePlacement.sol";
import "./TokenAuction.sol";
import "./interfaces/IUniswapV3.sol";

/// @notice Brings a pool that was opened too high back to its auction price
///         and places the auction's held tokens, in one transaction. Done in
///         two, someone can push the price back up in between, over and over,
///         for the gas of a swap. If more liquidity is parked above the
///         auction price than one transaction can sell through, `sellDown`
///         clears it in steps first.
/// @dev    Has no owner and never holds tokens: the pool takes them from the
///         caller and pays the caller. TokenAuction gives it no privileges.
contract HeldTokensPlacer is IUniswapV3SwapCallback {
    using SafeERC20 for IERC20;

    TokenAuction public immutable auction;

    /// @dev Set only while selling, so the swap callback can be authenticated.
    address private _activePool;

    constructor(TokenAuction auction_) {
        auction = auction_;
    }

    /// @notice Sell as few of the caller's tokens as it takes to bring the
    ///         pool down to the auction price, then place the held tokens.
    ///         Reverts, selling nothing, if `maxTokens` isn't enough. The
    ///         caller must have approved this contract for what is sold.
    ///
    ///         Set `maxTokens` to what the sale needs now plus a margin, not to
    ///         a whole balance: anyone can place a bid above the auction price
    ///         just before, and it buys up to that many.
    /// @dev    Needs no minimum payment: the sale stops at the auction price,
    ///         so no token sells below it, before the pool's 1% fee. Only the
    ///         number sold can vary, and `maxTokens` bounds that.
    /// @return sold     Tokens taken from the caller
    /// @return received Payment tokens paid to the caller
    function sellAndPlace(uint256 auctionId, uint256 maxTokens) external returns (uint256 sold, uint256 received) {
        (sold, received) = _sell(auctionId, maxTokens, 0);
        auction.placeHeldTokens(auctionId);
    }

    /// @notice Sell the caller's tokens until the pool's price is down to
    ///         `sqrtPriceLimitX96`, and place nothing. Anyone can spread dust
    ///         over so many ticks that selling through all of it takes more gas
    ///         than one transaction may use. Each call clears part of it, until
    ///         `sellAndPlace` fits.
    /// @param sqrtPriceLimitX96 Where to stop, as a Uniswap price. The sale
    ///        never goes past the auction price, whatever this is.
    /// @return sold     Tokens taken from the caller: zero if the price is
    ///                  already there
    /// @return received Payment tokens paid to the caller
    function sellDown(uint256 auctionId, uint256 maxTokens, uint160 sqrtPriceLimitX96)
        external
        returns (uint256 sold, uint256 received)
    {
        return _sell(auctionId, maxTokens, sqrtPriceLimitX96);
    }

    /// @dev Sell down to `limit` or the auction price, whichever comes first.
    ///      A limit of zero means the auction price.
    function _sell(uint256 auctionId, uint256 maxTokens, uint160 limit)
        private
        returns (uint256 sold, uint256 received)
    {
        require(auction.heldTokens(auctionId) > 0, "Nothing held");
        // Uniswap reads a negative amount as an exact output.
        require(maxTokens <= uint256(type(int256).max), "Amount too large");

        (TokenAuction.AuctionConfig memory config,,, uint256 totalSold) = auction.auctions(auctionId);
        bool tokenIsToken0 = address(config.token) < address(config.paymentToken);
        uint160 target = ReservePlacement.sqrtPriceFor(
            BondingCurve.spotPrice(totalSold, config.basePrice, config.slope), tokenIsToken0
        );
        // The token's price falls with the pool's when it is token0, and as the
        // pool's rises when it is token1.
        if (limit == 0 || (tokenIsToken0 ? limit < target : limit > target)) limit = target;
        IUniswapV3Pool pool = IUniswapV3Pool(auction.poolOf(auctionId));
        (uint160 current,,,,,,) = pool.slot0();

        if (maxTokens > 0 && (tokenIsToken0 ? current > limit : current < limit)) {
            _activePool = address(pool);
            (int256 amount0, int256 amount1) = pool.swap(
                msg.sender, tokenIsToken0, int256(maxTokens), limit, abi.encode(address(config.token), msg.sender)
            );
            _activePool = address(0);
            (int256 tokens, int256 payment) = tokenIsToken0 ? (amount0, amount1) : (amount1, amount0);
            (sold, received) = (uint256(tokens), uint256(-payment));
        }
    }

    /// @inheritdoc IUniswapV3SwapCallback
    function uniswapV3SwapCallback(int256 amount0Delta, int256 amount1Delta, bytes calldata data) external override {
        require(_activePool != address(0) && msg.sender == _activePool, "Unauthorized callback");
        (address token, address seller) = abi.decode(data, (address, address));
        // Only the token being sold is ever owed to the pool.
        IERC20(token).safeTransferFrom(seller, msg.sender, uint256(amount0Delta > 0 ? amount0Delta : amount1Delta));
    }
}
