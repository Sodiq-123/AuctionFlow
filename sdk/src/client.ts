import {
  createPublicClient,
  http,
  PublicClient,
  WalletClient,
  Chain,
  Address,
  Hash,
  zeroAddress,
  ContractFunctionArgs,
  erc20Abi,
  WriteContractParameters,
} from "viem";
import { AuctionBuilder } from "./builders/auction-builder";
import { AuctionConfig, AuctionData, BuyQuote, HeldTokensStep, LaunchPreset, MigrationInfo, SellQuote, SupportedChainId } from "./types";
import { AUCTION_ADDRESSES, PLACER_ADDRESSES, WETH_ADDRESSES } from "./constants/addresses";
import { DEFAULT_LIQUIDITY_BPS } from "./constants/protocol";
import { tokenAuctionAbi } from "./abis/token-auction";
import { heldTokensPlacerAbi } from "./abis/held-tokens-placer";
import {
  applySellSlippage,
  applySlippage,
  calculateSellProceeds,
  DEFAULT_SLIPPAGE_BPS,
  fillPurchase,
  spotPrice,
} from "./utils/bonding-curve";
import { CHAINS } from "./utils/chains";
import { poolSqrtPrice, priceBetween } from "./utils/pool-price";

/** Gas one step may use: Base's per-transaction cap (EIP-7825) less a margin for the pool changing. */
const STEP_GAS = 15_000_000n;

const slot0Abi = [
  {
    type: "function",
    name: "slot0",
    stateMutability: "view",
    inputs: [],
    outputs: [
      { name: "sqrtPriceX96", type: "uint160" },
      { name: "tick", type: "int24" },
      { name: "observationIndex", type: "uint16" },
      { name: "observationCardinality", type: "uint16" },
      { name: "observationCardinalityNext", type: "uint16" },
      { name: "feeProtocol", type: "uint8" },
      { name: "unlocked", type: "bool" },
    ],
  },
] as const;

/** Shape of the nested tuple returned by the on-chain `auctions(id)` getter. */
export class AuctionFlowSDK {
  public readonly publicClient: PublicClient;
  public readonly walletClient?: WalletClient;
  public readonly auctionAddress: Address;
  /** The HeldTokensPlacer for this deployment, or null if none is known. */
  public readonly placerAddress: Address | null;
  public readonly chainId: SupportedChainId;
  private readonly chain: Chain;

  constructor(params: {
    chainId: SupportedChainId;
    rpcUrl: string;
    walletClient?: WalletClient;
    auctionAddress?: Address;
    placerAddress?: Address;
  }) {
    this.chainId = params.chainId;
    this.chain = CHAINS[params.chainId];
    this.auctionAddress = params.auctionAddress ?? AUCTION_ADDRESSES[params.chainId];

    if (params.auctionAddress === zeroAddress) {
      throw new Error(
        "auctionAddress must not be the zero address."
      );
    }

    if (this.auctionAddress === zeroAddress) {
      throw new Error(
        `AuctionFlow has no canonical deployment on chain ${params.chainId}. ` +
          `Chains with a built-in deployment: ${Object.entries(AUCTION_ADDRESSES)
            .filter(([, addr]) => addr !== zeroAddress)
            .map(([id]) => id)
            .join(", ")}. ` +
          `Pass \`auctionAddress\` to use your own deployment.`
      );
    }

    // The built-in placer only serves the built-in deployment.
    const builtIn = this.auctionAddress.toLowerCase() === AUCTION_ADDRESSES[params.chainId].toLowerCase();
    const placer = params.placerAddress ?? (builtIn ? PLACER_ADDRESSES[params.chainId] : zeroAddress);
    this.placerAddress = placer === zeroAddress ? null : placer;

    this.publicClient = createPublicClient({
      chain: this.chain,
      transport: http(params.rpcUrl),
    });

    this.walletClient = params.walletClient;
  }

  // Builder
  buildAuction(): AuctionBuilder {
    return new AuctionBuilder();
  }

  /**
   * Launch with custom parameters. Reverts with "Terms changed" if the
   * protocol's fees changed since `expectedTerms`, the `getTermsVersion` from
   * when they were shown to the creator (default: the current one).
   */
  async createAuction(config: AuctionConfig, options: { expectedTerms?: bigint } = {}): Promise<Hash> {
    if (!this.walletClient) throw new Error("Wallet client required");
    const expectedTerms = options.expectedTerms ?? (await this.getTermsVersion());

    const hash = await this.walletClient.writeContract({
      chain: this.chain,
      account: this.walletClient.account!,
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "createAuction",
      args: [
        {
          name: config.name,
          symbol: config.symbol,
          metadataURI: config.metadataURI ?? "",
          maxSupply: config.maxSupply,
          paymentToken: config.paymentToken,
          basePrice: config.basePrice,
          slope: config.slope,
          maxRaise: config.maxRaise,
          liquidityBps: config.liquidityBps ?? BigInt(DEFAULT_LIQUIDITY_BPS),
        },
        expectedTerms,
      ],
    });

    return hash;
  }

