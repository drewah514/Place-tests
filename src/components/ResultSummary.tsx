import type { DiagnosticScoreResult, ReadyTestDefinition } from "@/lib/types";

interface ResultSummaryProps {
  result: DiagnosticScoreResult;
  test: ReadyTestDefinition;
}

export function ResultSummary({ result, test }: ResultSummaryProps) {
  const isTotalRangeResult = test.results.type === "totalRange";

  return (
    <>
      <section className="result-hero">
        <h1 className="result-title">{result.combinedResult.title}</h1>
        {result.combinedResult.metaphor ? (
          <p className="result-metaphor">{result.combinedResult.metaphor}</p>
        ) : null}
        <p className="result-description">{result.combinedResult.body}</p>
      </section>

      <section className="panel">
        <h2>{isTotalRangeResult ? "Total Score" : "Part Totals"}</h2>
        <div className="summary-grid">
          {result.partResults.map((part) => (
            <div className="summary-card" key={part.partId}>
              <div>
                <strong>{part.shortTitle}</strong>
                <p>
                  {part.total} / {part.maxScore}
                </p>
              </div>
              <span className="classification-pill">{part.classification}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
