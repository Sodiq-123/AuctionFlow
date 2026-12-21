import path from "node:path";
import { fileURLToPath } from "node:url";

export const EVAL_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const REPO_DIR = path.resolve(EVAL_DIR, "../..");
export const CASES_DIR = path.join(EVAL_DIR, "cases");
export const MANIFEST_PATH = path.join(CASES_DIR, "manifest.json");
export const GROUND_TRUTH_PATH = path.join(EVAL_DIR, "ground-truth", "bugs.json");
export const PROMPTS_DIR = path.join(EVAL_DIR, "prompts");
export const RESULTS_DIR = path.join(EVAL_DIR, "results");

/** Where the contract sources live in the repo, at every snapshot. */
export const CONTRACTS_SRC = "contracts/src";
