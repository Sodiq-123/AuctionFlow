import type { GroundTruth, KnownBug } from "../src/schemas.js";

export function bug(id: string, overrides: Partial<KnownBug> = {}): KnownBug {
  return {
    id,
    fixedIn: "abc1234",
    title: `Title of ${id}`,
    severity: "high",
    location: { file: "src/TokenAuction.sol", functions: ["migrate"] },
    rootCause: "root cause",
    trigger: "trigger",
    impact: "impact",
    matchCriteria: "criteria",
    nearMisses: [],
    presentIn: ["case-1"],
    presenceNotes: "notes",
    evidence: "test",
    ...overrides,
  };
}

export function groundTruth(bugs: KnownBug[]): GroundTruth {
  return { bugs, notBugs: [] };
}