  /**
   * One-click launch: a token with the protocol's standard curve, threshold
   * and liquidity share for `paymentToken`. Trading starts immediately.
   * Defaults to WETH, so the token trades in plain ETH (see `buyTokensWithETH`).
   *
   * Reverts with "Terms changed" if the preset or the protocol's fees changed
   * since `expectedTerms`. Pass the `getTermsVersion` read before showing them
   * to the creator; the default, the current one, only covers the time the
   * transaction takes to land.
   */
  async launch(
    name: string,
    symbol: string,
    metadataURI = "",
    paymentToken: Address = WETH_ADDRESSES[this.chainId],
    options: { expectedTerms?: bigint } = {}
  ): Promise<Hash> {
    if (!this.walletClient) throw new Error("Wallet client required");
    const expectedTerms = options.expectedTerms ?? (await this.getTermsVersion());
    return this.walletClient.writeContract({
      chain: this.chain,
      account: this.walletClient.account!,
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "launch",
      args: [name, symbol, metadataURI, paymentToken, expectedTerms],
    });
  }

  /**
   * Which version of the launch terms (presets and default fees) is in force.
   * Read it before the terms themselves, not alongside: a change in between
   * then makes the launch revert instead of going unnoticed.
   */
  async getTermsVersion(): Promise<bigint> {
    return this.publicClient.readContract({
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "termsVersion",
    });
  }

  /** The standard launch for `paymentToken`, or null if none is configured. */
  async getLaunchPreset(paymentToken: Address): Promise<LaunchPreset | null> {
    const [token, maxSupply, basePrice, slope, maxRaise, liquidityBps] = await this.publicClient.readContract({
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "launchPresets",
      args: [paymentToken],
    });
    if (token === zeroAddress) return null;
    return { paymentToken: token, maxSupply, basePrice, slope, maxRaise, liquidityBps };
  }

  /**
   * Sell `amount` tokens (in token wei) back to the curve before graduation.
   * The contract reverts if the price fell below the bound before the
   * transaction landed: pass `minProceeds` to set it exactly, or `slippageBps`
   * to derive it from a fresh quote (default 100 = 1% below it).
   */
  async sellTokens(
    auctionId: bigint,
    amount: bigint,
    options: { minProceeds?: bigint; slippageBps?: number } = {}
  ): Promise<Hash> {
    if (!this.walletClient) throw new Error("Wallet client required");

    const minProceeds =
      options.minProceeds ??
      applySellSlippage(
        (await this.getSellQuote(auctionId, amount)).netProceeds,
        options.slippageBps ?? DEFAULT_SLIPPAGE_BPS
      );

    return this.walletClient.writeContract({
      chain: this.chain,
      account: this.walletClient.account!,
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "sellTokens",
      args: [auctionId, amount, minProceeds],
    });
  }

  /**
   * `sellTokens` for an auction priced in WETH, paid out in plain ETH. Takes
   * the same `minProceeds` / `slippageBps` options.
   */
  async sellTokensForETH(
    auctionId: bigint,
    amount: bigint,
    options: { minProceeds?: bigint; slippageBps?: number } = {}
  ): Promise<Hash> {
    if (!this.walletClient) throw new Error("Wallet client required");

    const minProceeds =
      options.minProceeds ??
      applySellSlippage(
        (await this.getSellQuote(auctionId, amount)).netProceeds,
        options.slippageBps ?? DEFAULT_SLIPPAGE_BPS
      );

    return this.walletClient.writeContract({
      chain: this.chain,
      account: this.walletClient.account!,
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "sellTokensForETH",
      args: [auctionId, amount, minProceeds],
    });
  }

  /** What selling `amount` tokens back to the curve would pay right now. */
  async getSellQuote(auctionId: bigint, amount: bigint): Promise<SellQuote> {
    const auction = await this.getAuction(auctionId);
    const proceeds = calculateSellProceeds(auction.totalSold, amount, auction.basePrice, auction.slope);
    const fee = (proceeds * auction.protocolFeeBps) / 10_000n;
    return {
      proceeds,
      fee,
      netProceeds: proceeds - fee,
      spotPriceAfter: spotPrice(auction.totalSold - amount, auction.basePrice, auction.slope),
    };
  }

