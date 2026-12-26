const Q96 = 2 ** 96;
const LOG_TICK = Math.log(1.0001);

function sqrt(n: bigint): bigint {
  if (n < 2n) return n;
  let x = 1n << BigInt(Math.ceil(n.toString(2).length / 2));
  for (;;) {
    const y = (x + n / x) >> 1n;
    if (y >= x) return x;
    x = y;
  }
}

/**
 * The Uniswap price (sqrt(token1 per token0) × 2^96) for a curve price, as
 * from `getSpotPrice`. Mirrors ReservePlacement.sqrtPriceFor, up to rounding.
 */
export function poolSqrtPrice(curvePrice: bigint, tokenIsToken0: boolean): bigint {
  const scale = 10n ** 36n;
  return tokenIsToken0 ? sqrt((curvePrice << 192n) / scale) : sqrt((scale << 192n) / curvePrice);
}

/**
 * The price `fraction` of the way from one Uniswap price to another, evenly in
 * ticks, since ticks are what a swap pays gas for. Good to a fraction of a
 * tick, which is enough to stop a sale at.
 */
export function priceBetween(from: bigint, to: bigint, fraction: number): bigint {
  const tick = (price: bigint) => (2 * Math.log(Number(price) / Q96)) / LOG_TICK;
  const at = tick(from) + (tick(to) - tick(from)) * fraction;
  return BigInt(Math.floor(Math.exp((at * LOG_TICK) / 2) * Q96));
}
