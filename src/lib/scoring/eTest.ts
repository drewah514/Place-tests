import {
  assertClassification,
  buildRecommendations,
  getAllCategories,
  isCompleteScoreMap,
  scorePart
} from "./shared";
import { getThreePartPattern } from "./lTest";
import type {
  ETestDefinition,
  ETestScoreResult,
  PartScoreResult,
  ScoreMap,
  StrengtheningRecommendation,
  TestCategory
} from "../types";

export function scoreETest(test: ETestDefinition, scores: ScoreMap): ETestScoreResult {
  if (!isCompleteScoreMap(test, scores)) {
    throw new Error("E-Test scoring requires every category to have a score from 1 to 4.");
  }

  const partResults = test.parts.map((part) => scorePart(part, scores));
  const pattern = getThreePartPattern(
    partResults.map((part) => assertClassification(part.classification))
  );
  const combinedResult = test.results.patterns[pattern];

  if (!combinedResult) {
    throw new Error(`No combined result for E-Test pattern ${pattern}.`);
  }

  const targetPartResults = getTargetPartResults(partResults, combinedResult.target);
  const targetCategories = getTargetCategories(
    test,
    scores,
    targetPartResults,
    combinedResult.target
  );
  const recommendations = buildRecommendations(targetCategories, scores);

  return {
    partResults,
    parts: Object.fromEntries(
      partResults.map((part) => [part.partId, part])
    ) as ETestScoreResult["parts"],
    combinedResult,
    recommendations,
    focusPartResults: getFocusPartResults(
      partResults,
      targetPartResults,
      recommendations,
      combinedResult.target
    )
  };
}

function getTargetPartResults(
  partResults: PartScoreResult[],
  target: string
): PartScoreResult[] {
  if (target === "all") {
    return partResults;
  }

  if (target === "lowestPart") {
    const lowestTotal = Math.min(...partResults.map((part) => part.total));
    return partResults.filter((part) => part.total === lowestTotal);
  }

  if (target === "lowPart") {
    return partResults.filter((part) => part.classification === "Low");
  }

  if (target === "lowerMediumPart") {
    const mediumParts = partResults.filter((part) => part.classification === "Medium");
    const lowestMediumTotal = Math.min(...mediumParts.map((part) => part.total));
    return mediumParts.filter((part) => part.total === lowestMediumTotal);
  }

  if (target === "remainingMediumPart") {
    return partResults.filter((part) => part.classification === "Medium");
  }

  return partResults.filter((part) => part.partId === target);
}

function getTargetCategories(
  test: ETestDefinition,
  scores: ScoreMap,
  targetPartResults: PartScoreResult[],
  target: string
): TestCategory[] {
  if (target === "all") {
    const belowFour = getAllCategories(test).filter((category) => scores[category.id] < 4);
    return belowFour.length > 0 ? belowFour : getAllCategories(test);
  }

  const partIds = targetPartResults.map((part) => part.partId);
  const categories = test.parts
    .filter((part) => partIds.includes(part.id))
    .flatMap((part) => part.categories);

  if (categories.length === 0) {
    throw new Error(`No E-Test categories found for target: ${target}`);
  }

  return categories;
}

function getFocusPartResults(
  partResults: PartScoreResult[],
  targetPartResults: PartScoreResult[],
  recommendations: StrengtheningRecommendation[],
  target: string
): PartScoreResult[] {
  if (target !== "all") {
    return targetPartResults;
  }

  const recommendedPartIds = new Set(recommendations.map((item) => item.category.partId));
  return partResults.filter((part) => recommendedPartIds.has(part.partId));
}
