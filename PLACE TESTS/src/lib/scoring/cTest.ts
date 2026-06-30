import { buildRecommendations, getAllCategories, isCompleteScoreMap, scorePart } from "./shared";
import type { CTestDefinition, CTestScoreResult, ScoreMap } from "../types";

export function scoreCTest(test: CTestDefinition, scores: ScoreMap): CTestScoreResult {
  if (!isCompleteScoreMap(test, scores)) {
    throw new Error("C-Test scoring requires every category to have a score from 1 to 4.");
  }

  const culture = scorePart(test.parts[0], scores);
  const combinedResult = test.results.ranges.find(
    (range) => culture.total >= range.min && culture.total <= range.max
  );

  if (!combinedResult) {
    throw new Error(`No C-Test result range covers total ${culture.total}.`);
  }

  return {
    partResults: [culture],
    parts: {
      culture
    },
    combinedResult,
    recommendations: buildRecommendations(getAllCategories(test), scores)
  };
}
