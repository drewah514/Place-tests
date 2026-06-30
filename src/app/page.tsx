import Image from "next/image";
import Link from "next/link";
import { getAllTests } from "@/lib/test-data";
import type { ReadyTestDefinition } from "@/lib/types";

const dimensions = [
  {
    letter: "P",
    name: "Purposeful Pursuit",
    slug: "p-test",
    short: "Your internal compass",
    body:
      "Conviction, focus, and calling that point you toward what is true, steady, and worth pursuing.",
    icon: "compass"
  },
  {
    letter: "L",
    name: "Limitless Learning",
    slug: "l-test",
    short: "A teachable rhythm",
    body:
      "A way of learning across past, present, and future so experience becomes wisdom over time.",
    icon: "clock"
  },
  {
    letter: "A",
    name: "Ambitious Agility",
    slug: "a-test",
    short: "Drive with responsive wisdom",
    body:
      "Forward movement paired with the ability to accelerate, brake, and shift when conditions change.",
    icon: "road"
  },
  {
    letter: "C",
    name: "Confident Culture",
    slug: "c-test",
    short: "Trust people can experience",
    body:
      "The lived environment formed through competence, character, clarity, courage, connection, and conduct.",
    icon: "rail"
  },
  {
    letter: "E",
    name: "Expedient Evolution",
    slug: "e-test",
    short: "Sustainable transformation",
    body:
      "Empowerment, experimentation, and edification woven together so leaders keep becoming without coming apart.",
    icon: "strand"
  }
] as const;

