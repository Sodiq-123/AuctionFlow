# Reviewer eval

Measures whether an AI code reviewer catches the real bugs that shipped in this repo's contracts.

Each case is the contract sources at one commit:

| case | snapshot | why |
|---|---|---|
| case-1 | `ed51523^` | just before a fix |
| case-2 | `118cedd^` | just before a fix |
| case-3 | `896b65f^` | just before a fix |
| case-4 | `1a2b885` (HEAD when the cases were made) | control: none of the three bugs |

Three reviewers run on every case, in parallel. Each one is a single Claude API call with no tools, and each has one focus:

1. fund flows and economic attacks
2. gas and denial of service
3. arithmetic and edge cases

A judge then labels every finding against the known bugs in that case.

## Running it

This package has its own `pnpm-workspace.yaml`, so installing it never touches the repo's workspace or lockfile.

```bash
cd evals/reviewer
pnpm install
pnpm test
pnpm eval --dry-run
pnpm eval
```

`pnpm eval` calls the API and costs money: roughly $3–6 per run of all four cases at `--effort high`. The summary prints the actual cost. Credentials come from `ANTHROPIC_API_KEY`, or from an `ant auth login` profile.

| flag | default | |
|---|---|---|
| `--cases case-1,case-3` | all | which cases |
| `--runs N` | 1 | repeat runs; reviewers vary between runs, so catch rates over several runs say more than one |
| `--effort` | high | reviewer effort: low, medium, high, xhigh, max |
| `--judge-effort` | high | judge effort |
| `--concurrency` | 6 | parallel API calls |
| `--dry-run` | | build, leak-check and save every prompt; no API calls |

Results go to `results/<timestamp>/`, which is gitignored:

- `summary.md`
- `summary.json`
- every prompt as sent
- every raw reviewer and judge answer

## Reading the summary

- **Known bugs:** for each case, which reviewer caught which bug. With several runs, each cell is a count of runs (k/N).
  - *Partial* means the reviewer pointed at the right code, but the cause it gave was vague or wrong.
- **Findings by label:** each finding that isn't a known bug is labelled one of:
  - *incorrect*: a false alarm. The judge names the code that refutes it.
  - *unverified*: not refuted, and not in the ground truth. Some are probably real, so read these by hand.
  - *not-a-defect*: style or advice.
- **Calls:** failures, refusals and fallbacks. A reviewer that fails is left out of that case's scores. A refusal falls back to another model on the server, and the summary flags any call a fallback model answered.

## What the reviewers can and can't see

A reviewer sees two things:

- the prompts in `prompts/reviewer-base.md` and `prompts/focus-*.md`
- the case's `.sol` files, byte for byte as they are in git

It never sees commit messages, SHAs, tests, `SPEC.md`, `contracts/THREAT_MODEL.md`, the fixes or the ground truth.

This is enforced in code:

- `src/reviewer.ts` imports nothing that reads `ground-truth/` (checked by `test/isolation.test.ts`).
- Before any API call, every reviewer prompt goes through `src/leak-check.ts`. A SHA, a fix commit subject, a ground-truth bug id or title, or a reference to tests or the threat model aborts the run.
- `src/case-loader.ts` refuses any case file whose sha256 differs from `cases/manifest.json`. Run `pnpm prepare-cases --check` to compare every snapshot with git.

The reviewer prompts were written by a sub-agent that had read no files. Anyone who has seen the fixes can't write prompts free of hints, even without meaning to. If you change them, keep that rule.

`ground-truth/bugs.json` was written by a separate sub-agent from the three fix commits: their diffs, tests and threat model changes. Some bugs fixed later were already present in earlier snapshots, so each bug lists the cases it is in (`presentIn`). The ground truth covers only the bugs those three commits fixed. A real bug fixed by some other commit shows up as *unverified*, not as a catch. For example, on case-4 the reviewers reported that when the pool was opened above the auction price, the reserve's second Uniswap position was never recorded, so its trading fees could never be collected. The threat model listed this as an accepted risk at the time; c716a58 fixed it.

## Updating the cases

`pnpm prepare-cases` re-extracts the snapshots and rewrites the manifest. It pins `HEAD` to whatever HEAD is when you run it. Once the cases change, re-check `presentIn` in the ground truth.
