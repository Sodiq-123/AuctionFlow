import { describe, expect, it } from "vitest";
import { poolSqrtPrice, priceBetween } from "../../src/utils/pool-price";

const Q96 = 2n ** 96n;
const MIN = 4295128740n;
const MAX = 1461446703485210103287273052203988822378723970341n;

describe("poolSqrtPrice", () => {
  // A curve price is payment units per whole token × 1e18, so 1e36 is 1:1 in raw units.
  it("is exact for square ratios, in both token orders", () => {
    expect(poolSqrtPrice(10n ** 36n, true)).toBe(Q96);
    expect(poolSqrtPrice(4n * 10n ** 36n, true)).toBe(2n * Q96);
    expect(poolSqrtPrice(4n * 10n ** 36n, false)).toBe(Q96 / 2n);
  });

  it("matches the final price of a standard launch", () => {
    const price = 284n * 10n ** 14n; // ~0.0000000284 USDC per token
    const [a, b] = [poolSqrtPrice(price, true), poolSqrtPrice(price, false)];
    expect(Number((a * b) / Q96) / Number(Q96)).toBeCloseTo(1, 12); // reciprocal prices
    expect(Number(a) / Number(Q96)).toBeCloseTo(Math.sqrt(2.84e16 / 1e36), 20);
  });
});

describe("priceBetween", () => {
  it("splits the way evenly in ticks, across Uniswap's whole range", () => {
    const middle = Number(priceBetween(MAX, MIN, 0.5));
    expect(middle / Number(Q96)).toBeCloseTo(1, 6);
  });

  it("always lands strictly between, in both directions", () => {
    for (const [from, to] of [[MAX, Q96], [MIN, Q96]] as const) {
      for (const f of [1 / 512, 0.3, 511 / 512]) {
        const p = priceBetween(from, to, f);
        expect(from > to ? p < from && p > to : p > from && p < to).toBe(true);
      }
    }
  });
});
