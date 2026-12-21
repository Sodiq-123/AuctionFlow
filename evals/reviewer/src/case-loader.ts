import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { CASES_DIR, MANIFEST_PATH } from "./paths.js";
import { CaseId, Manifest } from "./schemas.js";

/** A source file as a reviewer sees it: a path like src/TokenAuction.sol. */
export interface CaseFile {
  path: string;
  content: string;
}

export function readManifest(manifestPath = MANIFEST_PATH): Manifest {
  return Manifest.parse(JSON.parse(fs.readFileSync(manifestPath, "utf8")));
}

/**
 * The files of one case, exactly as extracted from git. Refuses a file whose
 * hash differs from the manifest, so nothing (a hint comment, say) can be
 * added to a snapshot without the run failing, and refuses any path that
 * would read outside the case's own src directory.
 */
export function loadCase(
  id: string,
  { manifest = readManifest(), casesDir = CASES_DIR }: { manifest?: Manifest; casesDir?: string } = {},
): CaseFile[] {
  CaseId.parse(id);
  const entry = manifest.cases.find((c) => c.id === id);
  if (!entry) throw new Error(`${id} is not in the manifest`);

  const root = path.resolve(casesDir, id, "src");
  return entry.files.map(({ path: rel, sha256 }) => {
    const abs = path.resolve(root, rel);
    const inside = path.relative(root, abs);
    if (inside.startsWith("..") || path.isAbsolute(inside)) {
      throw new Error(`${id}: ${rel} is outside the case directory`);
    }
    const bytes = fs.readFileSync(abs);
    if (createHash("sha256").update(bytes).digest("hex") !== sha256) {
      throw new Error(`${id}: ${rel} does not match its manifest hash; run \`pnpm prepare-cases --check\``);
    }
    return { path: path.posix.join("src", rel.split(path.sep).join("/")), content: bytes.toString("utf8") };
  });
}

export function renderFiles(files: CaseFile[]): string {
  return files.map((f) => `<file path="${f.path}">\n${f.content}\n</file>`).join("\n\n");
}