  /**
   * Buy `amount` tokens (in token wei). The price rises with every purchase, so
   * the contract takes a maximum total cost and reverts if the price moved past
   * it before the transaction landed.
   *
   * Pass `maxCost` to set that bound exactly, or `slippageBps` to derive it
   * from a fresh quote (default 100 = 1% above the quoted total).
   */
  async buyTokens(
    auctionId: bigint,
    amount: bigint,
    options: { maxCost?: bigint; slippageBps?: number } = {}
  ): Promise<Hash> {
    if (!this.walletClient) throw new Error("Wallet client required");

    const maxCost =
      options.maxCost ??
      applySlippage(
        (await this.getQuote(auctionId, amount)).totalCost,
        options.slippageBps ?? DEFAULT_SLIPPAGE_BPS
      );

    const hash = await this.walletClient.writeContract({
      chain: this.chain,
      account: this.walletClient.account!,
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "buyTokens",
      args: [auctionId, amount, maxCost],
    });

    return hash;
  }

  /**
   * `buyTokens` for an auction priced in WETH, paid in plain ETH, with no
   * token approval. The ETH sent is the most the purchase may cost (`maxCost`,
   * or a fresh quote plus `slippageBps`); whatever it doesn't use is refunded
   * in the same transaction.
   */
  async buyTokensWithETH(
    auctionId: bigint,
    amount: bigint,
    options: { maxCost?: bigint; slippageBps?: number } = {}
  ): Promise<Hash> {
    if (!this.walletClient) throw new Error("Wallet client required");

    const maxCost =
      options.maxCost ??
      applySlippage(
        (await this.getQuote(auctionId, amount)).totalCost,
        options.slippageBps ?? DEFAULT_SLIPPAGE_BPS
      );

    return this.walletClient.writeContract({
      chain: this.chain,
      account: this.walletClient.account!,
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "buyTokensWithETH",
      args: [auctionId, amount],
      value: maxCost,
    });
  }

  /** Is this auction priced in WETH, so it can be bought and sold with plain ETH? */
  async isPricedInETH(auctionId: bigint): Promise<boolean> {
    const auction = await this.getAuction(auctionId);
    return auction.paymentToken.toLowerCase() === WETH_ADDRESSES[this.chainId].toLowerCase();
  }

  /**
   * Pay a completed auction's creator their share of the raise: everything
   * not reserved for Uniswap liquidity. Creator only, once, before or after
   * migration.
   */
  async withdrawProceeds(auctionId: bigint): Promise<Hash> {
    if (!this.walletClient) throw new Error("Wallet client required");

    const hash = await this.walletClient.writeContract({
      chain: this.chain,
      account: this.walletClient.account!,
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "withdrawProceeds",
      args: [auctionId],
    });

    return hash;
  }

  /**
   * Move a completed auction's liquidity into a Uniswap v3 pool at the
   * auction's final price, lock it, and unlock the token for trading. Anyone
   * may call it.
   */
  async migrate(auctionId: bigint): Promise<Hash> {
    return this.write("migrate", [auctionId]);
  }

  /**
   * Put a migrated auction's held tokens (see `getHeldTokens`) into its pool,
   * from the auction's final price up, and lock them there. Anyone may call
   * it. Reverts with "Pool above auction price" until sales bring the pool
   * back to that price.
   */
  async placeHeldTokens(auctionId: bigint): Promise<Hash> {
    return this.write("placeHeldTokens", [auctionId]);
  }

  /**
   * Bring the pool down to the auction's final price by selling as few of the
   * connected account's tokens as that takes, and place the held tokens, in
   * one transaction: with two, someone can push the price back up in between.
   * Approve `placerAddress` for `maxTokens` first. Reverts, selling nothing,
   * if `maxTokens` isn't enough. No token sells below the final price, before
   * the pool's 1% fee, and the payment arrives in the auction's payment token
   * (WETH for an ETH-priced one).
   *
   * Set `maxTokens` to what the sale needs plus a margin, not a whole balance:
   * a bid placed just before can buy up to that many.
   */
  async sellAndPlaceHeldTokens(auctionId: bigint, maxTokens: bigint): Promise<Hash> {
    if (!this.walletClient) throw new Error("Wallet client required");
    if (!this.placerAddress) throw new Error("No HeldTokensPlacer for this deployment. Pass `placerAddress`.");
    // Simulated first, so a sale that is too small fails before the wallet asks.
    const { request } = await this.publicClient.simulateContract({
      account: this.walletClient.account!,
      address: this.placerAddress,
      abi: heldTokensPlacerAbi,
      functionName: "sellAndPlace",
      args: [auctionId, maxTokens],
    });
    return this.walletClient.writeContract({ ...request, chain: this.chain });
  }

