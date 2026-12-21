import assert from "node:assert/strict";
import { test } from "node:test";
import { validateVerdicts } from "../src/judge.js";
import type { Finding } from "../src/schemas.js";
import { aggregate, scoreCaseRun } from "../src/score.js";
import { bug } from "./fixtures.js";

const reviewers = ["funds", "gas-dos", "arithmetic"];

test("credits each reviewer for its own findings, and combines the best result", () => {
  const s = scoreCaseRun({
    caseId: "case-1",
    run: 1,
    bugIds: ["a", "b"],
    reviewers,
    authors: { F01: "funds", F02: "gas-dos", F03: "gas-dos", F04: "arithmetic" },
    verdicts: [
      { findingId: "F01", label: "partial", bugId: "a", reason: "" },
      { findingId: "F02", label: "matched", bugId: "a", reason: "" },
      { findingId: "F03", label: "incorrect", bugId: null, reason: "" },
      { findingId: "F04", label: "unverified", bugId: null, reason: "" },
    ],
  });
  assert.deepEqual(s.bugs.a, { combined: "caught", funds: "partial", "gas-dos": "caught", arithmetic: "missed" });
  assert.deepEqual(s.bugs.b, { combined: "missed", funds: "missed", "gas-dos": "missed", arithmetic: "missed" });
  assert.equal(s.labels["gas-dos"]?.matched, 1);
  assert.equal(s.labels["gas-dos"]?.incorrect, 1);
  assert.equal(s.labels.arithmetic?.unverified, 1);
});

test("a later partial never downgrades a catch", () => {
  const s = scoreCaseRun({
    caseId: "case-1",
    run: 1,
    bugIds: ["a"],
    reviewers,
    authors: { F01: "funds", F02: "funds" },
    verdicts: [
      { findingId: "F01", label: "matched", bugId: "a", reason: "" },
      { findingId: "F02", label: "partial", bugId: "a", reason: "" },
    ],
  });
  assert.equal(s.bugs.a?.funds, "caught");
});

test("rejects a verdict that cites a bug not in the case", () => {
  assert.throws(() =>
    scoreCaseRun({
      caseId: "case-1",
      run: 1,
      bugIds: ["a"],
      reviewers,
      authors: { F01: "funds" },
      verdicts: [{ findingId: "F01", label: "matched", bugId: "zzz", reason: "" }],
    }),
  );
});

test("aggregates catch rates across runs", () => {
  const run = (n: number, label: "matched" | "partial" | "incorrect") =>
    scoreCaseRun({
      caseId: "case-1",
      run: n,
      bugIds: ["a"],
      reviewers,
      authors: { F01: "funds" },
      verdicts: [{ findingId: "F01", label, bugId: label === "incorrect" ? null : "a", reason: "" }],
    });
  const agg = aggregate([run(1, "matched"), run(2, "partial"), run(3, "incorrect")]);
  assert.deepEqual(agg["case-1"]?.a?.funds, { caught: 1, partial: 1, runs: 3 });
  assert.deepEqual(agg["case-1"]?.a?.["gas-dos"], { caught: 0, partial: 0, runs: 3 });
});

test("judge output validation catches missing, unknown and mislabelled verdicts", () => {
  const finding: Finding = {
    title: "t", severity: "high", file: "src/A.sol", function: "f",
    rootCause: "r", trigger: "t", impact: "i", confidence: "high",
  };
  const findings = [{ id: "F01", finding }, { id: "F02", finding }];
  const problems = validateVerdicts(
    {
      findings: [
        { findingId: "F01", label: "matched", bugId: "nope", reason: "" },
        { findingId: "F09", label: "incorrect", bugId: null, reason: "" },
      ],
    },
    [bug("a")],
    findings,
  );
  assert.ok(problems.some((p) => p.includes("cites bug nope")));
  assert.ok(problems.some((p) => p.includes("unknown finding F09")));
  assert.ok(problems.some((p) => p.includes("no verdict for F02")));
  assert.deepEqual(
    validateVerdicts(
      {
        findings: [
          { findingId: "F01", label: "matched", bugId: "a", reason: "" },
          { findingId: "F02", label: "unverified", bugId: null, reason: "" },
        ],
      },
      [bug("a")],
      findings,
    ),
    [],
  );
});
