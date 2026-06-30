import { notFound } from "next/navigation";
import { DiagnosticResultsClient } from "@/components/p-test-results-client";
import { getImplementedSlugs, getTestBySlug } from "@/lib/test-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getImplementedSlugs().map((slug) => ({ slug }));
}

export default async function ResultsPage({ params }: PageProps) {
  const { slug } = await params;
  const test = getTestBySlug(slug);

  if (!test) {
    notFound();
  }

  if (test.status !== "ready") {
    return (
      <main className="page-shell">
        <section className="panel warning">
          <h1>{test.title}</h1>
          <p>This diagnostic will be added after the P-Test flow is verified.</p>
        </section>
      </main>
    );
  }

  return <DiagnosticResultsClient test={test} />;
}
