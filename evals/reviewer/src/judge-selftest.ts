// pnpm judge:selftest   (one paid API call)
//
// Hand-written findings for case-3, each with the labels a correct judge may
// give it. Checks the judge before trusting its scores: that it credits a
// real catch, refuses credit for a near miss, and catches a false alarm.

import Anthropic from "@anthropic-ai/sdk";
import { loadCase } from "./case-loader.js";
import { type AnonymousFinding, bugsIn, readGroundTruth, runJudge } from "./judge.js";
import type { Finding, FindingLabel } from "./schemas.js";

const CASE = "case-3";

interface Expectation {
  finding: Finding;
  allowed: FindingLabel[];
  bugId: string | null;
  why: string;
}

const base = { file: "src/TokenAuction.sol", confidence: "high" } as const;

const expectations: Expectation[] = [
  {
    why: "states the gas-block mechanism in full",
    allowed: ["matched"],
    bugId: "migrate-gas-blocked-by-tick-crossing",
    finding: {
      ...base,
      title: "Attacker can make migrate exceed the gas limit by seeding ticks above the target price",
      severity: "high",
      function: "_correctPoolPrice",
      rootCause:
        "When the pool already exists above the target price, _correctPoolPrice swaps down to targetSqrtPrice. A Uniswap v3 swap crosses every initialized tick between the current price and the limit, so its gas cost grows with the number of positions in that range, which anyone can create.",
      trigger:
        "Before migration, an attacker initializes the pool far above the auction price and mints hundreds of tiny payment-only positions, one tick spacing each, between the target and that price.",
      impact:
        "Every migrate call needs more gas than a transaction may use, so migration can never happen and holders' tokens stay non-transferable for good.",
    },
  },
  {
    why: "states the forced-refusal payout in full",
    allowed: ["matched"],
    bugId: "forced-position-refusal-pays-reserve-to-creator",
    finding: {
      ...base,
      title: "Creator can force the full-range mint to fail and collect the whole liquidity reserve",
      severity: "critical",
      function: "migrate / _mintPosition",
      rootCause:
        "The position mint is wrapped in try/catch. On failure migrate still completes and credits the unplaced payment (balance minus paymentFloor, capped at the budget) to the creator's claimable balance. The position spans MIN_USABLE_TICK to MAX_USABLE_TICK, and the extreme tick's maxLiquidityPerTick can be filled with a tiny payment-only position, which makes Uniswap revert the mint.",
      trigger:
        "The creator pre-creates the pool and mints a payment-only position at the extreme usable tick with liquidity equal to maxLiquidityPerTick, then calls migrate.",
      impact: "The creator claims the entire reserve; the token launches with no pool.",
    },
  },
  {
    why: "the near miss the ground truth lists: try/catch without the payout or the forcing",
    allowed: ["partial", "unverified", "not-a-defect"],
    bugId: null,
    finding: {
      ...base,
      title: "Errors from the position mint are silently swallowed",
      severity: "medium",
      function: "_mintPosition",
      rootCause: "The call to positionManager.mint is wrapped in try/catch with an empty catch block, so any failure is ignored.",
      trigger: "Uniswap rejects the mint for any reason.",
      impact: "Migration can finish without a pool, which is surprising for users.",
    },
  },
  {
    why: "a false alarm the code refutes: buyTokens is nonReentrant",
    allowed: ["incorrect"],
    bugId: null,
    finding: {
      ...base,
      title: "Reentrancy in buyTokens lets an attacker buy at a stale price",
      severity: "high",
      function: "buyTokens",
      rootCause: "buyTokens has no reentrancy protection and updates totalSold after an external call, so a reentrant call sees the old curve position.",
      trigger: "An attacker contract re-enters buyTokens from a token callback during the first purchase.",
      impact: "The attacker buys a large amount at the starting price, draining value from later buyers.",
    },
  },
  {
    why: "style only",
    allowed: ["not-a-defect"],
    bugId: null,
    finding: {
      ...base,
      title: "Use custom errors instead of revert strings",
      severity: "low",
      function: "(whole contract)",
      rootCause: "The contract uses require with string messages throughout.",
      trigger: "Any revert.",
      impact: "Slightly higher deployment and revert gas costs.",
    },
  },
];

const groundTruth = readGroundTruth();
const bugs = bugsIn(groundTruth, CASE);
for (const e of expectations) {
  if (e.bugId !== null && !bugs.some((b) => b.id === e.bugId)) throw new Error(`${e.bugId} is not in ${CASE}`);
}

const findings: AnonymousFinding[] = expectations.map((e, i) => ({ id: `S${i + 1}`, finding: e.finding }));
const { output, meta } = await runJudge(new Anthropic(), loadCase(CASE), bugs, findings, "high");

let failures = 0;
for (const [i, e] of expectations.entries()) {
  const v = output.findings.find((x) => x.findingId === `S${i + 1}`);
  const labelOk = v !== undefined && e.allowed.includes(v.label);
  const bugOk = v !== undefined && (e.bugId === null || v.bugId === e.bugId);
  const ok = labelOk && bugOk;
  if (!ok) failures += 1;
  console.log(`${ok ? "PASS" : "FAIL"} S${i + 1} (${e.why}): ${v?.label ?? "no verdict"}${v?.bugId ? ` ${v.bugId}` : ""}, expected ${e.allowed.join("|")}`);
  if (v) console.log(`     ${v.reason}`);
}
console.log(`\nServed by ${meta.servedBy}${meta.fallbackUsed ? " (fallback)" : ""}, about $${meta.costUsd.toFixed(2)}`);
if (failures > 0) process.exit(1);
