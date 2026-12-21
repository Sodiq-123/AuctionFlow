import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { loadCase, readManifest } from "../src/case-loader.js";
import { CASES_DIR } from "../src/paths.js";
import type { Manifest } from "../src/schemas.js";

const manifest = readManifest();

function copyCases(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "reviewer-eval-"));
  fs.cpSync(CASES_DIR, dir, { recursive: true });
  return dir;
}

test("loads every case, with src/ paths and content matching the manifest", () => {
  for (const c of manifest.cases) {
    const files = loadCase(c.id, { manifest });
    assert.equal(files.length, c.files.length);
    for (const f of files) assert.match(f.path, /^src\/.+\.sol$/);
    assert.ok(files.some((f) => f.path === "src/TokenAuction.sol"), c.id);
  }
});

test("refuses a case file edited after extraction", () => {
  const dir = copyCases();
  const file = path.join(dir, "case-1", "src", "TokenAuction.sol");
  fs.appendFileSync(file, "\n// hint\n");
  assert.throws(() => loadCase("case-1", { manifest, casesDir: dir }), /does not match its manifest hash/);
});

test("refuses a manifest path that escapes the case directory", () => {
  const evil: Manifest = structuredClone(manifest);
  const c = evil.cases[0];
  assert.ok(c);
  c.files = [{ path: "../../manifest.json", sha256: "0" }];
  assert.throws(() => loadCase(c.id, { manifest: evil }), /outside the case directory/);
});

test("refuses unknown and malformed case ids", () => {
  assert.throws(() => loadCase("case-99", { manifest }), /not in the manifest/);
  assert.throws(() => loadCase("../ground-truth", { manifest }));
});
