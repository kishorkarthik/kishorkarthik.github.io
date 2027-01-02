import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import RepositorySearch from "@/components/RepositorySearch";
import { repositories } from "@/lib/repositories";

export const metadata = {
  title: "Repositories | Kishor Karthik",
  description: "Public GitHub repositories by Kishor Karthik.",
};

export default function RepositoriesPage() {
  return (
    <main id="top">
      <header className="page-header">
        <Link href="/" className="back-link">
          ← Home
        </Link>

        <h1>Repositories</h1>
        <p className="page-description">
          Public repositories from GitHub.
        </p>
        <div className="constellation">
          <a
            href="https://github.com/kishorkarthik/"
            target="_blank"
            rel="noopener noreferrer"
          >
            README.md ↗
          </a>
          <a
            href="https://github.com/kishorkarthik/notes"
            target="_blank"
            rel="noopener noreferrer"
          >
            Notes ↗
          </a>
          <a
            href="https://github.com/kishorkarthik/agent-scripts"
            target="_blank"
            rel="noopener noreferrer"
          >
            Agent Scripts ↗
          </a>
        </div>
      </header>

      <section>
        <RepositorySearch repositories={repositories} />
      </section>

      <footer>
        <span>
          <a
            href="https://github.com/kishorkarthik/kishorkarthik.github.io/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
          >
            CC BY 4.0 · Code MIT
          </a>
        </span>

        <ThemeToggle />
      </footer>
    </main>
  );
}
