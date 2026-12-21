// pnpm eval [--cases case-1,case-3] [--runs 1] [--effort high] [--judge-effort high]
//           [--concurrency 6] [--dry-run]
//
// Every reviewer prompt is built and leak-checked before any API call, and is
// saved under results/<timestamp>/prompts so what was sent can be read back.

import Anthropic from "@anthropic-ai/sdk";
import { randomInt } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { type CaseFile, loadCase, readManifest } from "./case-loader.js";
import { type AnonymousFinding, bugsIn, readGroundTruth, runJudge } from "./judge.js";
import { assertNoLeaks, forbiddenStrings } from "./leak-check.js";
import { CallFailed, EFFORTS, type Effort, MODEL } from "./llm.js";
import { RESULTS_DIR } from "./paths.js";
import { type CallRecord, type FindingRow, writeReport } from "./report.js";
import { buildReviewerPrompt, REVIEWERS, type Reviewer, runReviewer } from "./reviewer.js";
import type { Finding } from "./schemas.js";
import { type CaseRunScore, scoreCaseRun } from "./score.js";

const { values: args } = parseArgs({
  options: {
    cases: { type: "string" },
    runs: { type: "string", default: "1" },
    effort: { type: "string", default: "high" },
    "judge-effort": { type: "string", default: "high" },
    concurrency: { type: "string", default: "6" },
    "dry-run": { type: "boolean", default: false },
  },
});

function effortArg(name: string, value: string): Effort {
  const effort = EFFORTS.find((e) => e === value);
  if (effort === undefined) throw new Error(`--${name} must be one of ${EFFORTS.join(", ")}`);
  return effort;
}

function positiveInt(name: string, value: string): number {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1) throw new Error(`--${name} must be a positive integer`);
  return n;
}

const effort = effortArg("effort", args.effort);
const judgeEffort = effortArg("judge-effort", args["judge-effort"]);
const runs = positiveInt("runs", args.runs);
const concurrency = positiveInt("concurrency", args.concurrency);

const manifest = readManifest();
const groundTruth = readGroundTruth();
const forbidden = forbiddenStrings(manifest, groundTruth);
const caseIds = args.cases ? args.cases.split(",").map((s) => s.trim()) : manifest.cases.map((c) => c.id);
const controlCases = manifest.cases.filter((c) => c.control).map((c) => c.id);

const startedAt = new Date().toISOString();
const outDir = path.join(RESULTS_DIR, startedAt.replace(/[:.]/g, "-"));

function save(rel: string, data: unknown): void {
  const file = path.join(outDir, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, typeof data === "string" ? data : JSON.stringify(data, null, 2) + "\n");
}

// --- Build and leak-check every reviewer prompt before spending anything -------

const caseFiles = new Map<string, CaseFile[]>();
const prompts = new Map<string, { system: string; user: string }>();
for (const caseId of caseIds) {
  const files = loadCase(caseId, { manifest });
  caseFiles.set(caseId, files);
  for (const reviewer of REVIEWERS) {
    const p = buildReviewerPrompt(reviewer, files);
    assertNoLeaks(`${caseId}/${reviewer.id}`, `${p.system}\n${p.user}`, forbidden);
    prompts.set(`${caseId}/${reviewer.id}`, p);
    save(`prompts/${caseId}/${reviewer.id}.system.md`, p.system);
    save(`prompts/${caseId}/${reviewer.id}.user.md`, p.user);
  }
}
console.log(`Leak check passed for ${prompts.size} reviewer prompts. Prompts saved in ${outDir}/prompts`);

if (args["dry-run"]) {
  console.log("Dry run: no API calls made.");
  process.exit(0);
}

// --- Run -----------------------------------------------------------------------

const client = new Anthropic();

function limiter(max: number) {
  let active = 0;
  const queue: (() => void)[] = [];
  return async <T>(fn: () => Promise<T>): Promise<T> => {
    if (active >= max) await new Promise<void>((resolve) => queue.push(resolve));
    active += 1;
    try {
      return await fn();
    } finally {
      active -= 1;
      queue.shift()?.();
    }
  };
}
const limit = limiter(concurrency);

const calls: CallRecord[] = [];
const scores: CaseRunScore[] = [];
const rows: FindingRow[] = [];

