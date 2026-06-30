"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { NextStepCard } from "@/components/NextStepCard";
import { ResultSummary } from "@/components/ResultSummary";
import { isCompleteScoreMap, scoreDiagnostic } from "@/lib/scoring";
import { getTestStorageKey, parseStoredSession } from "@/lib/storage";
import type { ReadyTestDefinition, ScoreMap } from "@/lib/types";

interface DiagnosticResultsClientProps {
  test: ReadyTestDefinition;
}

export function DiagnosticResultsClient({ test }: DiagnosticResultsClientProps) {
  const [scores, setScores] = useState<Partial<ScoreMap>>({});
  const [hydrated, setHydrated] = useState(false);
  const storageKey = getTestStorageKey(test.slug);

  useEffect(() => {
    const stored = parseStoredSession(window.localStorage.getItem(storageKey));
    setScores(stored.scores);
    setHydrated(true);
  }, [storageKey]);

  const result = useMemo(() => {
    if (!isCompleteScoreMap(test, scores)) {
      return null;
    }

    return scoreDiagnostic(test, scores);
  }, [scores, test]);

  if (!hydrated) {
    return (
      <main className="page-shell" data-test-theme={test.slug}>
        <section className="panel">
          <p>Loading saved {test.title.split(":")[0]} scores...</p>
        </section>
      </main>
    );
  }

  if (!result) {
    return (
      <main className="page-shell" data-test-theme={test.slug}>
        <nav className="topbar no-print" aria-label="Primary">
          <Link className="brand" href={`/tests/${test.slug}`}>
            <span className="brand-mark">{test.documentTitle.replace("THE ", "").charAt(0)}</span>
            PLACE Tests
          </Link>
        </nav>

        <section className="panel warning">
          <h1>Your {test.title.split(":")[0]} is not complete yet.</h1>
          <p>Return to the test and score every category before viewing results.</p>
        </section>
        <Link className="button" href={`/tests/${test.slug}/take`}>
          Continue {test.title.split(":")[0]}
        </Link>
      </main>
    );
  }

  return (
    <main className="page-shell" data-test-theme={test.slug}>
      <nav className="topbar no-print" aria-label="Primary">
        <Link className="brand" href={`/tests/${test.slug}`}>
          <span className="brand-mark">{test.documentTitle.replace("THE ", "").charAt(0)}</span>
          PLACE Tests
        </Link>
      </nav>

      <ResultSummary result={result} test={test} />
      <NextStepCard result={result} />

      <div className="sticky-actions no-print">
        <button className="button" data-testid="print-result-button" onClick={() => window.print()} type="button">
          Print or Save Result
        </button>
        <Link className="button-secondary" data-testid="edit-scores-link" href={`/tests/${test.slug}/take`}>
          Edit Scores
        </Link>
      </div>
    </main>
  );
}
