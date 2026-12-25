import { describe, it, expect } from "vitest";
import { AuctionBuilder } from "../../src/builders/auction-builder";
import { AuctionFlowSDK } from "../../src/client";

const USDC_SEPOLIA = "0x036CbD53842c5426634e7929541eC2318f3dCF7e" as const;

function validBuilder() {
  return new AuctionBuilder()
    .withToken("MyToken", "MTK", 1_000_000n)
    .withPaymentToken(USDC_SEPOLIA)
    .withBondingCurve(1_000_000n * 10n ** 18n, 1_000n * 10n ** 18n)
    .withMaxRaise(50_000_000n)
    .withMetadata("ipfs://my-token");
}

describe("AuctionBuilder", () => {
  it("builds a complete config from the fluent API", () => {
    const config = validBuilder().build();
    expect(config).toMatchObject({
      name: "MyToken",
      symbol: "MTK",
      maxSupply: 1_000_000n,
      paymentToken: USDC_SEPOLIA,
      basePrice: 1_000_000n * 10n ** 18n,
      slope: 1_000n * 10n ** 18n,
      maxRaise: 50_000_000n,
      metadataURI: "ipfs://my-token",
    });
  });

  it("throws when a required field is missing", () => {
    expect(() =>
      new AuctionBuilder().withToken("MyToken", "MTK", 1_000_000n).build()
    ).toThrow(/Missing required field/);
  });

  it("defaults the liquidity share to 50%", () => {
    expect(validBuilder().build().liquidityBps).toBe(5_000n);
  });

  it("accepts a liquidity share between 20% and 100%", () => {
    expect(validBuilder().withLiquidity(2_000).build().liquidityBps).toBe(2_000n);
    expect(validBuilder().withLiquidity(10_000).build().liquidityBps).toBe(10_000n);
  });

  it("rejects a liquidity share outside 20%..100%", () => {
    expect(() => validBuilder().withLiquidity(1_999).build()).toThrow(/liquidityBps/);
    expect(() => validBuilder().withLiquidity(10_001).build()).toThrow(/liquidityBps/);
    expect(() => validBuilder().withLiquidity(12.5)).toThrow(/integer/);
  });

  it("rejects a basePrice below the contract's floor", () => {
    expect(() => validBuilder().withBondingCurve(999_999n, 1_000n * 10n ** 18n).build()).toThrow(
      /basePrice must be at least 1000000/
    );
    expect(() => validBuilder().withBondingCurve(1_000_000n, 1_000n * 10n ** 18n).build()).not.toThrow();
  });
});

const CUSTOM_AUCTION = "0x1111111111111111111111111111111111111111" as const;

describe("AuctionFlowSDK construction", () => {
  it("throws for a chain without a canonical deployment (Base mainnet)", () => {
    expect(
      () =>
        new AuctionFlowSDK({ chainId: 8453, rpcUrl: "https://mainnet.base.org" })
    ).toThrow(/no canonical deployment/);
  });

  it("tells you about the auctionAddress escape hatch in that error", () => {
    expect(
      () =>
        new AuctionFlowSDK({ chainId: 8453, rpcUrl: "https://mainnet.base.org" })
    ).toThrow(/auctionAddress/);
  });

  it("accepts a custom auctionAddress on a chain with no deployment", () => {
    const sdk = new AuctionFlowSDK({
      chainId: 8453,
      rpcUrl: "https://mainnet.base.org",
      auctionAddress: CUSTOM_AUCTION,
    });
    expect(sdk.auctionAddress).toBe(CUSTOM_AUCTION);
    expect(sdk.chainId).toBe(8453);
  });

  it("lets a custom auctionAddress override the built-in one", () => {
    const sdk = new AuctionFlowSDK({
      chainId: 84532,
      rpcUrl: "https://sepolia.base.org",
      auctionAddress: CUSTOM_AUCTION,
    });
    expect(sdk.auctionAddress).toBe(CUSTOM_AUCTION);
  });

  it("rejects an explicitly zero auctionAddress", () => {
    expect(
      () =>
        new AuctionFlowSDK({
          chainId: 84532,
          rpcUrl: "https://sepolia.base.org",
          auctionAddress: "0x0000000000000000000000000000000000000000",
        })
    ).toThrow(/must not be the zero address/);
  });

  it("constructs against Base Sepolia", () => {
    const sdk = new AuctionFlowSDK({
      chainId: 84532,
      rpcUrl: "https://sepolia.base.org",
    });
    expect(sdk.chainId).toBe(84532);
    expect(sdk.auctionAddress).toBe(
      "0x90ae8adfe275ab923b4f74c3958552ffb66b3547"
    );
    expect(sdk.placerAddress).toBe("0xde25da4f2da77518db37351b90b33edf7ee477cd");
  });

  it("doesn't pair the built-in placer with another deployment", () => {
    const params = {
      chainId: 84532,
      rpcUrl: "https://sepolia.base.org",
      auctionAddress: "0x00000000000000000000000000000000000000A1",
    } as const;
    const placerAddress = "0x00000000000000000000000000000000000000b2";
    expect(new AuctionFlowSDK(params).placerAddress).toBeNull();
    expect(new AuctionFlowSDK({ ...params, placerAddress }).placerAddress).toBe(placerAddress);
  });
});
