import type { FindingLabel, FindingVerdict } from "./schemas.js";

export type BugResult = "caught" | "partial" | "missed";

/** One judged (case, run): who wrote each finding, and the judge's verdicts. */
export interface JudgedCaseRun {
  caseId: string;
  run: number;
  bugIds: string[];
  reviewers: string[];
  /** finding id → reviewer id */
  authors: Record<string, string>;
  verdicts: FindingVerdict[];
}

export interface CaseRunScore {
  caseId: string;
  run: number;
  /** bug id → reviewer id → result, plus "combined" for all reviewers together */
  bugs: Record<string, Record<string, BugResult>>;
  /** reviewer id → label → count */
  labels: Record<string, Record<FindingLabel, number>>;
}

const RANK: Record<BugResult, number> = { missed: 0, partial: 1, caught: 2 };

function better(a: BugResult, b: BugResult): BugResult {
  return RANK[b] > RANK[a] ? b : a;
}

function emptyLabels(): Record<FindingLabel, number> {
  return { matched: 0, partial: 0, incorrect: 0, unverified: 0, "not-a-defect": 0 };
}

export function scoreCaseRun(j: JudgedCaseRun): CaseRunScore {
  const bugs: CaseRunScore["bugs"] = {};
  for (const bugId of j.bugIds) {
    bugs[bugId] = { combined: "missed" };
    for (const r of j.reviewers) bugs[bugId][r] = "missed";
  }
  const labels: CaseRunScore["labels"] = {};
  for (const r of j.reviewers) labels[r] = emptyLabels();

  for (const v of j.verdicts) {
    const reviewer = j.authors[v.findingId];
    if (reviewer === undefined) throw new Error(`finding ${v.findingId} has no author`);
    const counts = labels[reviewer] ?? (labels[reviewer] = emptyLabels());
    counts[v.label] += 1;

    if ((v.label === "matched" || v.label === "partial") && v.bugId !== null) {
      const row = bugs[v.bugId];
      if (row === undefined) throw new Error(`finding ${v.findingId} cites bug ${v.bugId}, not in ${j.caseId}`);
      const result: BugResult = v.label === "matched" ? "caught" : "partial";
      row[reviewer] = better(row[reviewer] ?? "missed", result);
      row.combined = better(row.combined ?? "missed", result);
    }
  }
  return { caseId: j.caseId, run: j.run, bugs, labels };
}

export interface Tally {
  caught: number;
  partial: number;
  runs: number;
}

/** case id → bug id → reviewer id (or "combined") → how often across runs. */
export function aggregate(scores: CaseRunScore[]): Record<string, Record<string, Record<string, Tally>>> {
  const out: Record<string, Record<string, Record<string, Tally>>> = {};
  for (const s of scores) {
    const byBug = (out[s.caseId] ??= {});
    for (const [bugId, byReviewer] of Object.entries(s.bugs)) {
      const row = (byBug[bugId] ??= {});
      for (const [reviewer, result] of Object.entries(byReviewer)) {
        const t = (row[reviewer] ??= { caught: 0, partial: 0, runs: 0 });
        t.runs += 1;
        if (result === "caught") t.caught += 1;
        if (result === "partial") t.partial += 1;
      }
    }
  }
  return out;
}
