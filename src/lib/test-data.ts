import aTest from "../../data/tests/a-test.json";
import cTest from "../../data/tests/c-test.json";
import eTest from "../../data/tests/e-test.json";
import lTest from "../../data/tests/l-test.json";
import pTest from "../../data/tests/p-test.json";
import type {
  ATestDefinition,
  CTestDefinition,
  ETestDefinition,
  LTestDefinition,
  PTestDefinition,
  TestDefinition
} from "./types";

const tests: TestDefinition[] = [
  pTest as unknown as PTestDefinition,
  lTest as unknown as LTestDefinition,
  aTest as unknown as ATestDefinition,
  cTest as unknown as CTestDefinition,
  eTest as unknown as ETestDefinition
];

export function getAllTests(): TestDefinition[] {
  return tests;
}

export function getTestBySlug(slug: string): TestDefinition | undefined {
  return tests.find((test) => test.slug === slug);
}

export function getPTest(): PTestDefinition {
  return pTest as unknown as PTestDefinition;
}

export function getLTest(): LTestDefinition {
  return lTest as unknown as LTestDefinition;
}

export function getATest(): ATestDefinition {
  return aTest as unknown as ATestDefinition;
}

export function getCTest(): CTestDefinition {
  return cTest as unknown as CTestDefinition;
}

export function getETest(): ETestDefinition {
  return eTest as unknown as ETestDefinition;
}

export function getImplementedSlugs(): string[] {
  return tests.map((test) => test.slug);
}
