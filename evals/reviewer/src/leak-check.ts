import type { GroundTruth, Manifest } from "./schemas.js";

export interface Forbidden {
  needle: string;
  why: string;
  /** SHAs match as whole words only, so a hex run inside a constant can't trip it. */
  wholeWord: boolean;
}

/** Everything a reviewer prompt must never contain. */
export function forbiddenStrings(manifest: Manifest, groundTruth: GroundTruth): Forbidden[] {
  const out: Forbidden[] = [];
  const sha = (full: string, why: string) => {
    out.push({ needle: full, why, wholeWord: true });
    out.push({ needle: full.slice(0, 7), why, wholeWord: true });
  };
  for (const c of manifest.fixCommits) {
    sha(c.sha, "fix commit SHA");
    out.push({ needle: c.subject, why: "fix commit subject", wholeWord: false });
  }
  for (const c of manifest.cases) sha(c.commit, `${c.id} snapshot SHA`);
  for (const b of groundTruth.bugs) {
    out.push({ needle: b.id, why: "ground-truth bug id", wholeWord: true });
    out.push({ needle: b.title, why: "ground-truth bug title", wholeWord: false });
  }
  for (const needle of ["THREAT_MODEL", "SPEC.md", "/test/", "ground-truth", "bugs.json"]) {
    out.push({ needle, why: "file reviewers must not see", wholeWord: false });
  }
  return out;
}

function escape(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function findLeaks(text: string, forbidden: Forbidden[]): Forbidden[] {
  return forbidden.filter(({ needle, wholeWord }) => {
    const pattern = wholeWord ? `(?<![\\w-])${escape(needle)}(?![\\w-])` : escape(needle);
    return new RegExp(pattern, "i").test(text);
  });
}

export function assertNoLeaks(label: string, text: string, forbidden: Forbidden[]): void {
  const leaks = findLeaks(text, forbidden);
  if (leaks.length > 0) {
    const list = leaks.map((l) => `  "${l.needle}" (${l.why})`).join("\n");
    throw new Error(`Leak check failed for ${label}; the prompt contains:\n${list}`);
  }
}
