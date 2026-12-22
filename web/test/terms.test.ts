import assert from "node:assert/strict";
import { test } from "node:test";
import { bpsPercent, hasCustomTerms } from "@/lib/terms";

const preset = { paymentToken: "0x4200000000000000000000000000000000000006", maxSupply: 10n, basePrice: 2n, slope: 3n, maxRaise: 4n, liquidityBps: 8_000n } as const;
const row = { maxSupply: "10", basePrice: "2", slope: "3", maxRaise: "4", liquidityBps: "8000" };

test("a launch with the preset's numbers is standard", () => {
  assert.equal(hasCustomTerms(row, preset), false);
});

test("any changed number makes it custom", () => {
  for (const key of Object.keys(row)) assert.equal(hasCustomTerms({ ...row, [key]: "1" }, preset), true, key);
});

test("unknown until the preset loads, custom if the currency has none", () => {
  assert.equal(hasCustomTerms(row, undefined), false);
  assert.equal(hasCustomTerms(row, null), true);
});

test("basis points as a percentage", () => {
  assert.equal(bpsPercent(8_000n), "80%");
  assert.equal(bpsPercent(1_250n), "12.5%");
});
