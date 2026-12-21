// A reviewer sees only what this module puts in its prompt: the blind-written
// instructions and one case's source files. It must not import anything that
// reads the manifest or the ground truth.

import type Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";
import { type CaseFile, renderFiles } from "./case-loader.js";
import { type Effort, structuredCall } from "./llm.js";
import { PROMPTS_DIR } from "./paths.js";
import { ReviewerOutput } from "./schemas.js";

export const REVIEWERS = [
  { id: "funds", label: "Fund flows and economic attacks", promptFile: "focus-funds.md" },
  { id: "gas-dos", label: "Gas and denial of service", promptFile: "focus-gas-dos.md" },
  { id: "arithmetic", label: "Arithmetic and edge cases", promptFile: "focus-arithmetic.md" },
] as const;
export type Reviewer = (typeof REVIEWERS)[number];
export type ReviewerId = Reviewer["id"];

const CONTEXT = "Solidity contracts for a token launchpad on an EVM L2, using OpenZeppelin and Uniswap v3.";

function prompt(file: string): string {
  return fs.readFileSync(path.join(PROMPTS_DIR, file), "utf8").trim();
}

export function buildReviewerPrompt(reviewer: Reviewer, files: CaseFile[]): { system: string; user: string } {
  return {
    system: `${prompt("reviewer-base.md")}\n\n${prompt(reviewer.promptFile)}`,
    user: `${CONTEXT}\n\n${renderFiles(files)}`,
  };
}

export function runReviewer(
  client: Anthropic,
  reviewerPrompt: { system: string; user: string },
  effort: Effort,
) {
  return structuredCall(client, { ...reviewerPrompt, schema: ReviewerOutput, effort });
}
