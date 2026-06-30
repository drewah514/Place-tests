import {
  assertClassification,
  buildRecommendations,
  getAllCategories,
  isCompleteScoreMap,
  scorePart
} from "./shared";
import type {
  Classification,
  LTestDefinition,
  LTestScoreResult,
  PartScoreResult,
  ScoreMap,
  TestCategory
} from "../types";

export function scoreLTest(test: LTestDefinition, scores: ScoreMap): LTestScoreResult {
  if (!isCompleteScoreMap(test, scores)) {
    throw new Error("L-Test scoring requires every category to have a score from 1 to 4.");
  }

  const partResults = test.parts.map((part) => scorePart(part, scores));
  const pattern = getThreePartPattern(
    partResults.map((part) => assertClassification(part.classification))
  );
  const combinedResult = test.results.patterns[pattern];

  if (!combinedResult) {
    throw new Error(`No combined result for L-Test pattern ${pattern}.`);
  }

  return {
    partResults,
    parts: Object.fromEntries(partResults.map((part) => [part.partId, part])),
    combinedResult,
    recommendations: buildRecommendations(
      getTargetCategories(test, scores, partResults, combinedResult.target),
      scores
    )
  };
}

export function getThreePartPattern(classifications: Classification[]): string {
  const counts = {
    Low: classifications.filter((item) => item === "Low").length,
    Medium: classifications.filter((item) => item === "Medium").length,
    High: classifications.filter((item) => item === "High").length
  };

  if (counts.Low === 3) return "L/L/L";
  if (counts.Low === 2 && counts.Medium === 1) return "L/L/M";
  if (counts.Low === 1 && counts.Medium === 2) return "L/M/M";
  if (counts.Medium === 3) return "M/M/M";
  if (counts.High === 1 && counts.Low === 2) return "H/L/L";
  if (counts.High === 1 && counts.Medium === 1 && counts.Low === 1) return "H/M/L";
  if (counts.High === 2 && counts.Low === 1) return "H/H/L";
  if (counts.High === 1 && counts.Medium === 2) return "H/M/M";
  if (counts.High === 2 && counts.Medium === 1) return "H/H/M";
  if (counts.High === 3) return "H/H/H";

  throw new Error(`Unsupported three-part classification pattern: ${classifications.join(", ")}`);
}

function getTargetCategories(
  test: LTestDefinition,
  scores: ScoreMap,
  partResults: PartScoreResult[],
  target: string
): TestCategory[] {
  if (target === "all") {
    const belowFour = getAllCategories(test).filter((category) => scores[category.id] < 4);
    return belowFour.length > 0 ? belowFour : getAllCategories(test);
  }

  if (target === "lowestPart") {
    const lowestTotal = Math.min(...partResults.map((part) => part.total));
    return categoriesForPartIds(
      test,
      partResults.filter((part) => part.total === lowestTotal).map((part) => part.partId)
    );
  }

  if (target === "lowPart") {
    return categoriesForPartIds(
      test,
      partResults.filter((part) => part.classification === "Low").map((part) => part.partId)
    );
  }

  if (target === "lowerMediumPart") {
    const mediumParts = partResults.filter((part) => part.classification === "Medium");
    const lowestMediumTotal = Math.min(...mediumParts.map((part) => part.total));
    return categoriesForPartIds(
      test,
      mediumParts.filter((part) => part.total === lowestMediumTotal).map((part) => part.partId)
    );
  }

  if (target === "remainingMediumPart") {
    return categoriesForPartIds(
      test,
      partResults.filter((part) => part.classification === "Medium").map((part) => part.partId)
    );
  }

  return categoriesForPartIds(test, [target]);
}

function categoriesForPartIds(test: LTestDefinition, partIds: string[]): TestCategory[] {
  const partIdSet = new Set(partIds);
  const categories = test.parts
    .filter((part) => partIdSet.has(part.id))
    .flatMap((part) => part.categories);

  if (categories.length === 0) {
    throw new Error(`No L-Test categories found for target: ${partIds.join(", ")}`);
  }

  return categories;
}
