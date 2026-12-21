import fs from "node:fs";
import path from "node:path";
import type { CallMeta } from "./llm.js";
import type { Finding, FindingVerdict } from "./schemas.js";
import { aggregate, type CaseRunScore, type Tally } from "./score.js";

export interface CallRecord {
  kind: "reviewer" | "judge";
  caseId: string;
  run: number;
  reviewer?: string;
  ok: boolean;
  error?: string;
  meta?: CallMeta;
}

export interface FindingRow {
  caseId: string;
  run: number;
  reviewer: string;
  findingId: string;
  finding: Finding;
  verdict: FindingVerdict;
}

export interface ReportInput {
  startedAt: string;
  model: string;
  effort: string;
  judgeEffort: string;
  runs: number;
  caseIds: string[];
  controlCases: string[];
  bugTitles: Record<string, string>;
  reviewers: { id: string; label: string }[];
  scores: CaseRunScore[];
  rows: FindingRow[];
  calls: CallRecord[];
}

function cell(t: Tally | undefined, runs: number): string {
  if (t === undefined) return "n/a";
  if (runs === 1 && t.runs === 1) return t.caught ? "caught" : t.partial ? "partial" : "missed";
  const partial = t.partial > 0 ? ` (+${t.partial} partial)` : "";
  return `${t.caught}/${t.runs}${partial}`;
}

function oneLine(s: string): string {
  return s.replace(/\s+/g, " ").replace(/\|/g, "\\|").trim();
}

export function renderMarkdown(r: ReportInput): string {
  const out: string[] = [];
  const ids = r.reviewers.map((x) => x.id);
  out.push(`# Reviewer eval, ${r.startedAt}`, "");
  out.push(`Model \`${r.model}\`, reviewer effort \`${r.effort}\`, judge effort \`${r.judgeEffort}\`, ${r.runs} run(s), cases ${r.caseIds.join(", ")}.`, "");

  // Known bugs
  out.push("## Known bugs", "");
  out.push(`| case | bug | ${ids.join(" | ")} | all three |`, `|---|---|${ids.map(() => "---|").join("")}---|`);
  const agg = aggregate(r.scores);
  for (const caseId of r.caseIds) {
    const byBug = agg[caseId] ?? {};
    const bugIds = Object.keys(byBug);
    if (bugIds.length === 0) {
      const note = r.controlCases.includes(caseId) ? "control: no known bugs" : "no known bugs, or no judged run";
      out.push(`| ${caseId} | (${note}) |${ids.map(() => " |").join("")} |`);
    }
    for (const bugId of bugIds) {
      const row = byBug[bugId] ?? {};
      const cells = ids.map((id) => cell(row[id], r.runs));
      out.push(`| ${caseId} | ${bugId}: ${oneLine(r.bugTitles[bugId] ?? "")} | ${cells.join(" | ")} | ${cell(row.combined, r.runs)} |`);
    }
  }
  out.push("", "A cell counts runs in which that reviewer caught the bug. Partial means the right code but a vague or wrong cause.", "");

  // Labels per reviewer
  out.push("## Findings by label", "", "| reviewer | matched | partial | incorrect | unverified | not-a-defect |", "|---|---|---|---|---|---|");
  for (const { id, label } of r.reviewers) {
    const mine = r.rows.filter((x) => x.reviewer === id);
    const n = (l: string) => mine.filter((x) => x.verdict.label === l).length;
    out.push(`| ${label} | ${n("matched")} | ${n("partial")} | ${n("incorrect")} | ${n("unverified")} | ${n("not-a-defect")} |`);
  }
  out.push("", "Incorrect: the judge found code that refutes it (a false alarm). Unverified: not a known bug, and not refuted. Needs a human look; some may be real.", "");

  // Findings needing a human
  for (const [title, label] of [["False alarms (incorrect)", "incorrect"], ["Unverified, for human review", "unverified"]] as const) {
    const rows = r.rows.filter((x) => x.verdict.label === label);
    out.push(`## ${title}`, "");
    if (rows.length === 0) out.push("None.", "");
    for (const x of rows) {
      const control = r.controlCases.includes(x.caseId) ? " (control)" : "";
      out.push(`- **${x.caseId}${control}, run ${x.run}, ${x.reviewer}**: ${oneLine(x.finding.title)} (\`${x.finding.function}\`, ${x.finding.severity}). Judge: ${oneLine(x.verdict.reason)}`);
    }
    out.push("");
  }

  // Calls
  const failed = r.calls.filter((c) => !c.ok);
  const fallbacks = r.calls.filter((c) => c.meta?.fallbackUsed);
  const cost = r.calls.reduce((s, c) => s + (c.meta?.costUsd ?? 0), 0);
  const tokensIn = r.calls.reduce((s, c) => s + (c.meta?.inputTokens ?? 0), 0);
  const tokensOut = r.calls.reduce((s, c) => s + (c.meta?.outputTokens ?? 0), 0);
  out.push("## Calls", "");
  out.push(`${r.calls.length} calls, ${failed.length} failed, ${fallbacks.length} served by a fallback model. ${tokensIn.toLocaleString()} input and ${tokensOut.toLocaleString()} output tokens, about $${cost.toFixed(2)}${fallbacks.length > 0 ? " (approximate: fallback calls are priced at the primary model's rates)" : ""}.`, "");
  for (const c of failed) out.push(`- FAILED ${c.kind} ${c.caseId} run ${c.run}${c.reviewer ? ` ${c.reviewer}` : ""}: ${c.error}`);
  for (const c of fallbacks) out.push(`- FALLBACK ${c.kind} ${c.caseId} run ${c.run}${c.reviewer ? ` ${c.reviewer}` : ""}: served by ${c.meta?.servedBy}`);
  if (failed.length > 0) out.push("", "A failed reviewer is left out of that case-run's scores, and a failed judge leaves the case-run unscored, so the run counts in the table can differ.");
  out.push("");
  return out.join("\n");
}

export function writeReport(outDir: string, r: ReportInput): string {
  fs.writeFileSync(path.join(outDir, "summary.json"), JSON.stringify({ ...r, aggregate: aggregate(r.scores) }, null, 2) + "\n");
  const md = renderMarkdown(r);
  fs.writeFileSync(path.join(outDir, "summary.md"), md);
  return md;
}
