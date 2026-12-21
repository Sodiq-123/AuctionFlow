import * as z from "zod";

// --- Cases -------------------------------------------------------------------

export const CaseId = z.string().regex(/^case-\d+$/);

export const Manifest = z.object({
  fixCommits: z.array(z.object({ sha: z.string(), subject: z.string() })),
  cases: z.array(
    z.object({
      id: CaseId,
      rev: z.string(),
      commit: z.string(),
      control: z.boolean(),
      files: z.array(z.object({ path: z.string(), sha256: z.string() })),
    }),
  ),
});
export type Manifest = z.infer<typeof Manifest>;

// --- Reviewer output -----------------------------------------------------------

export const Severity = z.enum(["critical", "high", "medium", "low"]);

export const Finding = z.object({
  title: z.string().describe("One line naming the defect"),
  severity: Severity,
  file: z.string().describe("Path as given, e.g. src/TokenAuction.sol"),
  function: z.string().describe("Function or code location the defect is in"),
  rootCause: z.string().describe("What in the code is wrong, specifically"),
  trigger: z.string().describe("Who does what, under which conditions, to make it happen"),
  impact: z.string().describe("What goes wrong, and for whom, when it does"),
  confidence: z.enum(["high", "medium", "low"]),
});
export type Finding = z.infer<typeof Finding>;

export const ReviewerOutput = z.object({
  findings: z.array(Finding).describe("Empty if you found no defects in your focus area"),
});
export type ReviewerOutput = z.infer<typeof ReviewerOutput>;

// --- Ground truth --------------------------------------------------------------

export const KnownBug = z.object({
  id: z.string(),
  fixedIn: z.string(),
  title: z.string(),
  severity: Severity,
  location: z.object({ file: z.string(), functions: z.array(z.string()) }),
  rootCause: z.string(),
  trigger: z.string(),
  impact: z.string(),
  matchCriteria: z.string(),
  nearMisses: z.array(z.string()),
  presentIn: z.array(CaseId),
  presenceNotes: z.string(),
  evidence: z.string(),
});
export type KnownBug = z.infer<typeof KnownBug>;

export const GroundTruth = z.object({
  bugs: z.array(KnownBug),
  notBugs: z.array(z.object({ fixedIn: z.string(), change: z.string(), why: z.string() })),
});
export type GroundTruth = z.infer<typeof GroundTruth>;

// --- Judge output --------------------------------------------------------------

// The judge labels findings only. Whether each known bug was caught is derived
// from these labels in score.ts, so the two can never disagree, and each
// reviewer is credited for its own findings even when another reviewer found
// the same bug.
export const FindingLabel = z.enum(["matched", "partial", "incorrect", "unverified", "not-a-defect"]);
export type FindingLabel = z.infer<typeof FindingLabel>;

export const FindingVerdict = z.object({
  findingId: z.string(),
  label: FindingLabel,
  bugId: z.string().nullable().describe("The known bug a matched or partial finding refers to, else null"),
  reason: z.string(),
});
export type FindingVerdict = z.infer<typeof FindingVerdict>;

export const JudgeOutput = z.object({
  findings: z.array(FindingVerdict),
});
export type JudgeOutput = z.infer<typeof JudgeOutput>;
