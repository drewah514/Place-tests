import type { ReadyTestDefinition } from "@/lib/types";

interface TestIntroProps {
  test: ReadyTestDefinition;
}

export function TestIntro({ test }: TestIntroProps) {
  const howItWorksSteps = getHowItWorksSteps(test.parts.length);

  return (
    <>
      <section className="hero">
        <h1>{test.title}</h1>
        <p className="subtitle">{test.subtitle}</p>
        <p className="descriptor">{test.descriptor}</p>
        <div className="intro-stack">
          {test.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Scoring Scale</h2>
        <div className="scale-grid">
          {test.scale.map((item) => (
            <div className="scale-item" key={item.value}>
              <span className="scale-number">{item.value}</span>
              <strong>{item.label}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>How It Works</h2>
        <ol className="how-it-works-steps">
          {howItWorksSteps.map((step, index) => (
            <li key={step}>
              <span aria-hidden="true">{index + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function getHowItWorksSteps(partCount: number): string[] {
  const scoreScope = partCount === 1 ? "one part" : `${getPartCountLabel(partCount)} parts`;
  const firstStep =
    `This test has ${scoreScope}. Score each category from 1 to 4 based on your current reality. Choose the closest fit; if two scores feel true, choose the lower one.`;

  return [
    firstStep,
    "View your results and follow the Next Step.",
    "Complete the Step, then rescore the test to find your Next Step."
  ];
}

function getPartCountLabel(count: number): string {
  const labels: Record<number, string> = {
    1: "one",
    2: "two",
    3: "three"
  };

  return labels[count] ?? String(count);
}
