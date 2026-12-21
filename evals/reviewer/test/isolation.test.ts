import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { loadCase } from "../src/case-loader.js";
import { EVAL_DIR } from "../src/paths.js";
import { buildReviewerPrompt, REVIEWERS } from "../src/reviewer.js";

test("reviewer.ts imports nothing that reads the ground truth or the judge", () => {
  const src = fs.readFileSync(path.join(EVAL_DIR, "src", "reviewer.ts"), "utf8");
  const imports = [...src.matchAll(/from\s+"([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(
    imports.filter((i) => i !== undefined && /judge|leak-check|ground|report|run|score/.test(i)),
    [],
  );
  assert.doesNotMatch(src, /GROUND_TRUTH|MANIFEST_PATH/);
});

test("a reviewer prompt is the blind prompt files plus the case's sources, nothing else", () => {
  const files = loadCase("case-2");
  const reviewer = REVIEWERS[1];
  const p = buildReviewerPrompt(reviewer, files);
  const read = (f: string) => fs.readFileSync(path.join(EVAL_DIR, "prompts", f), "utf8").trim();
  assert.equal(p.system, `${read("reviewer-base.md")}\n\n${read(reviewer.promptFile)}`);
  const sources = files.reduce((n, f) => n + f.content.length, 0);
  // Only the context line and the <file> wrappers are added around the sources.
  assert.ok(p.user.length - sources < 500, `unexpected extra text: ${p.user.length - sources} chars`);
  for (const f of files) assert.ok(p.user.includes(f.content), f.path);
});
