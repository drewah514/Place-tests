import {
  assertClassification,
  buildRecommendations,
  getAllCategories,
  isCompleteScoreMap,
  scorePart
} from "./shared";
import type {
  PTestDefinition,
  PTestScoreResult,
  ResultTarget,
  ScoreMap,
  TestCategory,
} from "../types";

export function scorePTest(test: PTestDefinition, scores: ScoreMap): PTestScoreResult {
  if (!isCompleteScoreMap(test, scores)) {
    throw new Error("P-Test scoring requires every category to have a score from 1 to 4.");
  }

  const purpose = scorePart(test.parts[0], scores);
  const pursuit = scorePart(test.parts[1], scores);
  const purposeClassification = assertClassification(purpose.classification);
  const pursuitClassification = assertClassification(pursuit.classification);
  const combinedResult = test.results.matrix[purposeClassification][pursuitClassification];

  if (!combinedResult) {
    throw new Error(
      `No combined result for Purpose ${purposeClassification} and Pursuit ${pursuitClassification}.`
    );
  }

  return {
    partResults: [purpose, pursuit],
    parts: {
      purpose,
      pursuit
    },
    combinedResult,
    recommendations: getRecommendations(test, scores, combinedResult.target)
  };
}

function getRecommendations(test: PTestDefinition, scores: ScoreMap, target: ResultTarget) {
  return buildRecommendations(getTargetCategories(test, target, scores), scores);
}

function getTargetCategories(
  test: PTestDefinition,
  target: ResultTarget,
  scores: ScoreMap
): TestCategory[] {
  if (target === "all") {
    const belowFour = getAllCategories(test).filter((category) => scores[category.id] < 4);
    return belowFour.length > 0 ? belowFour : getAllCategories(test);
  }

  const part = test.parts.find((candidate) => candidate.id === target);

  if (!part) {
    throw new Error(`Unknown result target: ${target}`);
  }

  return part.categories;
}