  /**
   * `sellAndPlaceHeldTokens`, or if someone parked more above the final price
   * than one transaction can sell through, the longest sale towards it that
   * fits. Each such step keeps what it cleared: once it confirms, call this
   * again until `places` is true. Approve `placerAddress` first, as each step
   * may sell up to `maxTokens`.
   */
  async stepHeldTokens(auctionId: bigint, maxTokens: bigint): Promise<HeldTokensStep> {
    if (!this.walletClient) throw new Error("Wallet client required");
    if (!this.placerAddress) throw new Error("No HeldTokensPlacer for this deployment. Pass `placerAddress`.");
    const base = { account: this.walletClient.account!, address: this.placerAddress, abi: heldTokensPlacerAbi } as const;
    const place = { ...base, functionName: "sellAndPlace", args: [auctionId, maxTokens] } as const;
    const sellDown = (limit: bigint) => ({ ...base, functionName: "sellDown", args: [auctionId, maxTokens, limit] }) as const;
    const fits = (limit: bigint) =>
      this.publicClient.simulateContract({ ...sellDown(limit), gas: STEP_GAS }).then(
        () => true,
        () => false
      );

    // An exact estimate runs out if the pool changes at all before the step
    // lands. Unused gas is refunded, and 110% of STEP_GAS is still under the cap.
    const withMargin = (gas: bigint) => (gas * 11n) / 10n;

    // Selling through an empty stretch needs no tokens, so without this a step
    // could succeed unapproved, for gas and no progress.
    const auction = await this.getAuction(auctionId);
    const allowance = await this.publicClient.readContract({
      address: auction.token,
      abi: erc20Abi,
      functionName: "allowance",
      args: [this.walletClient.account!.address, this.placerAddress],
    });
    if (allowance < maxTokens) throw new Error("Approve `placerAddress` for `maxTokens` first.");

    let failure: unknown;
    try {
      await this.publicClient.simulateContract({ ...place, gas: STEP_GAS });
    } catch (error) {
      failure = error;
    }
    if (!failure) {
      const gas = withMargin(await this.publicClient.estimateContractGas({ ...place, gas: STEP_GAS }));
      return { hash: await this.walletClient.writeContract({ ...place, gas, chain: this.chain }), places: true };
    }

    const [price, { pool }] = await Promise.all([
      this.getSpotPrice(auctionId),
      this.getMigration(auctionId),
    ]);
    if (!pool) throw failure;
    const target = poolSqrtPrice(price, BigInt(auction.token) < BigInt(auction.paymentToken));
    // If a sale all the way down fits, gas isn't what stopped the placement.
    if (await fits(target)) throw failure;

    const [current] = await this.publicClient.readContract({ address: pool, abi: slot0Abi, functionName: "slot0" });
    let limit: bigint | null = null;
    for (let step = 0.5, at = 0.5; step > 1 / 512; step /= 2) {
      const candidate = priceBetween(current, target, at);
      const ok = await fits(candidate);
      if (ok) limit = candidate;
      at += ok ? step / 2 : -step / 2;
    }
    if (limit === null) throw failure;
    const gas = withMargin(await this.publicClient.estimateContractGas({ ...sellDown(limit), gas: STEP_GAS }));
    return { hash: await this.walletClient.writeContract({ ...sellDown(limit), gas, chain: this.chain }), places: false };
  }

  /**
   * Collect the migrated pool's trading fees. The protocol's share accrues to
   * the protocol and the rest is credited to the creator, who withdraws it
   * with `claim`. Anyone may call it.
   */
  async collectFees(auctionId: bigint): Promise<Hash> {
    return this.write("collectFees", [auctionId]);
  }

  /**
   * Withdraw everything credited to the connected account in `token`: a
   * creator's share of pool fees.
   */
  async claim(token: Address): Promise<Hash> {
    return this.write("claim", [token]);
  }

  /** Send the protocol's unclaimed fees in `token` to the fee recipient. Anyone may call it. */
  async claimProtocolFees(token: Address): Promise<Hash> {
    return this.write("claimProtocolFees", [token]);
  }

