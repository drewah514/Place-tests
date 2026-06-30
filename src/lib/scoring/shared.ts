import type {
  CategoryLevel,
  Classification,
  PartScoreResult,
  ReadyTestDefinition,
  ScoreMap,
  ScoreRange,
  ScoreValue,
  StrengtheningRecommendation,
  TestCategory,
  TestPart
} from "../types";

export function isScoreValue(value: unknown): value is ScoreValue {
  return value === 1 || value === 2 || value === 3 || value === 4;
}

export function getAllCategories(test: ReadyTestDefinition): TestCategory[] {
  return test.parts.flatMap((part) => part.categories);
}

export function isCompleteScoreMap(
  test: ReadyTestDefinition,
  scores: Partial<ScoreMap>
): scores is ScoreMap {
  return getAllCategories(test).every((category) => isScoreValue(scores[category.id]));
}

export function assertClassification(value: string): Classification {
  if (value === "Low" || value === "Medium" || value === "High") {
    return value;
  }

  throw new Error(`Expected Low, Medium, or High classification, received ${value}.`);
}

export function classifyTotal(total: number, ranges: ScoreRange[]): string {
  const range = ranges.find((candidate) => total >= candidate.min && total <= candidate.max);

  if (!range) {
    throw new Error(`No classification range covers total ${total}`);
  }

  return range.label;
}

export function scorePart(part: TestPart, scores: ScoreMap): PartScoreResult {
  const total = part.categories.reduce((sum, category) => sum + scores[category.id], 0);

  return {
    partId: part.id,
    title: part.title,
    shortTitle: part.shortTitle,
    total,
    maxScore: part.maxScore,
    classification: classifyTotal(total, part.ranges)
  };
}

export function buildRecommendations(
  categories: TestCategory[],
  scores: ScoreMap
): StrengtheningRecommendation[] {
  const lowestScore = categories.reduce(
    (lowest, category) => Math.min(lowest, scores[category.id]),
    4
  );

  return categories
    .filter((category) => scores[category.id] === lowestScore)
    .map((category) => {
      const score = scores[category.id];
      const action = category.strengtheningActions.find((item) => item.value === score);

      if (!action) {
        throw new Error(`No strengthening action for ${category.id} at score ${score}`);
      }

      return {
        category,
        score,
        action: action as CategoryLevel
      };
    });
}
