import type { DiagnosticScoreResult } from "@/lib/types";

interface NextStepCardProps {
  result: DiagnosticScoreResult;
}

export function NextStepCard({ result }: NextStepCardProps) {
  const nextStep = cleanNextStep(result.combinedResult.nextStep);

  return (
    <section className="part-section next-step-section" aria-labelledby="next-step-heading">
      <div className="part-heading next-step-heading">
        <h2 id="next-step-heading">NEXT STEP: Strengthening your PLACE</h2>
        <p className="result-body">{nextStep}</p>
      </div>

      <div className="next-step-content">
        <div className="recommendation">
          {result.recommendations.map((recommendation) => (
            <article className="recommendation-card" key={recommendation.category.id}>
              <h3>
                {recommendation.category.name}: {recommendation.score}) {recommendation.action.label}
              </h3>
              <p>{recommendation.action.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function cleanNextStep(nextStep: string): string {
  return nextStep.replace(/^Next Step:\s*/i, "");
}
