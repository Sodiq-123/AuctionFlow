// Extracts each case's contract sources from git history into cases/<id>/src
// and records their hashes in cases/manifest.json.
//
//   pnpm prepare-cases           (re)write the snapshots and the manifest
//   pnpm prepare-cases --check   fail unless every snapshot is byte-identical
//                                to git at the commit the manifest records

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { CASES_DIR, CONTRACTS_SRC, MANIFEST_PATH, REPO_DIR } from "./paths.js";
import { Manifest } from "./schemas.js";

const FIX_COMMITS = ["ed51523", "118cedd", "896b65f"];

// Each buggy case is the tree just before a fix. The control is HEAD, pinned
// to the commit it resolved to so a later --check compares like with like.
const CASES = [
  { id: "case-1", rev: "ed51523^", control: false },
  { id: "case-2", rev: "118cedd^", control: false },
  { id: "case-3", rev: "896b65f^", control: false },
  { id: "case-4", rev: "HEAD", control: true },
];

function git(...args: string[]): Buffer {
  return execFileSync("git", args, { cwd: REPO_DIR, maxBuffer: 64 * 1024 * 1024 });
}

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

function sourcesAt(commit: string): { path: string; bytes: Buffer }[] {
  return git("ls-tree", "-r", "--name-only", commit, CONTRACTS_SRC)
    .toString()
    .split("\n")
    .filter((p) => p.endsWith(".sol"))
    .map((p) => ({
      path: path.posix.relative(CONTRACTS_SRC, p),
      bytes: git("show", `${commit}:${p}`),
    }));
}

function write(): void {
  const fixCommits = FIX_COMMITS.map((rev) => ({
    sha: git("rev-parse", rev).toString().trim(),
    subject: git("log", "-1", "--format=%s", rev).toString().trim(),
  }));

  const cases = CASES.map(({ id, rev, control }) => {
    const commit = git("rev-parse", rev).toString().trim();
    const caseDir = path.join(CASES_DIR, id, "src");
    fs.rmSync(path.join(CASES_DIR, id), { recursive: true, force: true });
    const files = sourcesAt(commit).map(({ path: rel, bytes }) => {
      const dest = path.join(caseDir, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, bytes);
      return { path: rel, sha256: sha256(bytes) };
    });
    console.log(`${id}  ${rev.padEnd(9)} ${commit.slice(0, 7)}  ${files.length} files`);
    return { id, rev, commit, control, files };
  });

  const manifest: Manifest = { fixCommits, cases };
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n");
}

function check(): void {
  const manifest = Manifest.parse(JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8")));
  let ok = true;
  for (const c of manifest.cases) {
    const fromGit = sourcesAt(c.commit);
    const expected = new Map(fromGit.map((f) => [f.path, sha256(f.bytes)]));
    const recorded = new Map(c.files.map((f) => [f.path, f.sha256]));
    for (const [rel, hash] of expected) {
      const onDisk = path.join(CASES_DIR, c.id, "src", rel);
      const diskHash = fs.existsSync(onDisk) ? sha256(fs.readFileSync(onDisk)) : "missing";
      if (recorded.get(rel) !== hash || diskHash !== hash) {
        console.error(`${c.id}: ${rel} differs from git at ${c.commit.slice(0, 7)}`);
        ok = false;
      }
    }
    for (const rel of recorded.keys()) {
      if (!expected.has(rel)) {
        console.error(`${c.id}: ${rel} is in the manifest but not in git`);
        ok = false;
      }
    }
    if (ok) console.log(`${c.id}  ${c.files.length} files match git at ${c.commit.slice(0, 7)}`);
  }
  if (!ok) process.exit(1);
}

if (process.argv.includes("--check")) check();
else write();
