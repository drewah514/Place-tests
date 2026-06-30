const qrTests = [
  { slug: "p-test", title: "P-Test: Purposeful Pursuit" },
  { slug: "l-test", title: "L-Test: Limitless Learning" },
  { slug: "a-test", title: "A-Test: Ambitious Agility" },
  { slug: "c-test", title: "C-Test: Confident Culture" },
  { slug: "e-test", title: "E-Test: Expedient Evolution" }
];

export default function QrPage() {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || process.env.BASE_URL || "https://stepintoyourplace.com";

  return (
    <main className="page-shell qr-page">
      <section className="hero">
        <h1>PLACE Test QR Codes</h1>
        <p className="descriptor">Use these QR-safe links for printing.</p>
      </section>

      <section className="qr-grid" aria-label="PLACE Test QR codes">
        {qrTests.map((test) => {
          const url = new URL(`/go/${test.slug}`, baseUrl).toString();

          return (
            <article className="qr-card" key={test.slug}>
              <img alt={`QR code for ${test.title}`} src={`/qr/${test.slug}.svg`} />
              <h2>{test.title}</h2>
              <a href={url}>{url}</a>
            </article>
          );
        })}
      </section>
    </main>
  );
}
