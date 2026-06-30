import {
  assertClassification,
  buildRecommendations,
  getAllCategories,
  isCompleteScoreMap,
  scorePart
} from "./shared";
import type {
  ATestDefinition,
  ATestScoreResult,
  ResultTarget,
  ScoreMap,
  TestCategory
} from "../types";

export function scoreATest(test: ATestDefinition, scores: ScoreMap): ATestScoreResult {
  if (!isCompleteScoreMap(test, scores)) {
    throw new Error("A-Test scoring requires every category to have a score from 1 to 4.");
  }

  const ambition = scorePart(test.parts[0], scores);
  const agility = scorePart(test.parts[1], scores);
  const ambitionClassification = assertClassification(ambition.classification);
  const agilityClassification = assertClassification(agility.classification);
  const combinedResult = test.results.matrix[ambitionClassification][agilityClassification];

  if (!combinedResult) {
    throw new Error(
      `No combined result for Ambition ${ambitionClassification} and Agility ${agilityClassification}.`
    );
  }

  return {
    partResults: [ambition, agility],
    parts: {
      ambition,
      agility
    },
    combinedResult,
    recommendations: buildRecommendations(
      getTargetCategories(test, combinedResult.target, scores),
      scores
    )
  };
}

function getTargetCategories(
  test: ATestDefinition,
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
