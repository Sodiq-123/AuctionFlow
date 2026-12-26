pragma solidity ^0.8.24;

import "./AuctionToken.sol";
import "./BondingCurve.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";
import "@openzeppelin/contracts/access/Ownable2Step.sol";
import "@openzeppelin/contracts/utils/math/Math.sol";
import "./interfaces/IUniswapV3.sol";
import "./interfaces/IWETH9.sol";
import "./ReservePlacement.sol";

contract TokenAuction is ReentrancyGuard, Ownable2Step, Pausable, IUniswapV3SwapCallback {
    using SafeERC20 for IERC20;

    enum AuctionState { PENDING, ACTIVE, COMPLETED, MIGRATED }

    struct AuctionConfig {
        AuctionToken token;           // The token being auctioned
        IERC20 paymentToken;          // e.g., USDC
        uint256 basePrice;            // Price of the first whole token: payment units × 1e18
        uint256 slope;                // Price rise per whole token sold: payment units × 1e18
        uint256 maxRaise;             // Graduation threshold: raise at which trading moves to Uniswap
        address creator;              // Token creator address
        uint256 protocolFeeBps;       // Protocol fee in basis points (e.g., 250 = 2.5%)
        uint256 liquidityBps;         // Share of the raise seeded into Uniswap at migration
        uint256 lpFeeShareBps;        // Protocol's share of the pool's trading fees
    }

    /// @notice Everything a creator chooses when launching an auction with
    ///         custom parameters. For a one-click launch see `launch`.
    struct AuctionParams {
        string name;
        string symbol;
        string metadataURI;           // Off-chain metadata, e.g. the token image
        uint256 maxSupply;            // Token supply cap, in token wei
        address paymentToken;         // e.g. USDC
        uint256 basePrice;            // Price of the first whole token: payment units × 1e18
        uint256 slope;                // Price rise per whole token sold: payment units × 1e18
        uint256 maxRaise;             // Graduation threshold: trading moves to Uniswap once raised
        uint256 liquidityBps;         // Share of the raise seeded into Uniswap at migration
    }

    /// @notice The protocol's standard launch: everything except the name,
    ///         symbol and metadata, which `launch` takes from the creator.
    struct LaunchPreset {
        address paymentToken;
        uint256 maxSupply;
        uint256 basePrice;
        uint256 slope;
        uint256 maxRaise;
        uint256 liquidityBps;
    }

    struct AuctionData {
        AuctionConfig config;
        AuctionState state;
        uint256 totalRaised;          // Total payment tokens collected
        uint256 totalSold;            // Total auction tokens sold
    }

    // State
    uint256 public auctionCount;
    mapping(uint256 => AuctionData) public auctions;
    mapping(uint256 => mapping(address => uint256)) public userPurchases;
    mapping(uint256 => bool) public proceedsWithdrawn;

    // Protocol
    address public protocolFeeRecipient;
    uint256 public defaultFeeBps;

    /// @notice Upper bound on the protocol fee, so the owner can never set a
    ///         fee that confiscates a meaningful share of a purchase.
    uint256 public constant MAX_FEE_BPS = 1000; // 10%

    /// @notice Smallest share of the raise a creator may commit to the
    ///         Uniswap pool. What isn't committed is paid to the creator, who
    ///         can graduate their own auction with a flash loan as soon as
    ///         buyers have paid in enough of the goal, take that payout and
    ///         sell. The larger it is, the less demand that takes and the less
    ///         the pool leaves for everyone else.
    uint256 public constant MIN_LIQUIDITY_BPS = 8000; // 80%

    /// @dev Parameter bounds that keep every curve computation inside
    ///      uint256: supply up to 10^18 whole tokens, prices up to 10^27
    ///      payment units per token, and raises up to 10^40 units. All far
    ///      beyond any real launch.
    uint256 internal constant MAX_SUPPLY_BOUND = 1e36;
    uint256 internal constant MAX_PRICE_PARAM = 1e45;
    uint256 internal constant MAX_RAISE_BOUND = 1e40;

    /// @notice Tokens this contract owes, per token: raises not yet withdrawn,
    ///         payouts not yet claimed and protocol fees not yet claimed.
    ///         Anything held above this is excess (e.g. tokens sent here
    ///         directly) and can be recovered with `sweep`.
    mapping(address => uint256) public custodied;

    /// @notice Protocol fees earned and not yet claimed, per token.
    ///         `claimProtocolFees` pays them to the current fee recipient.
    mapping(address => uint256) public protocolFees;

    /// @notice Payouts credited to an account and not yet claimed, by token
    ///         then account: a creator's share of pool fees.
    /// @dev    Credited rather than sent so that no recipient can block a
    ///         fee collection. USDC can blacklist an address, and a transfer
    ///         to a blacklisted creator would otherwise revert it.
    mapping(address => mapping(address => uint256)) public claimable;

    /// @notice Payment tokens new auctions may be priced in. A token the
    ///         creator controls could block transfers and strand buyers, so
    ///         only tokens the owner has approved can be used.
    mapping(address => bool) public paymentTokenAllowed;

    // Uniswap v3
    /// @notice Pool fee tier for migrated liquidity: 1%, the usual tier for
    ///         newly launched, volatile tokens.
    uint24 public constant POOL_FEE = ReservePlacement.POOL_FEE;

    /// @dev Bounds on a curve's pool liquidity, about reserve / sqrt(price)
    ///      in raw units. Below the floor Uniswap could round a position down
    ///      to nothing; the ceiling keeps it under a billionth of a tick's
    ///      liquidity cap. A floor on the base price keeps every price a curve
    ///      reaches, and the reserve's span, well inside Uniswap's tick range.
    uint256 internal constant MIN_POOL_LIQUIDITY = 1e6;
    uint256 internal constant MAX_POOL_LIQUIDITY = 1e25;
    uint256 internal constant MIN_BASE_PRICE = 1e6;

    /// @dev Migration mints tokens worth the payment reserve at the final
    ///      price, plus 2% (`price` is WAD, hence SCALE). The reserve's range
    ///      stops short of zero (see ReservePlacement.RESERVE_SPAN), so its
    ///      position takes about 1% less payment per token than one at the
    ///      exact value; the spare tokens make the payment run out first, so
    ///      all of it goes into the pool. Tokens left over are burned.
    uint256 internal constant RESERVE_TOKEN_SCALE = (BondingCurve.SCALE * 102) / 100;

    INonfungiblePositionManager public immutable positionManager;

    /// @notice Upper bound on the protocol's share of trading fees, so a
    ///         creator always keeps at least half.
    uint256 public constant MAX_LP_FEE_SHARE_BPS = 5000;
    uint256 public defaultLpFeeShareBps;

    /// @notice The Uniswap position NFT holding each auction's liquidity. This
    ///         contract keeps it forever, so the liquidity is permanently locked.
    ///         If the pool was opened above the auction price, it holds only
    ///         the payment and a second position holds the tokens, at once or
    ///         after `placeHeldTokens`.
    mapping(uint256 => uint256) public positionId;
    mapping(uint256 => address) public poolOf;

    /// @dev That second position, kept forever like the first, or zero. Only
    ///      `collectFees` needs it.
    mapping(uint256 => uint256) private _tokenPositionId;

    /// @notice Reserve tokens waiting for their pool, opened above the auction
    ///         price, to trade back to it. Counted in `custodied`, and can only
    ///         leave into a locked position, with `placeHeldTokens`.
    mapping(uint256 => uint256) public heldTokens;

    /// @dev Set only for the duration of a price-correction swap, so the swap
    ///      callback can be authenticated.
    address private _activePool;

    /// @notice Parameters for one-click launches, per payment token. A token's
    ///         preset is unset (zero payment token) until the owner configures it.
    mapping(address => LaunchPreset) public launchPresets;

    /// @notice Counts changes to what new auctions are created with: the two
    ///         default fees and the launch presets. A launch names the version
    ///         its creator saw, so a change landing first makes it revert
    ///         rather than apply to it. Read it before the terms themselves:
    ///         then a change in between is caught as well.
    uint256 public termsVersion;

    /// @notice Wrapped ether. Auctions priced in it can also be bought and
    ///         sold with plain ETH, which is wrapped and unwrapped here. Zero
    ///         disables the ETH entry points.
    IWETH9 public immutable weth;

    // Events — these are what the indexer will listen to
    event AuctionCreated(
        uint256 indexed auctionId,
        address indexed creator,
        address token,
        address paymentToken,
        uint256 basePrice,
        uint256 slope,
        uint256 maxRaise,
        uint256 liquidityBps,
        string metadataURI
    );

    event TokensPurchased(
        uint256 indexed auctionId,
        address indexed buyer,
        uint256 amount,
        uint256 cost,
        uint256 protocolFee,
        uint256 newTotalRaised,
        uint256 newTotalSold
    );

    event TokensSold(
        uint256 indexed auctionId,
        address indexed seller,
        uint256 amount,
        uint256 proceeds,
        uint256 protocolFee,
        uint256 newTotalRaised,
        uint256 newTotalSold
    );

    event AuctionCompleted(uint256 indexed auctionId, uint256 totalRaised, uint256 totalSold);
    event AuctionMigrated(
        uint256 indexed auctionId,
        address pool,
        uint256 positionId,
        uint256 tokenLiquidity,
        uint256 paymentLiquidity
    );
    /// @notice `amount` reserve tokens are now held: all of them at migration,
    ///         or zero once they are placed.
    event HeldTokensUpdated(uint256 indexed auctionId, uint256 amount);
    event LpFeesCollected(
        uint256 indexed auctionId,
        uint256 creatorTokenFees,
        uint256 creatorPaymentFees,
        uint256 protocolTokenFees,
        uint256 protocolPaymentFees
    );
    event ProceedsWithdrawn(uint256 indexed auctionId, address indexed creator, uint256 amount);
    event ProtocolFeeRecipientUpdated(address indexed previous, address indexed current);
    event DefaultFeeBpsUpdated(uint256 previous, uint256 current);
    event Swept(address indexed token, address indexed to, uint256 amount);
    event DefaultLpFeeShareBpsUpdated(uint256 previous, uint256 current);
    event Claimed(address indexed token, address indexed account, uint256 amount);
    event ProtocolFeesClaimed(address indexed token, address indexed recipient, uint256 amount);
    event PaymentTokenAllowedUpdated(address indexed token, bool allowed);
    event LaunchPresetUpdated(
        address paymentToken, uint256 maxSupply, uint256 basePrice, uint256 slope, uint256 maxRaise, uint256 liquidityBps
    );

    constructor(
        address feeRecipient_,
        uint256 defaultFeeBps_,
        INonfungiblePositionManager positionManager_,
        IWETH9 weth_
    ) Ownable(msg.sender) {
        require(feeRecipient_ != address(0), "Zero fee recipient");
        require(address(positionManager_) != address(0), "Zero position manager");
        positionManager = positionManager_;
        weth = weth_;
        require(defaultFeeBps_ <= MAX_FEE_BPS, "Fee too high");
        protocolFeeRecipient = feeRecipient_;
        defaultFeeBps = defaultFeeBps_;
    }

    /// @notice Launch a token with custom curve parameters. Trading starts
    ///         immediately; the token graduates to Uniswap once `maxRaise` is
    ///         raised.
    /// @param expectedTerms The `termsVersion` the creator saw the fees at.
    function createAuction(AuctionParams calldata p, uint256 expectedTerms)
        external
        whenNotPaused
        returns (uint256 auctionId)
    {
        return _createAuction(p, expectedTerms);
    }

    /// @notice One-click launch: name, symbol, metadata and the payment token
    ///         from the creator, everything else from the protocol's standard
    ///         preset for that token.
    /// @param expectedTerms The `termsVersion` the creator saw the preset and
    ///        fees at.
    function launch(
        string calldata name,
        string calldata symbol,
        string calldata metadataURI,
        address paymentToken,
        uint256 expectedTerms
    ) external whenNotPaused returns (uint256 auctionId) {
        LaunchPreset memory s = launchPresets[paymentToken];
        require(s.paymentToken != address(0), "No launch preset");
        return _createAuction(
            AuctionParams({
                name: name,
                symbol: symbol,
                metadataURI: metadataURI,
                maxSupply: s.maxSupply,
                paymentToken: s.paymentToken,
                basePrice: s.basePrice,
                slope: s.slope,
                maxRaise: s.maxRaise,
                liquidityBps: s.liquidityBps
            }),
            expectedTerms
        );
    }

    function _createAuction(AuctionParams memory p, uint256 expectedTerms) internal returns (uint256 auctionId) {
        require(expectedTerms == termsVersion, "Terms changed");
        require(paymentTokenAllowed[p.paymentToken], "Payment token not allowed");
        _validateCurve(p.maxSupply, p.basePrice, p.slope, p.maxRaise, p.liquidityBps);

        auctionId = auctionCount++;

        // Deploy token — auction contract owns it for minting
        AuctionToken token = new AuctionToken(p.name, p.symbol, p.maxSupply, address(this), p.metadataURI);

        // Written field by field: a single struct literal this wide exceeds
        // the EVM stack in the legacy code generator.
        AuctionData storage auction = auctions[auctionId];
        AuctionConfig storage config = auction.config;
        config.token = token;
        config.paymentToken = IERC20(p.paymentToken);
        config.basePrice = p.basePrice;
        config.slope = p.slope;
        config.maxRaise = p.maxRaise;
        config.creator = msg.sender;
        config.protocolFeeBps = defaultFeeBps;
        config.liquidityBps = p.liquidityBps;
        config.lpFeeShareBps = defaultLpFeeShareBps;
        auction.state = AuctionState.ACTIVE;

        emit AuctionCreated(
            auctionId, msg.sender, address(token), p.paymentToken,
            p.basePrice, p.slope, p.maxRaise, p.liquidityBps, p.metadataURI
        );
    }

    /// @dev Rejects curve parameters that could overflow mid-sale, and ensures
    ///      the token supply has room for both the sale and the Uniswap
    ///      liquidity minted at migration. The liquidity reserve is largest
    ///      when the auction sells out (raise / final price grows with every
    ///      sale), so checking the sold-out case covers every outcome. The
    ///      pool's liquidity is checked at both ends of the price range a
    ///      migration can happen at.
    function _validateCurve(
        uint256 maxSupply,
        uint256 basePrice,
        uint256 slope,
        uint256 maxRaise,
        uint256 liquidityBps
    ) internal pure {
        require(basePrice >= MIN_BASE_PRICE, "Base price too low");
        require(maxRaise > 0, "Zero max raise");
        require(
            liquidityBps >= MIN_LIQUIDITY_BPS && liquidityBps <= 10000,
            "Invalid liquidity share"
        );

        require(
            maxSupply <= MAX_SUPPLY_BOUND && basePrice <= MAX_PRICE_PARAM && slope <= MAX_PRICE_PARAM
                && maxRaise <= MAX_RAISE_BOUND,
            "Curve overflows"
        );

        uint256 soldOut = BondingCurve.maxBuyable(0, maxRaise, basePrice, slope, maxSupply);
        uint256 finalPrice = BondingCurve.spotPrice(soldOut, basePrice, slope);
        uint256 paymentReserve = (maxRaise * liquidityBps) / 10000;
        uint256 reserve = Math.mulDiv(paymentReserve, RESERVE_TOKEN_SCALE, finalPrice, Math.Rounding.Ceil);
        require(soldOut + reserve <= maxSupply, "Supply too small for liquidity");
        // sqrt of a WAD price is sqrt(raw price) × 1e18.
        require(
            Math.mulDiv(paymentReserve, 1e18, Math.sqrt(finalPrice)) >= MIN_POOL_LIQUIDITY
                && Math.mulDiv(paymentReserve, 1e18, Math.sqrt(basePrice)) <= MAX_POOL_LIQUIDITY,
            "Pool liquidity out of range"
        );
    }

    /// @notice Buy `amount` tokens (in token wei) from an auction that hasn't
    ///         graduated yet.
    /// @param maxCost Most the buyer will pay in total (cost + protocol fee), in
    ///        payment-token units. The price rises with every purchase, so a
    ///        quote can be stale by the time a transaction lands; this bound
    ///        makes the buy revert instead of filling at a worse price.
    /// @dev   A purchase that would overshoot `maxRaise` is filled with what the
    ///        remaining budget buys and closes the auction, so the buyer may
    ///        receive less than `amount`; `TokensPurchased` reports the actual
    ///        amount.
    function buyTokens(uint256 auctionId, uint256 amount, uint256 maxCost) external nonReentrant whenNotPaused {
        _buy(auctionId, amount, maxCost, false);
    }

    /// @notice `buyTokens` for an auction priced in WETH, paid in plain ETH.
    ///         The ETH sent is the most the buyer will pay (`maxCost`); what
    ///         the purchase doesn't use is refunded.
    function buyTokensWithETH(uint256 auctionId, uint256 amount) external payable nonReentrant whenNotPaused {
        _buy(auctionId, amount, msg.value, true);
    }

    /// @dev The checks every curve trade starts with.
    function _tradeable(uint256 auctionId, uint256 amount, bool withETH)
        internal
        view
        returns (AuctionData storage auction)
    {
        auction = auctions[auctionId];
        require(auction.state == AuctionState.ACTIVE, "Auction not active");
        require(amount > 0, "Zero amount");
        require(!withETH || address(auction.config.paymentToken) == address(weth), "Not priced in ETH");
    }

    function _buy(uint256 auctionId, uint256 amount, uint256 maxCost, bool withETH) internal {
        AuctionData storage auction = _tradeable(auctionId, amount, withETH);

        uint256 cost;
        bool filledUp;
        (amount, cost, filledUp) = _fill(auction, amount);
        uint256 protocolFee = (cost * auction.config.protocolFeeBps) / 10000;
        uint256 total = cost + protocolFee;
        require(total <= maxCost, "Slippage exceeded");

        // Effects before interactions.
        auction.totalRaised += cost;
        auction.totalSold += amount;
        userPurchases[auctionId][msg.sender] += amount;
        custodied[address(auction.config.paymentToken)] += total;
        protocolFees[address(auction.config.paymentToken)] += protocolFee;
        if (filledUp) {
            auction.state = AuctionState.COMPLETED;
        }

        if (withETH) {
            weth.deposit{value: total}();
            _sendETH(msg.sender, maxCost - total);
        } else {
            _collectPayment(auction.config.paymentToken, total);
        }
        auction.config.token.mint(msg.sender, amount);

        emit TokensPurchased(
            auctionId, msg.sender, amount, cost, protocolFee,
            auction.totalRaised, auction.totalSold
        );
        if (filledUp) {
            emit AuctionCompleted(auctionId, auction.totalRaised, auction.totalSold);
        }
    }

    /// @dev Price a purchase. If `requested` would overshoot the cap, shrink it
    ///      to what the remaining budget buys and report that it fills the
    ///      auction. Without this the last buyer would have to hit the cap
    ///      exactly, and almost no auction could complete by filling up.
    function _fill(AuctionData storage auction, uint256 requested)
        internal
        view
        returns (uint256 amount, uint256 cost, bool filledUp)
    {
        amount = requested;
        cost = BondingCurve.calculateBuyCost(
            auction.totalSold, amount, auction.config.basePrice, auction.config.slope
        );
        uint256 remaining = auction.config.maxRaise - auction.totalRaised;
        if (cost < remaining) return (amount, cost, false);

        if (cost > remaining) {
            amount = BondingCurve.maxBuyable(
                auction.totalSold, remaining, auction.config.basePrice, auction.config.slope, requested
            );
            // What's left can't buy even one token wei (on a rising curve the
            // smallest purchase costs two payment units). Graduate rather than let a buyer who
            // stopped the raise just short of the threshold stall it forever.
            if (amount == 0) return (0, 0, true);
            cost = BondingCurve.calculateBuyCost(
                auction.totalSold, amount, auction.config.basePrice, auction.config.slope
            );
        }
        return (amount, cost, true);
    }

    /// @dev Pull a purchase's cost and fee into custody. Measuring the balance
    ///      change rejects fee-on-transfer and rebasing tokens, which would
    ///      leave `custodied` larger than what the contract actually holds and
    ///      make the last withdrawal fail.
    function _collectPayment(IERC20 paymentToken, uint256 total) internal {
        uint256 balanceBefore = paymentToken.balanceOf(address(this));
        paymentToken.safeTransferFrom(msg.sender, address(this), total);
        require(
            paymentToken.balanceOf(address(this)) - balanceBefore == total,
            "Unsupported payment token"
        );
    }

    /// @notice Sell `amount` tokens (in token wei) back to the curve of an
    ///         auction that hasn't graduated yet. The tokens are burned and the
    ///         seller is paid from the raise, at the curve price minus the
    ///         protocol fee.
    /// @param minProceeds Least the seller will accept after the fee. Like
    ///        `maxCost` on purchases, it protects against the price moving
    ///        between quote and transaction.
    function sellTokens(uint256 auctionId, uint256 amount, uint256 minProceeds) external nonReentrant {
        (IERC20 payment, uint256 net) = _sell(auctionId, amount, minProceeds, false);
        payment.safeTransfer(msg.sender, net);
    }

    /// @notice `sellTokens` for an auction priced in WETH, paid out in plain ETH.
    function sellTokensForETH(uint256 auctionId, uint256 amount, uint256 minProceeds) external nonReentrant {
        (, uint256 net) = _sell(auctionId, amount, minProceeds, true);
        weth.withdraw(net);
        _sendETH(msg.sender, net);
    }

    /// @dev Everything in a sell except paying the seller, which the caller
    ///      does with the returned payment token and amount.
    function _sell(uint256 auctionId, uint256 amount, uint256 minProceeds, bool withETH)
        internal
        returns (IERC20 payment, uint256 net)
    {
        AuctionData storage auction = _tradeable(auctionId, amount, withETH);
        // Tokens can't be transferred before migration, so what a holder bought
        // is exactly what they can sell.
        require(userPurchases[auctionId][msg.sender] >= amount, "Exceeds balance");

        uint256 proceeds = BondingCurve.calculateSellProceeds(
            auction.totalSold, amount, auction.config.basePrice, auction.config.slope
        );
        uint256 protocolFee = (proceeds * auction.config.protocolFeeBps) / 10000;
        net = proceeds - protocolFee;
        require(net >= minProceeds, "Slippage exceeded");

        // Effects before interactions.
        payment = auction.config.paymentToken;
        auction.totalRaised -= proceeds;
        auction.totalSold -= amount;
        userPurchases[auctionId][msg.sender] -= amount;
        custodied[address(payment)] -= net;
        protocolFees[address(payment)] += protocolFee;

        auction.config.token.burnFrom(msg.sender, amount);

        emit TokensSold(
            auctionId, msg.sender, amount, proceeds, protocolFee,
            auction.totalRaised, auction.totalSold
        );
    }

    /// @notice Transfer an auction's raised payment tokens to its creator.
    /// @dev Callable once, by the creator, once the auction has completed,
    ///      before or after migration. Pays the part of the raise not reserved
    ///      for liquidity. Protocol fees are charged on top of the raise and
    ///      accrue to `protocolFees`, so none of them are in `totalRaised`.
    function withdrawProceeds(uint256 auctionId) external nonReentrant {
        AuctionData storage auction = auctions[auctionId];
        require(msg.sender == auction.config.creator, "Not creator");
        require(
            auction.state == AuctionState.COMPLETED || auction.state == AuctionState.MIGRATED,
            "Auction not completed"
        );
        require(!proceedsWithdrawn[auctionId], "Already withdrawn");

        // The rest of the raise is reserved for the Uniswap pool.
        uint256 amount = auction.totalRaised - _liquidityShare(auction);
        require(amount > 0, "Nothing to withdraw");

        // Effects before interaction.
        proceedsWithdrawn[auctionId] = true;
        custodied[address(auction.config.paymentToken)] -= amount;
        auction.config.paymentToken.safeTransfer(auction.config.creator, amount);

        emit ProceedsWithdrawn(auctionId, auction.config.creator, amount);
    }

    // --- Migration ----------------------------------------------------------

    /// @notice Move a completed auction's liquidity into Uniswap v3 and unlock
    ///         its token. Anyone may call it, so a creator can never hold the
    ///         token hostage by not migrating.
    /// @dev    Opens (or raises) the pool at the auction's final price and
    ///         adds the reserved share of the raise plus newly minted tokens,
    ///         keeping the position NFT forever. If Uniswap refuses the
    ///         position the whole migration reverts: nothing about it can be
    ///         paid out instead, or refusing it would be worth forcing.
    function migrate(uint256 auctionId) external nonReentrant {
        AuctionData storage auction = auctions[auctionId];
        require(auction.state == AuctionState.COMPLETED, "Auction not completed");

        uint256 paymentBudget = _liquidityShare(auction);
        uint256 price = BondingCurve.spotPrice(auction.totalSold, auction.config.basePrice, auction.config.slope);
        uint256 tokenBudget = Math.mulDiv(paymentBudget, RESERVE_TOKEN_SCALE, price);

        ReservePlacement.Migration memory m = _migration(auction, price);

        // Effects before interactions.
        auction.state = AuctionState.MIGRATED;
        custodied[address(m.payment)] -= paymentBudget;

        m.token.enableTransfers();

        // _validateCurve leaves room for the reserve at the curve's own
        // prices; rounding in the raise's favour can only shrink the room by
        // dust, which this absorbs instead of failing the mint.
        uint256 room = m.token.maxSupply() - m.token.totalSupply();
        if (tokenBudget > room) tokenBudget = room;

        if (paymentBudget > 0 && tokenBudget > 0) {
            m.token.mint(address(this), tokenBudget);
            (address t0, address t1) = ReservePlacement.sorted(m);
            m.pool = positionManager.createAndInitializePoolIfNecessary(t0, t1, POOL_FEE, m.targetSqrtPrice);
            _raisePoolPrice(m, paymentBudget);
            if (_addLiquidity(auctionId, m, tokenBudget, paymentBudget) == 0) {
                // The pool was opened too high to take the tokens yet.
                heldTokens[auctionId] = tokenBudget;
                custodied[address(m.token)] += tokenBudget;
                emit HeldTokensUpdated(auctionId, tokenBudget);
            } else {
                // Tokens the position didn't take are burned. Payment dust it
                // didn't take stays here, unowed and sweepable.
                uint256 tokensLeft = m.token.balanceOf(address(this));
                if (tokensLeft > 0) m.token.burn(tokensLeft);
            }
        }
        // Otherwise the reserve is worth less than one token wei, possible
        // only on a curve no one could afford to buy from: with nothing to
        // pair it with, it stays here unowed. Migration never pays anyone.

        // Nothing else will ever be minted or burned: fix the supply for good.
        m.token.renounceOwnership();
    }

    /// @notice Add a migrated auction's held tokens to its pool, from the
    ///         auction price up, and lock them there. Anyone may call it once
    ///         the pool has traded back to that price, which holders' sales
    ///         do. Until then it reverts and can be retried. The rounding dust
    ///         Uniswap doesn't take can't be burned, as the token's ownership
    ///         is renounced by now: it stays here, unowed and sweepable.
    function placeHeldTokens(uint256 auctionId) external nonReentrant {
        uint256 tokens = heldTokens[auctionId];
        require(tokens > 0, "Nothing held");
        AuctionData storage auction = auctions[auctionId];
        ReservePlacement.Migration memory m = _migration(
            auction, BondingCurve.spotPrice(auction.totalSold, auction.config.basePrice, auction.config.slope)
        );
        m.pool = poolOf[auctionId];

        // Effects before interactions.
        heldTokens[auctionId] = 0;
        custodied[address(m.token)] -= tokens;
        _tokenPositionId[auctionId] = ReservePlacement.placeTokens(positionManager, m, tokens);
        emit HeldTokensUpdated(auctionId, 0);
    }

    function _migration(AuctionData storage auction, uint256 price)
        internal
        view
        returns (ReservePlacement.Migration memory m)
    {
        m.token = auction.config.token;
        m.payment = auction.config.paymentToken;
        m.tokenIsToken0 = address(m.token) < address(m.payment);
        m.targetSqrtPrice = ReservePlacement.sqrtPriceFor(price, m.tokenIsToken0);
    }

    /// @dev Place the reserve (see ReservePlacement.place) and keep its
    ///      position. If Uniswap refuses it, migration reverts. Returns the
    ///      tokens placed: zero if they have to wait.
    function _addLiquidity(uint256 auctionId, ReservePlacement.Migration memory m, uint256 tokens, uint256 payment)
        internal
        returns (uint256 usedToken)
    {
        uint256 tokenId;
        uint256 tokenSideId;
        uint256 usedPayment;
        (tokenId, tokenSideId, usedToken, usedPayment) = ReservePlacement.place(positionManager, m, tokens, payment);
        require(tokenId != 0, "Liquidity not placed");
        positionId[auctionId] = tokenId;
        _tokenPositionId[auctionId] = tokenSideId;
        poolOf[auctionId] = m.pool;
        emit AuctionMigrated(auctionId, m.pool, tokenId, usedToken, usedPayment);
    }

    /// @dev Anyone can initialize a Uniswap pool for a known token address, at
    ///      any price. Below the auction price, raise it to the target:
    ///      buying the token through ranges that can't hold any (no one can
    ///      transfer it before migration) costs nothing and crosses no
    ///      liquidity, so it can be neither blocked nor made expensive.
    ///
    ///      Above it, the pool is left where it is: ReservePlacement places the
    ///      payment, and the tokens wait for holders' sales to bring it back.
    ///      Lowering it here would mean selling into whatever someone parked
    ///      above the target, which they can spread over enough ticks that the
    ///      swap exceeds the block's gas.
    function _raisePoolPrice(ReservePlacement.Migration memory m, uint256 paymentBudget) internal {
        IUniswapV3Pool pool = IUniswapV3Pool(m.pool);
        (uint160 current,,,,,,) = pool.slot0();
        bool zeroForOne = current > m.targetSqrtPrice; // paying token0 lowers the price
        if (current == m.targetSqrtPrice || zeroForOne == m.tokenIsToken0) return;

        (address t0, address t1) = ReservePlacement.sorted(m);
        _activePool = address(pool);
        // The budget is capped far below 2^255 by _validateCurve's bounds, so
        // the cast can't wrap negative.
        (int256 amount0, int256 amount1) =
            pool.swap(address(this), zeroForOne, int256(paymentBudget), m.targetSqrtPrice, abi.encode(t0, t1));
        _activePool = address(0);

        // Free, as argued above. Checked anyway: anything it took would come
        // out of other auctions' funds when the reserve is added.
        (current,,,,,,) = pool.slot0();
        require(current == m.targetSqrtPrice && (zeroForOne ? amount0 : amount1) == 0, "Pool price not corrected");
    }

    /// @inheritdoc IUniswapV3SwapCallback
    function uniswapV3SwapCallback(int256 amount0Delta, int256 amount1Delta, bytes calldata data) external override {
        require(_activePool != address(0) && msg.sender == _activePool, "Unauthorized callback");
        (address t0, address t1) = abi.decode(data, (address, address));
        if (amount0Delta > 0) IERC20(t0).safeTransfer(msg.sender, uint256(amount0Delta));
        if (amount1Delta > 0) IERC20(t1).safeTransfer(msg.sender, uint256(amount1Delta));
    }

    /// @notice Collect the migrated pool's trading fees: the protocol's share
    ///         is added to `protocolFees` and the rest is credited to the
    ///         creator to `claim`. Anyone may trigger it.
    function collectFees(uint256 auctionId) external nonReentrant returns (uint256 tokenFees, uint256 paymentFees) {
        AuctionData storage auction = auctions[auctionId];
        require(auction.state == AuctionState.MIGRATED && positionId[auctionId] != 0, "No position");

        // At most two positions, so the cost is fixed.
        uint256[2] memory ids = [positionId[auctionId], _tokenPositionId[auctionId]];
        uint256 a0;
        uint256 a1;
        for (uint256 i; i < 2 && ids[i] != 0; ++i) {
            (uint256 c0, uint256 c1) = positionManager.collect(
                INonfungiblePositionManager.CollectParams({
                    tokenId: ids[i],
                    recipient: address(this),
                    amount0Max: type(uint128).max,
                    amount1Max: type(uint128).max
                })
            );
            a0 += c0;
            a1 += c1;
        }
        bool tokenIsToken0 = address(auction.config.token) < address(auction.config.paymentToken);
        (tokenFees, paymentFees) = tokenIsToken0 ? (a0, a1) : (a1, a0);

        uint256 protocolToken = (tokenFees * auction.config.lpFeeShareBps) / 10000;
        uint256 protocolPayment = (paymentFees * auction.config.lpFeeShareBps) / 10000;
        _creditFees(address(auction.config.token), auction.config.creator, protocolToken, tokenFees);
        _creditFees(address(auction.config.paymentToken), auction.config.creator, protocolPayment, paymentFees);

        emit LpFeesCollected(
            auctionId, tokenFees - protocolToken, paymentFees - protocolPayment, protocolToken, protocolPayment
        );
    }

    function _creditFees(address token, address creator, uint256 protocolShare, uint256 total) internal {
        protocolFees[token] += protocolShare;
        claimable[token][creator] += total - protocolShare;
        custodied[token] += total;
    }

    // --- Claims -------------------------------------------------------------

    /// @notice Withdraw everything credited to you in `token`.
    function claim(IERC20 token) external nonReentrant returns (uint256 amount) {
        amount = claimable[address(token)][msg.sender];
        claimable[address(token)][msg.sender] = 0;
        _payOut(token, msg.sender, amount);
        emit Claimed(address(token), msg.sender, amount);
    }

    /// @notice Send the protocol's unclaimed fees in `token` to the fee
    ///         recipient. Anyone may trigger it.
    function claimProtocolFees(IERC20 token) external nonReentrant returns (uint256 amount) {
        amount = protocolFees[address(token)];
        protocolFees[address(token)] = 0;
        _payOut(token, protocolFeeRecipient, amount);
        emit ProtocolFeesClaimed(address(token), protocolFeeRecipient, amount);
    }

    /// @dev Pay out a balance the caller has just zeroed.
    function _payOut(IERC20 token, address to, uint256 amount) internal {
        require(amount > 0, "Nothing to claim");
        custodied[address(token)] -= amount;
        token.safeTransfer(to, amount);
    }

    function _sendETH(address to, uint256 amount) internal {
        if (amount == 0) return;
        (bool ok,) = to.call{value: amount}("");
        require(ok, "ETH transfer failed");
    }

    /// @dev ETH arrives only from unwrapping WETH for a sell. Buyers pass ETH
    ///      as call value to `buyTokensWithETH`; anything sent here directly
    ///      would be unrecoverable, so it is refused.
    receive() external payable {
        require(msg.sender == address(weth), "Use buyTokensWithETH");
    }

    function _liquidityShare(AuctionData storage auction) internal view returns (uint256) {
        return (auction.totalRaised * auction.config.liquidityBps) / 10000;
    }

    /// @notice Change where protocol fees are sent, including fees earned but
    ///         not yet claimed.
    function setProtocolFeeRecipient(address recipient) external onlyOwner {
        require(recipient != address(0), "Zero fee recipient");
        emit ProtocolFeeRecipientUpdated(protocolFeeRecipient, recipient);
        protocolFeeRecipient = recipient;
    }

    /// @notice Change the fee for auctions created from now on. Existing
    ///         auctions keep the fee they were created with, so a creator's
    ///         terms can never change mid-sale.
    function setDefaultFeeBps(uint256 feeBps) external onlyOwner {
        require(feeBps <= MAX_FEE_BPS, "Fee too high");
        emit DefaultFeeBpsUpdated(defaultFeeBps, feeBps);
        defaultFeeBps = feeBps;
        termsVersion++;
    }

    /// @notice Change the protocol's share of trading fees for auctions created
    ///         from now on. Existing auctions keep the share they were created
    ///         with.
    function setDefaultLpFeeShareBps(uint256 shareBps) external onlyOwner {
        require(shareBps <= MAX_LP_FEE_SHARE_BPS, "Share too high");
        emit DefaultLpFeeShareBpsUpdated(defaultLpFeeShareBps, shareBps);
        defaultLpFeeShareBps = shareBps;
        termsVersion++;
    }

    /// @notice Set the parameters `launch` uses for `preset.paymentToken`.
    ///         Applies to launches from now on; existing auctions are
    ///         unaffected. Disallowing the token stops its launches.
    function setLaunchPreset(LaunchPreset calldata preset) external onlyOwner {
        require(preset.paymentToken != address(0), "Zero payment token");
        require(paymentTokenAllowed[preset.paymentToken], "Payment token not allowed");
        _validateCurve(preset.maxSupply, preset.basePrice, preset.slope, preset.maxRaise, preset.liquidityBps);
        launchPresets[preset.paymentToken] = preset;
        termsVersion++;
        emit LaunchPresetUpdated(
            preset.paymentToken, preset.maxSupply, preset.basePrice, preset.slope, preset.maxRaise, preset.liquidityBps
        );
    }

    /// @notice Allow or disallow a payment token for new auctions. Auctions
    ///         already priced in a token carry on if it is disallowed.
    function setPaymentTokenAllowed(address token, bool allowed) external onlyOwner {
        require(token != address(0), "Zero payment token");
        paymentTokenAllowed[token] = allowed;
        emit PaymentTokenAllowedUpdated(token, allowed);
    }

    /// @notice Recover tokens held above what is owed, such as tokens
    ///         transferred to this contract directly. Unwithdrawn raises,
    ///         unclaimed payouts and unclaimed fees can never be swept.
    function sweep(IERC20 token, address to) external nonReentrant onlyOwner {
        require(to != address(0), "Zero recipient");
        uint256 balance = token.balanceOf(address(this));
        uint256 owed = custodied[address(token)];
        require(balance > owed, "Nothing to sweep");

        uint256 excess = balance - owed;
        token.safeTransfer(to, excess);
        emit Swept(address(token), to, excess);
    }

    /// @notice Emergency stop for new money: blocks launches and curve buys.
    ///         Every way out keeps working while paused (selling back to the
    ///         curve, migration, withdrawals, fee collection and claims), so
    ///         pausing can never trap a holder's or creator's funds.
    function pause() external onlyOwner {
        _pause();
    }

    function unpause() external onlyOwner {
        _unpause();
    }

    /// @notice Always reverts. Without an owner no one could pause, sweep or
    ///         redirect fees again, and one mistaken call would do it.
    ///         Ownership can still be handed over with `transferOwnership`.
    function renounceOwnership() public pure override {
        revert("Owner required");
    }

    // View functions
    /// @notice Price of the next whole token, in payment units × 1e18.
    function getSpotPrice(uint256 auctionId) external view returns (uint256) {
        AuctionData storage auction = auctions[auctionId];
        return BondingCurve.spotPrice(
            auction.totalSold,
            auction.config.basePrice,
            auction.config.slope
        );
    }

    function getBuyCost(uint256 auctionId, uint256 amount) external view returns (uint256 cost, uint256 fee) {
        AuctionData storage auction = auctions[auctionId];
        cost = BondingCurve.calculateBuyCost(
            auction.totalSold, amount,
            auction.config.basePrice, auction.config.slope
        );
        fee = (cost * auction.config.protocolFeeBps) / 10000;
    }
}
