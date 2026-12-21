import type Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";
import { type CaseFile, renderFiles } from "./case-loader.js";
import { CallFailed, type Effort, structuredCall } from "./llm.js";
import { GROUND_TRUTH_PATH, PROMPTS_DIR } from "./paths.js";
import { type Finding, GroundTruth, JudgeOutput, type KnownBug } from "./schemas.js";

export function readGroundTruth(file = GROUND_TRUTH_PATH): GroundTruth {
  return GroundTruth.parse(JSON.parse(fs.readFileSync(file, "utf8")));
}

/** The known bugs in one case, without the notes about the other cases. */
export function bugsIn(groundTruth: GroundTruth, caseId: string): KnownBug[] {
  return groundTruth.bugs.filter((b) => b.presentIn.includes(caseId));
}

export interface AnonymousFinding {
  id: string;
  finding: Finding;
}

export function buildJudgePrompt(
  files: CaseFile[],
  bugs: KnownBug[],
  findings: AnonymousFinding[],
): { system: string; user: string } {
  const known = bugs.map(({ presentIn: _p, presenceNotes: _n, ...bug }) => bug);
  const listed = findings.map(({ id, finding }) => ({ id, ...finding }));
  return {
    system: fs.readFileSync(path.join(PROMPTS_DIR, "judge.md"), "utf8").trim(),
    user: [
      `<known_bugs>\n${JSON.stringify(known, null, 2)}\n</known_bugs>`,
      `<findings>\n${JSON.stringify(listed, null, 2)}\n</findings>`,
      `<code>\n${renderFiles(files)}\n</code>`,
    ].join("\n\n"),
  };
}

/** Rejects a verdict set that skips a finding, invents one, or cites an unknown bug. */
export function validateVerdicts(output: JudgeOutput, bugs: KnownBug[], findings: AnonymousFinding[]): string[] {
  const problems: string[] = [];
  const bugIds = new Set(bugs.map((b) => b.id));
  const expected = new Set(findings.map((f) => f.id));
  const seen = new Set<string>();
  for (const v of output.findings) {
    if (!expected.has(v.findingId)) problems.push(`verdict for unknown finding ${v.findingId}`);
    if (seen.has(v.findingId)) problems.push(`two verdicts for ${v.findingId}`);
    seen.add(v.findingId);
    const needsBug = v.label === "matched" || v.label === "partial";
    if (needsBug && (v.bugId === null || !bugIds.has(v.bugId))) {
      problems.push(`${v.findingId} is ${v.label} but cites bug ${v.bugId ?? "null"}`);
    }
    if (!needsBug && v.bugId !== null) problems.push(`${v.findingId} is ${v.label} but cites bug ${v.bugId}`);
  }
  for (const id of expected) if (!seen.has(id)) problems.push(`no verdict for ${id}`);
  return problems;
}

export async function runJudge(
  client: Anthropic,
  files: CaseFile[],
  bugs: KnownBug[],
  findings: AnonymousFinding[],
  effort: Effort,
) {
  const result = await structuredCall(client, { ...buildJudgePrompt(files, bugs, findings), schema: JudgeOutput, effort });
  const problems = validateVerdicts(result.output, bugs, findings);
  if (problems.length > 0) {
    throw new CallFailed(`judge verdicts are inconsistent: ${problems.join("; ")}`, result.meta, result.rawText);
  }
  return result;
}
