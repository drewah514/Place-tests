import type { ReadyTestDefinition, ScoreMap, ScoreRange } from "@/lib/types";

interface ReviewAnswersProps {
  scores: Partial<ScoreMap>;
  test: ReadyTestDefinition;
}

export function ReviewAnswers({ scores, test }: ReviewAnswersProps) {
  return (
    <section className="part-section review-panel" aria-labelledby="review-heading">
      <div className="part-heading">
        <h2 id="review-heading">Review Your Scores</h2>
        <p>Confirm each category score before viewing results.</p>
      </div>

      <div className="review-part-grid">
        {test.parts.map((part) => {
          const total = part.categories.reduce((sum, category) => sum + (scores[category.id] ?? 0), 0);
          const answered = part.categories.filter((category) => scores[category.id]).length;

          return (
            <section className="review-part-card" key={part.id} aria-label={`${part.shortTitle} score review`}>
              <div className="review-part-summary">
                <div>
                  <h3>{part.shortTitle}</h3>
                  <p>
                    {answered} of {part.categories.length} categories answered
                  </p>
                </div>
                <span className="score-total-pill" aria-label={`${part.shortTitle} total score ${total}`}>
                  {total}
                </span>
              </div>

              <div className="part-range-list" aria-label={`${part.shortTitle} result ranges`}>
                {part.ranges.map((range) => (
                  <span
                    className={isRangeActive(total, range) ? "range-pill is-active" : "range-pill"}
                    key={`${part.id}-${range.label}`}
                  >
                    {range.label}: {range.min}-{range.max}
                  </span>
                ))}
              </div>

              <dl className="review-score-list">
                {part.categories.map((category) => {
                  const score = scores[category.id];
                  const scoreLabel = score ? test.scale.find((item) => item.value === score)?.label : undefined;

                  return (
                    <div className="review-score-row" key={category.id}>
                      <dt>{category.name}</dt>
                      <dd className={score ? undefined : "is-missing"}>
                        {score ? (
                          <>
                            <span className="review-score-number">{score}</span>
                            <span>{scoreLabel}</span>
                          </>
                        ) : (
                          "Not scored"
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </section>
          );
        })}
      </div>
    </section>
  );
}

function isRangeActive(total: number, range: ScoreRange): boolean {
  return total >= range.min && total <= range.max;
}
