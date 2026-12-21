import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCase, readManifest } from "../src/case-loader.js";
import { findLeaks, forbiddenStrings } from "../src/leak-check.js";
import { buildReviewerPrompt, REVIEWERS } from "../src/reviewer.js";
import { bug, groundTruth } from "./fixtures.js";

const manifest = readManifest();
const gt = groundTruth([bug("price-overflow-at-migration", { title: "Pool price overflows for cheap tokens" })]);
const forbidden = forbiddenStrings(manifest, gt);
const fix = manifest.fixCommits[0];
if (fix === undefined) throw new Error("manifest has no fix commits");

test("flags a short fix SHA", () => {
  const leaks = findLeaks(`see commit ${fix.sha.slice(0, 7)} for context`, forbidden);
  assert.ok(leaks.some((l) => l.why === "fix commit SHA"));
});

test("flags a full snapshot SHA", () => {
  const c = manifest.cases[0];
  assert.ok(c);
  assert.ok(findLeaks(`at ${c.commit}`, forbidden).length > 0);
});

test("flags a fix commit subject", () => {
  assert.ok(findLeaks(`// ${fix.subject}`, forbidden).some((l) => l.why === "fix commit subject"));
});

test("flags a bug id and, case-insensitively, a bug title", () => {
  assert.ok(findLeaks("check price-overflow-at-migration", forbidden).length > 0);
  assert.ok(findLeaks("POOL PRICE OVERFLOWS FOR CHEAP TOKENS", forbidden).length > 0);
});

test("flags references to tests and the threat model", () => {
  assert.ok(findLeaks("see contracts/THREAT_MODEL.md", forbidden).length > 0);
  assert.ok(findLeaks("contracts/test/fork/x.t.sol", forbidden).length > 0);
});

test("does not flag a SHA prefix inside a longer hex run", () => {
  const hex = `0x${fix.sha.slice(0, 7)}ff`;
  assert.deepEqual(findLeaks(hex, forbidden), []);
});

test("every real reviewer prompt is free of SHAs, subjects and forbidden files", () => {
  for (const c of manifest.cases) {
    const files = loadCase(c.id, { manifest });
    for (const reviewer of REVIEWERS) {
      const p = buildReviewerPrompt(reviewer, files);
      assert.deepEqual(findLeaks(`${p.system}\n${p.user}`, forbidden), [], `${c.id}/${reviewer.id}`);
    }
  }
});
