import Link from "next/link";
import { notFound } from "next/navigation";
import { TestIntro } from "@/components/TestIntro";
import { getImplementedSlugs, getTestBySlug } from "@/lib/test-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getImplementedSlugs().map((slug) => ({ slug }));
}

export default async function TestStartPage({ params }: PageProps) {
  const { slug } = await params;
  const test = getTestBySlug(slug);

  if (!test) {
    notFound();
  }

  if (test.status !== "ready") {
    return (
      <main className="page-shell" data-test-theme={test.slug}>
        <Header test={test} />
        <section className="panel warning">
          <h1>{test.title}</h1>
          <p>This diagnostic will be added after the P-Test flow is verified.</p>
        </section>
        <Link className="button-secondary" href="/tests/p-test">
          Open P-Test
        </Link>
      </main>
    );
  }

  return (
    <main className="page-shell" data-test-theme={test.slug}>
      <Header test={test} />
      <TestIntro test={test} />

      <section className="panel" aria-label="Test parts">
        <div className="structure-grid">
          {test.parts.map((part, index) => (
            <article className="structure-card" key={part.id}>
              <span className="part-kicker">{getPartLabel(index, test.parts.length)}</span>
              <h3>{part.shortTitle}</h3>
              <p>{part.categories.map((category) => category.name).join(", ")}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="cta-row start-page-cta">
        <Link className="button" data-testid="start-test-link" href={`/tests/${test.slug}/take`}>
          Start the Test
        </Link>
      </div>
    </main>
  );
}

function getPartLabel(index: number, partCount: number): string {
  if (partCount === 1) {
    return "Part I";
  }

  return `Part ${toRomanNumeral(index + 1)}`;
}

function toRomanNumeral(value: number): string {
  const numerals = ["I", "II", "III", "IV", "V"];

  return numerals[value - 1] ?? String(value);
}

function Header({ test }: { test: { documentTitle?: string; slug: string } }) {
  return (
    <nav className="topbar no-print" aria-label="Primary">
      <Link className="brand" href={`/tests/${test.slug}`}>
        <span className="brand-mark">
          {(test.documentTitle ?? test.slug).replace("THE ", "").charAt(0).toUpperCase()}
        </span>
        PLACE Tests
      </Link>
    </nav>
  );
}
