export type ScoreValue = 1 | 2 | 3 | 4;

export type Classification = "Low" | "Medium" | "High";

export type ResultTarget = string;

export type ScoreMap = Record<string, ScoreValue>;

export interface ScaleItem {
  value: ScoreValue;
  label: string;
}

export interface ScoreRange {
  label: string;
  min: number;
  max: number;
}

export interface CategoryLevel {
  value: ScoreValue;
  label: string;
  text: string;
}

export interface TestCategory {
  id: string;
  partId: string;
  order: number;
  name: string;
  prompt: string;
  body: string;
  scoringDescriptions: CategoryLevel[];
  strengtheningActions: CategoryLevel[];
}

export interface TestPart {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  scorecardTitle?: string;
  maxScore: number;
  ranges: ScoreRange[];
  categories: TestCategory[];
}

export interface CombinedResult {
  id: string;
  title: string;
  metaphor?: string;
  body: string;
  nextStep: string;
  target: ResultTarget;
}

export interface TotalRangeResult extends CombinedResult {
  scoreRange: string;
  min: number;
  max: number;
}

export interface PTestDefinition {
  id: "p-test";
  slug: "p-test";
  status: "ready";
  title: string;
  documentTitle: string;
  subtitle: string;
  descriptor: string;
  intro: string[];
  scale: ScaleItem[];
  instructions: string[];
  parts: [TestPart, TestPart];
  results: {
    type: "twoPartMatrix";
    rowPartId: "purpose";
    columnPartId: "pursuit";
    matrix: Record<Classification, Record<Classification, CombinedResult>>;
  };
}

export interface LTestDefinition {
  id: "l-test";
  slug: "l-test";
  status: "ready";
  title: string;
  documentTitle: string;
  subtitle: string;
  descriptor: string;
  intro: string[];
  scale: ScaleItem[];
  instructions: string[];
  parts: [TestPart, TestPart, TestPart];
  results: {
    type: "threePartPattern";
    partIds: string[];
    patterns: Record<string, CombinedResult & { pattern: string }>;
  };
}

export interface ATestDefinition {
  id: "a-test";
  slug: "a-test";
  status: "ready";
  title: string;
  documentTitle: string;
  subtitle: string;
  descriptor: string;
  intro: string[];
  scale: ScaleItem[];
  instructions: string[];
  parts: [TestPart, TestPart];
  results: {
    type: "twoPartMatrix";
    rowPartId: "ambition";
    columnPartId: "agility";
    matrix: Record<Classification, Record<Classification, CombinedResult>>;
  };
}

export interface CTestDefinition {
  id: "c-test";
  slug: "c-test";
  status: "ready";
  title: string;
  documentTitle: string;
  subtitle: string;
  descriptor: string;
  intro: string[];
  scale: ScaleItem[];
  instructions: string[];
  parts: [TestPart];
  results: {
    type: "totalRange";
    partId: "culture";
    maxScore: 40;
    ranges: TotalRangeResult[];
  };
}

export interface ETestDefinition {
  id: "e-test";
  slug: "e-test";
  status: "ready";
  title: string;
  documentTitle: string;
  subtitle: string;
  descriptor: string;
  intro: string[];
  scale: ScaleItem[];
  instructions: string[];
  parts: [TestPart, TestPart, TestPart];
  results: {
    type: "threePartPattern";
    partIds: ["empowerment", "experimentation", "edification"];
    patterns: Record<string, CombinedResult & { pattern: string }>;
  };
}

export type ReadyTestDefinition =
  | PTestDefinition
  | LTestDefinition
  | ATestDefinition
  | CTestDefinition
  | ETestDefinition;

export interface PlaceholderTest {
  id: string;
  slug: string;
  status: "not_implemented";
  title: string;
}

export type TestDefinition = ReadyTestDefinition | PlaceholderTest;

export interface PartScoreResult {
  partId: string;
  title: string;
  shortTitle: string;
  total: number;
  maxScore: number;
  classification: string;
}

export interface StrengtheningRecommendation {
  category: TestCategory;
  score: ScoreValue;
  action: CategoryLevel;
}

export interface DiagnosticScoreResult {
  partResults: PartScoreResult[];
  parts: Record<string, PartScoreResult>;
  combinedResult: CombinedResult;
  recommendations: StrengtheningRecommendation[];
  focusPartResults?: PartScoreResult[];
}

export interface PTestScoreResult extends DiagnosticScoreResult {
  parts: Record<"purpose" | "pursuit", PartScoreResult>;
}

export interface LTestScoreResult extends DiagnosticScoreResult {
  parts: Record<string, PartScoreResult>;
}

export interface ATestScoreResult extends DiagnosticScoreResult {
  parts: Record<"ambition" | "agility", PartScoreResult>;
}

export interface CTestScoreResult extends DiagnosticScoreResult {
  parts: Record<"culture", PartScoreResult>;
}

export interface ETestScoreResult extends DiagnosticScoreResult {
  parts: Record<"empowerment" | "experimentation" | "edification", PartScoreResult>;
}