export default function HomePage() {
  const tests = getAllTests().filter(
    (test): test is ReadyTestDefinition => test.status === "ready"
  );

  return (
    <main className="marketing-page">
      <header className="site-header" aria-label="Primary">
        <Link className="site-brand" href="/">
          <span className="site-brand-mark">P</span>
          <span>PLACE Tests</span>
        </Link>
        <nav className="site-nav" aria-label="Site">
          <a href="#tests">Tests</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#dimensions">Framework</a>
          <Link href="/qr">QR Codes</Link>
        </nav>
      </header>

      <section className="book-hero" id="top">
        <div className="book-hero-copy">
          <h1>PLACE Tests</h1>
          <p>
            Five leadership diagnostics that help you name where you are, understand what your
            result means, and take one practical next step to strengthen your PLACE.
          </p>
          <div className="book-hero-actions" aria-label="Primary actions">
            <a className="site-button" href="#tests">
              Choose a Test
            </a>
            <Link className="site-button site-button-secondary" href="/qr">
              View QR Codes
            </Link>
          </div>
        </div>
        <div className="book-hero-art">
          <Image
            src="/images/place-hero.png"
            alt="An open book on a winding path with compass, clock, rail, and woven-strand motifs."
            width={1536}
            height={864}
            priority
          />
        </div>
      </section>

      <section className="home-steps-section" id="how-it-works" aria-label="How the tests work">
        <div className="section-heading">
          <h2>How It Works</h2>
          <p>
            Each diagnostic is designed for quick reflection and a clear next action.
          </p>
        </div>
        <ol className="home-step-grid">
          <li>
            <span>1</span>
            <strong>Score honestly</strong>
            <p>Move through each category and choose the score that best reflects your current reality.</p>
          </li>
          <li>
            <span>2</span>
            <strong>Read your result</strong>
            <p>Review your part totals, combined result, and the specific area that needs attention.</p>
          </li>
          <li>
            <span>3</span>
            <strong>Take the next step</strong>
            <p>Use the Strengthening Your PLACE action, then rescore after intentional practice.</p>
          </li>
        </ol>
      </section>

      <section className="dimensions-section" id="dimensions">
        <div className="section-heading">
          <h2>The PLACE Framework</h2>
          <p>
            Each dimension has its own diagnostic. Take one test at a time and work the next step
            before moving on to another area.
          </p>
        </div>

        <div className="dimension-feature">
          <DimensionIcon name="compass" />
          <div>
            <span className="dimension-letter">P</span>
            <h3>Purposeful Pursuit</h3>
            <p>
              Your internal compass: conviction, focus, and calling that points you toward what is
              true and worth pursuing.
            </p>
            <Link href="/tests/p-test">
              Explore the Test
              <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className="dimension-grid">
          {dimensions.slice(1).map((dimension) => (
            <article className={`dimension-card dimension-${dimension.letter.toLowerCase()}`} key={dimension.name}>
              <DimensionIcon name={dimension.icon} />
              <div>
                <span className="dimension-letter">{dimension.letter}</span>
                <h3>{dimension.name}</h3>
                <strong>{dimension.short}</strong>
                <p>{dimension.body}</p>
                <Link href={`/tests/${dimension.slug}`}>
                  Explore the Test
                  <ArrowIcon />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="tests-section" id="tests">
        <div className="section-heading section-heading-left">
          <h2>Choose Your PLACE Test</h2>
          <p>
            Start with the dimension that needs the most attention right now. Each test saves
            progress on this device and gives a printable result page.
          </p>
        </div>

        <div className="test-list" aria-label="PLACE tests">
          {tests.map((test) => {
            const dimension = dimensions.find((item) => item.slug === test.slug);
            const testLabel = dimension ? `${dimension.letter}-Test` : test.title;

            return (
              <article className="test-row" key={test.slug}>
                <div className={`test-mark test-mark-${dimension?.letter.toLowerCase() ?? "p"}`}>
                  {dimension?.letter ?? test.title.charAt(0)}
                </div>
                <div className="test-row-copy">
                  <h3>{testLabel}</h3>
                  <p>{test.descriptor}</p>
                </div>
                <Link className="test-start-link" href={`/tests/${test.slug}`}>
                  Start Test
                  <ArrowIcon />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="buy-section" id="book">
        <div className="book-cover" aria-hidden="true">
          <span>Step Into</span>
          <strong>Your PLACE</strong>
          <small>A Leadership Framework</small>
        </div>
        <div>
          <h2>About Step Into Your PLACE</h2>
          <p>
            The PLACE Tests are companions to the Step Into Your PLACE leadership framework. The
            goal is not to create one overall score, but to help you identify the next area to
            strengthen with purpose and practice.
          </p>
          <div className="buy-actions">
            <a className="text-link" href="#tests">
              Choose a Test
              <ArrowIcon />
            </a>
            <Link className="text-link" href="/qr">
              Open QR Codes
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function DimensionIcon({ name }: { name: (typeof dimensions)[number]["icon"] }) {
  if (name === "clock") {
    return (
      <svg className="dimension-icon" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="24" />
        <path d="M32 14v18l12 8" />
        <path d="M32 4v8M32 52v8M4 32h8M52 32h8" />
      </svg>
    );
  }

  if (name === "road") {
    return (
      <svg className="dimension-icon" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M12 56c8-16 12-28 9-48" />
        <path d="M52 56C42 39 40 22 45 8" />
        <path d="M32 54v-8M32 38v-7M32 23v-6" />
        <path d="M44 16l8-8M48 8h4v4" />
      </svg>
    );
  }

  if (name === "rail") {
    return (
      <svg className="dimension-icon" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M12 48c11-18 29-18 40 0" />
        <path d="M18 50h28M14 56h36" />
        <path d="M23 47v9M32 42v14M41 47v9" />
      </svg>
    );
  }

  if (name === "strand") {
    return (
      <svg className="dimension-icon" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M22 8c24 16 24 32 0 48" />
        <path d="M42 8C18 24 18 40 42 56" />
        <path d="M24 18h16M20 32h24M24 46h16" />
      </svg>
    );
  }

  return (
    <svg className="dimension-icon" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="24" />
      <circle cx="32" cy="32" r="5" />
      <path d="M32 8v12M32 44v12M8 32h12M44 32h12" />
      <path d="m25 39 6-17 8 14-14 3Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}
