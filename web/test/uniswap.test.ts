import assert from "node:assert/strict";
import { test } from "node:test";
import { tokensToOffer } from "@/lib/uniswap";

const TOKEN = 10n ** 18n;
const PRICE = 4n * 10n ** 16n; // 0.00000004 USDC per token, as units × 1e18

test("offers what the sale needs plus 5%, not the whole balance", () => {
  // 1 USDC at that price, less the 1% fee, is about 25.25M tokens.
  const offer = tokensToOffer(1_000_000n, PRICE, 600_000_000n * TOKEN);
  assert.ok(offer > 26_500_000n * TOKEN && offer < 26_600_000n * TOKEN, String(offer));
});

test("offers one token when nothing is in the way, and never more than the balance", () => {
  assert.equal(tokensToOffer(0n, PRICE, 600_000_000n * TOKEN), TOKEN);
  assert.equal(tokensToOffer(0n, PRICE, 5n), 5n);
  assert.equal(tokensToOffer(10n ** 12n, PRICE, 7n * TOKEN), 7n * TOKEN);
});
