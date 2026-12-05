import Link from "next/link";

const principles = [
  {
    title: "First-principles abstraction",
    description:
      "Strip away surface noise and find the core structure behind a problem instead of patching symptoms with extra layers.",
  },
  {
    title: "Simple primitives, high leverage",
    description:
      "Build small, composable mechanisms that solve a broad class of problems rather than brittle one-off hacks.",
  },
  {
    title: "Empiricism over hype",
    description:
      "Measure behavior, latency, edge cases, and failure modes with real data instead of guessing.",
  },
  {
    title: "Pragmatic shippability",
    description:
      "Get a clean, working version into real workflows early, then iterate from actual bottlenecks.",
  },
];

export const metadata = {
  title: "Playbook",
  description:
    "A collection of engineering principles that shape how I approach building things.",
};

export default function Playbook() {
  return (
    <>
      <div className="migration-bar" role="status">
        This site is currently under migration. Some content may be incomplete.
      </div>

      <main id="top">
        <header className="page-header">
          <Link href="/" className="back-link">
            ← Home
          </Link>

          <h1>Playbook</h1>

          <p className="page-description">
            A few principles that shape how I approach building things.
          </p>
        </header>

        <section className="article-content">
          <ul>
            {principles.map((principle) => (
              <li key={principle.title}>
                <strong>{principle.title}:</strong>{" "}
                {principle.description}
              </li>
            ))}
          </ul>
        </section>

        <footer>
          <a className="footer-playbook" href="/playbook">
            Playbook
          </a>
          
          <span>
            © 2026 kishorkarthik ·{" "}
            <a
              href="https://github.com/kishorkarthik/kishorkarthik.github.io/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
            >
              MIT License
            </a>
          </span>

          <a href="#top">Back to top ↑</a>
        </footer>
      </main>
    </>
  );
}