function failure(err: unknown): Pick<CallRecord, "error" | "meta"> {
  if (err instanceof CallFailed) return { error: err.message, meta: err.meta };
  // Errors sent mid-stream (a billing error, say) arrive without an HTTP status.
  if (err instanceof Anthropic.APIError) return { error: `API error${err.status ? ` ${err.status}` : ""}: ${err.message}` };
  throw err;
}

function shuffled<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [a[i], a[j]] = [a[j] as T, a[i] as T];
  }
  return a;
}

async function review(caseId: string, run: number, reviewer: Reviewer) {
  const prompt = prompts.get(`${caseId}/${reviewer.id}`);
  if (prompt === undefined) throw new Error(`no prompt for ${caseId}/${reviewer.id}`);
  try {
    const { output, meta, rawText } = await limit(() => runReviewer(client, prompt, effort));
    calls.push({ kind: "reviewer", caseId, run, reviewer: reviewer.id, ok: true, meta });
    save(`run-${run}/${caseId}/${reviewer.id}.json`, { output, meta, rawText });
    console.log(`  ${caseId} run ${run} ${reviewer.id}: ${output.findings.length} finding(s)`);
    return { reviewer, findings: output.findings };
  } catch (err) {
    const f = failure(err);
    calls.push({ kind: "reviewer", caseId, run, reviewer: reviewer.id, ok: false, ...f });
    save(`run-${run}/${caseId}/${reviewer.id}.error.json`, { ...f, rawText: err instanceof CallFailed ? err.rawText : undefined });
    console.error(`  ${caseId} run ${run} ${reviewer.id}: FAILED, ${f.error}`);
    return null;
  }
}

async function caseRun(caseId: string, run: number): Promise<void> {
  const files = caseFiles.get(caseId);
  if (files === undefined) throw new Error(`no files for ${caseId}`);
  const done = (await Promise.all(REVIEWERS.map((r) => review(caseId, run, r)))).filter((x) => x !== null);

  // Anonymous, shuffled ids so the judge can't tell which reviewer wrote what.
  const all = shuffled(done.flatMap(({ reviewer, findings }) => findings.map((finding) => ({ reviewer: reviewer.id, finding }))));
  const authors: Record<string, string> = {};
  const byId = new Map<string, Finding>();
  const anonymous: AnonymousFinding[] = all.map(({ reviewer, finding }, i) => {
    const id = `F${String(i + 1).padStart(2, "0")}`;
    authors[id] = reviewer;
    byId.set(id, finding);
    return { id, finding };
  });

  const bugs = bugsIn(groundTruth, caseId);
  let verdicts: FindingRow["verdict"][] = [];
  if (anonymous.length > 0) {
    try {
      const { output, meta } = await limit(() => runJudge(client, files, bugs, anonymous, judgeEffort));
      calls.push({ kind: "judge", caseId, run, ok: true, meta });
      verdicts = output.findings;
    } catch (err) {
      const f = failure(err);
      calls.push({ kind: "judge", caseId, run, ok: false, ...f });
      save(`run-${run}/${caseId}/judge.error.json`, f);
      console.error(`  ${caseId} run ${run} judge: FAILED, ${f.error}`);
      return;
    }
  }
  save(`run-${run}/${caseId}/judge.json`, { authors, findings: anonymous, verdicts });

  scores.push(
    scoreCaseRun({ caseId, run, bugIds: bugs.map((b) => b.id), reviewers: done.map((d) => d.reviewer.id), authors, verdicts }),
  );
  for (const verdict of verdicts) {
    const finding = byId.get(verdict.findingId);
    const reviewer = authors[verdict.findingId];
    if (finding && reviewer) rows.push({ caseId, run, reviewer, findingId: verdict.findingId, finding, verdict });
  }
}

console.log(`Running ${caseIds.length} case(s) × ${REVIEWERS.length} reviewers × ${runs} run(s) on ${MODEL}, effort ${effort}`);
const jobs: Promise<void>[] = [];
for (let run = 1; run <= runs; run++) for (const caseId of caseIds) jobs.push(caseRun(caseId, run));
await Promise.all(jobs);

const md = writeReport(outDir, {
  startedAt,
  model: MODEL,
  effort,
  judgeEffort,
  runs,
  caseIds,
  controlCases,
  bugTitles: Object.fromEntries(groundTruth.bugs.map((b) => [b.id, b.title])),
  reviewers: REVIEWERS.map(({ id, label }) => ({ id, label })),
  scores,
  rows,
  calls,
});
console.log(`\n${md}\nResults in ${outDir}`);
