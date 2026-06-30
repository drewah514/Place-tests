export * from "./aTest";
export * from "./cTest";
export * from "./eTest";
export * from "./pTest";
export * from "./lTest";
export * from "./shared";

import { scoreATest } from "./aTest";
import { scoreCTest } from "./cTest";
import { scoreETest } from "./eTest";
import { scoreLTest } from "./lTest";
import { scorePTest } from "./pTest";
import type { DiagnosticScoreResult, ReadyTestDefinition, ScoreMap } from "../types";

export function scoreDiagnostic(
  test: ReadyTestDefinition,
  scores: ScoreMap
): DiagnosticScoreResult {
  if (test.id === "p-test") {
    return scorePTest(test, scores);
  }

  if (test.id === "l-test") {
    return scoreLTest(test, scores);
  }

  if (test.id === "a-test") {
    return scoreATest(test, scores);
  }

  if (test.id === "c-test") {
    return scoreCTest(test, scores);
  }

  if (test.id === "e-test") {
    return scoreETest(test, scores);
  }

  throw new Error("No scoring engine is implemented for this test.");
}
