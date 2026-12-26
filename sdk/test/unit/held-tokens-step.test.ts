import { afterEach, describe, expect, it, vi } from "vitest";
import {
  decodeFunctionData,
  encodeAbiParameters,
  encodeFunctionResult,
  erc20Abi,
  parseAbi,
  toFunctionSelector,
  type Hex,
  type WalletClient,
} from "viem";
import { AuctionFlowSDK } from "../../src/client";
import { heldTokensPlacerAbi } from "../../src/abis/held-tokens-placer";
import { tokenAuctionAbi } from "../../src/abis/token-auction";
import { poolSqrtPrice } from "../../src/utils/pool-price";

const TOKEN = "0x00000000000000000000000000000000000000a1"; // below USDC: token0
const USDC = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";
const POOL = "0x00000000000000000000000000000000000000d1";
const PLACER = "0x00000000000000000000000000000000000000b2";
const PRICE = 28_400_000_000_000_000n;
const TARGET = poolSqrtPrice(PRICE, true);
const TOP = 1461446703485210103287273052203988822378723970341n;

const config = {
  token: TOKEN,
  paymentToken: USDC,
  basePrice: 2n * 10n ** 15n,
  slope: 4n * 10n ** 7n,
  maxRaise: 10_000_000n,
  creator: "0x00000000000000000000000000000000000000c1",
  protocolFeeBps: 100n,
  liquidityBps: 8_000n,
  lpFeeShareBps: 2_000n,
} as const;

const results: Record<Hex, Hex> = {
  [toFunctionSelector("auctions(uint256)")]: encodeFunctionResult({
    abi: tokenAuctionAbi,
    functionName: "auctions",
    result: [config, 3, 10_000_000n, 659n],
  }),
  [toFunctionSelector("getSpotPrice(uint256)")]: encodeAbiParameters([{ type: "uint256" }], [PRICE]),
  [toFunctionSelector("poolOf(uint256)")]: encodeAbiParameters([{ type: "address" }], [POOL]),
  [toFunctionSelector("positionId(uint256)")]: encodeAbiParameters([{ type: "uint256" }], [1n]),
  [toFunctionSelector("slot0()")]: encodeFunctionResult({
    abi: parseAbi(["function slot0() view returns (uint160, int24, uint16, uint16, uint16, uint8, bool)"]),
    functionName: "slot0",
    result: [TOP, 887_271, 0, 0, 0, 0, true],
  }),
};

afterEach(() => vi.unstubAllGlobals());

/** An SDK whose placer calls succeed or revert as `runs` decides. */
function setup(runs: (call: { functionName: string; limit?: bigint }) => boolean, allowance = 10n ** 18n) {
  const caps: string[] = [];
  vi.stubGlobal("fetch", async (_url: string, init: { body: string }) => {
    const { id, method, params } = JSON.parse(init.body);
    if (method === "eth_estimateGas") {
      return new Response(JSON.stringify({ jsonrpc: "2.0", id, result: "0xe4e1c0" }), { headers: { "content-type": "application/json" } }); // 15M
    }
    const { to, data, gas } = params[0];
    let body: object;
    if (to.toLowerCase() === PLACER) {
      const { functionName, args } = decodeFunctionData({ abi: heldTokensPlacerAbi, data });
      caps.push(gas);
      body = runs({ functionName, limit: args?.[2] as bigint | undefined })
        ? { result: encodeAbiParameters([{ type: "uint256" }, { type: "uint256" }], [1n, 1n]) }
        : { error: { code: 3, message: `execution reverted: ${functionName}` } };
    } else if (data.startsWith(toFunctionSelector("allowance(address,address)"))) {
      body = { result: encodeFunctionResult({ abi: erc20Abi, functionName: "allowance", result: allowance }) };
    } else body = { result: results[data.slice(0, 10) as Hex] };
    return new Response(JSON.stringify({ jsonrpc: "2.0", id, ...body }), { headers: { "content-type": "application/json" } });
  });
  const writeContract = vi.fn(async (_: Record<string, unknown>) => "0x01" as Hex);
  const walletClient = {
    account: { address: "0x00000000000000000000000000000000000000b1", type: "json-rpc" },
    writeContract,
  } as unknown as WalletClient;
  const sdk = new AuctionFlowSDK({ chainId: 84532, rpcUrl: "http://rpc.test", walletClient, placerAddress: PLACER });
  return { sdk, writeContract, caps };
}

describe("stepHeldTokens", () => {
  it("places at once when that fits in a transaction", async () => {
    const { sdk, writeContract, caps } = setup(() => true);
    expect(await sdk.stepHeldTokens(0n, 5n)).toEqual({ hash: "0x01", places: true });
    expect(writeContract.mock.calls[0][0]).toMatchObject({
      functionName: "sellAndPlace",
      args: [0n, 5n],
      gas: 16_500_000n, // room for the pool to change, still within the cap
    });
    expect(BigInt(caps[0])).toBeLessThan(16_777_216n); // tried within Base's cap
  });

  it("otherwise sells as far down as fits", async () => {
    const deepest = TARGET * 10n ** 6n; // selling below this runs out of gas
    const { sdk, writeContract } = setup(({ functionName, limit }) => functionName === "sellDown" && limit! >= deepest);
    expect(await sdk.stepHeldTokens(0n, 5n)).toEqual({ hash: "0x01", places: false });
    const call = writeContract.mock.calls[0][0] as { functionName: string; args: [bigint, bigint, bigint] };
    expect(call.functionName).toBe("sellDown");
    expect(call.args[2]).toBeGreaterThanOrEqual(deepest);
    expect(call.args[2]).toBeLessThan(deepest * 1_000n); // of a range of 10^31
  });

  it("reports the placement's own error when gas isn't the problem", async () => {
    const { sdk, writeContract } = setup(({ functionName }) => functionName === "sellDown");
    await expect(sdk.stepHeldTokens(0n, 5n)).rejects.toThrow(/sellAndPlace/);
    expect(writeContract).not.toHaveBeenCalled();
  });

  it("reports it too when no step fits", async () => {
    const { sdk, writeContract } = setup(() => false);
    await expect(sdk.stepHeldTokens(0n, 5n)).rejects.toThrow(/sellAndPlace/);
    expect(writeContract).not.toHaveBeenCalled();
  });

  it("sends nothing without an approval", async () => {
    const { sdk, writeContract } = setup(() => true, 4n);
    await expect(sdk.stepHeldTokens(0n, 5n)).rejects.toThrow(/Approve/);
    expect(writeContract).not.toHaveBeenCalled();
  });
});
