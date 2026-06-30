"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ProgressBar } from "@/components/ProgressBar";
import { ReviewAnswers } from "@/components/ReviewAnswers";
import { TestQuestion } from "@/components/TestQuestion";
import { getAllCategories, isCompleteScoreMap } from "@/lib/scoring";
import { getTestStorageKey, parseStoredSession, serializeSession } from "@/lib/storage";
import type { ReadyTestDefinition, ScoreMap, ScoreValue } from "@/lib/types";

interface DiagnosticTakeClientProps {
  test: ReadyTestDefinition;
}

export function DiagnosticTakeClient({ test }: DiagnosticTakeClientProps) {
  const categories = useMemo(() => getAllCategories(test), [test]);
  const [scores, setScores] = useState<Partial<ScoreMap>>({});
  const [hydrated, setHydrated] = useState(false);
  const storageKey = getTestStorageKey(test.slug);

  useEffect(() => {
    const stored = parseStoredSession(window.localStorage.getItem(storageKey));
    setScores(stored.scores);
    setHydrated(true);
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(storageKey, serializeSession(scores));
  }, [hydrated, scores, storageKey]);

  const answeredCount = categories.filter((category) => scores[category.id]).length;
  const isComplete = isCompleteScoreMap(test, scores);

  function setScore(categoryId: string, score: ScoreValue) {
    setScores((current) => ({
      ...current,
      [categoryId]: score
    }));
  }

  function resetScores() {
    setScores({});
    window.localStorage.removeItem(storageKey);
  }

  return (
    <main className="page-shell" data-test-theme={test.slug}>
      <nav className="topbar no-print" aria-label="Primary">
        <Link className="brand" href={`/tests/${test.slug}`}>
          <span className="brand-mark">{test.documentTitle.replace("THE ", "").charAt(0)}</span>
          PLACE Tests
        </Link>
      </nav>

      <section className="hero">
        <h1>{test.title}</h1>
        <p className="subtitle">Rate each category from 1 to 4.</p>
        <p className="descriptor">
          Choose the closest fit. If two scores feel accurate, choose the lower score.
        </p>
        <ProgressBar current={answeredCount} total={categories.length} />
      </section>

      {test.parts.map((part) => (
        <section className="part-section" key={part.id}>
          <div className="part-heading">
            <h2>{part.title}</h2>
            <p>{part.subtitle}</p>
          </div>

          {part.categories.map((category) => (
            <TestQuestion
              category={category}
              key={category.id}
              scale={test.scale}
              selectedScore={scores[category.id]}
              onSelect={setScore}
            />
          ))}
        </section>
      ))}

      <ReviewAnswers scores={scores} test={test} />

      <div className="sticky-actions no-print">
        <div className="progress-text">
          {answeredCount} of {categories.length} categories scored
        </div>
        {isComplete ? (
          <Link className="button" data-testid="view-results-link" href={`/tests/${test.slug}/results`}>
            View Results
          </Link>
        ) : (
          <button className="button" disabled type="button">
            Score all categories to continue
          </button>
        )}
        <button className="button-secondary" onClick={resetScores} type="button">
          Clear Saved Progress
        </button>
      </div>
    </main>
  );
}
