import type { ScoreMap, ScoreValue } from "./types";

export const P_TEST_STORAGE_KEY = "place-tests:p-test:v1";

export function getTestStorageKey(slug: string): string {
  return `place-tests:${slug}:v1`;
}

export interface StoredPTestSession {
  version: 1;
  scores: Partial<ScoreMap>;
  updatedAt: string;
}

export function parseStoredSession(value: string | null): StoredPTestSession {
  if (!value) {
    return createEmptySession();
  }

  try {
    const parsed = JSON.parse(value) as StoredPTestSession;

    if (parsed.version !== 1 || typeof parsed.scores !== "object" || parsed.scores === null) {
      return createEmptySession();
    }

    return {
      version: 1,
      scores: sanitizeScores(parsed.scores),
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString()
    };
  } catch {
    return createEmptySession();
  }
}

export function serializeSession(scores: Partial<ScoreMap>): string {
  return JSON.stringify({
    version: 1,
    scores: sanitizeScores(scores),
    updatedAt: new Date().toISOString()
  } satisfies StoredPTestSession);
}

function createEmptySession(): StoredPTestSession {
  return {
    version: 1,
    scores: {},
    updatedAt: new Date().toISOString()
  };
}

function sanitizeScores(scores: Partial<ScoreMap>): Partial<ScoreMap> {
  return Object.fromEntries(
    Object.entries(scores).filter((entry): entry is [string, ScoreValue] => {
      const value = entry[1];
      return value === 1 || value === 2 || value === 3 || value === 4;
    })
  );
}