  /** The Uniswap pool and position for a migrated auction. */
  async getMigration(auctionId: bigint): Promise<MigrationInfo> {
    const [pool, positionId] = await Promise.all([
      this.publicClient.readContract({
        address: this.auctionAddress,
        abi: tokenAuctionAbi,
        functionName: "poolOf",
        args: [auctionId],
      }),
      this.publicClient.readContract({
        address: this.auctionAddress,
        abi: tokenAuctionAbi,
        functionName: "positionId",
        args: [auctionId],
      }),
    ]);
    return {
      pool: pool === zeroAddress ? null : pool,
      positionId: positionId === 0n ? null : positionId,
    };
  }

  /**
   * Reserve tokens the auction contract is still holding for the pool: more
   * than zero only if someone opened the pool above the auction's final price
   * before `migrate`, until `placeHeldTokens` succeeds.
   */
  async getHeldTokens(auctionId: bigint): Promise<bigint> {
    return this.publicClient.readContract({
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "heldTokens",
      args: [auctionId],
    });
  }

  private async write<F extends "migrate" | "placeHeldTokens" | "collectFees" | "claim" | "claimProtocolFees">(
    functionName: F,
    args: ContractFunctionArgs<typeof tokenAuctionAbi, "nonpayable", F>
  ): Promise<Hash> {
    if (!this.walletClient) throw new Error("Wallet client required");
    return this.walletClient.writeContract({
      chain: this.chain,
      account: this.walletClient.account!,
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName,
      args,
    } as WriteContractParameters<typeof tokenAuctionAbi, F>);
  }

  // Read: Has an auction's creator already withdrawn its proceeds?
  async hasWithdrawnProceeds(auctionId: bigint): Promise<boolean> {
    return this.publicClient.readContract({
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "proceedsWithdrawn",
      args: [auctionId],
    }) as Promise<boolean>;
  }

  // Read: Is the protocol paused? While paused, launches and curve buys
  // revert; selling back, migration, withdrawals, fee collection and claims
  // still work.
  async isPaused(): Promise<boolean> {
    return this.publicClient.readContract({
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "paused",
    }) as Promise<boolean>;
  }

  // Read: How much of `token` is credited to `account`, waiting for `claim`?
  async getClaimable(token: Address, account: Address): Promise<bigint> {
    return this.publicClient.readContract({
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "claimable",
      args: [token, account],
    }) as Promise<bigint>;
  }

  // Read: Protocol fees in `token` earned and not yet claimed.
  async getProtocolFees(token: Address): Promise<bigint> {
    return this.publicClient.readContract({
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "protocolFees",
      args: [token],
    }) as Promise<bigint>;
  }

  // Read: May new auctions be priced in `token`?
  async isPaymentTokenAllowed(token: Address): Promise<boolean> {
    return this.publicClient.readContract({
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "paymentTokenAllowed",
      args: [token],
    }) as Promise<boolean>;
  }

  // Read: Get auction data
  async getAuction(auctionId: bigint): Promise<AuctionData> {
    // A getter with several return values comes back as an array, in order:
    // [config, state, totalRaised, totalSold].
    const [config, state, totalRaised, totalSold] = await this.publicClient.readContract({
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "auctions",
      args: [auctionId],
    });

    return {
      id: auctionId,
      token: config.token,
      paymentToken: config.paymentToken,
      creator: config.creator,
      basePrice: config.basePrice,
      slope: config.slope,
      maxRaise: config.maxRaise,
      state,
      totalRaised,
      totalSold,
      protocolFeeBps: config.protocolFeeBps,
      liquidityBps: config.liquidityBps,
      lpFeeShareBps: config.lpFeeShareBps,
    };
  }

  // Read: Get buy quote (off-chain calculation)
  async getQuote(auctionId: bigint, amount: bigint): Promise<BuyQuote> {
    const auction = await this.getAuction(auctionId);
    const fill = fillPurchase(
      auction.totalSold,
      amount,
      auction.basePrice,
      auction.slope,
      auction.totalRaised,
      auction.maxRaise
    );
    const fee = (fill.cost * auction.protocolFeeBps) / 10_000n;

    return {
      amount: fill.amount,
      cost: fill.cost,
      fee,
      totalCost: fill.cost + fee,
      spotPriceAfter: spotPrice(auction.totalSold + fill.amount, auction.basePrice, auction.slope),
      fillsAuction: fill.fillsAuction,
    };
  }

  // Read: Get spot price
  async getSpotPrice(auctionId: bigint): Promise<bigint> {
    return this.publicClient.readContract({
      address: this.auctionAddress,
      abi: tokenAuctionAbi,
      functionName: "getSpotPrice",
      args: [auctionId],
    }) as Promise<bigint>;
  }

}
