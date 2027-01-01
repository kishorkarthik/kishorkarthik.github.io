import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import ProjectList from "@/components/ProjectList";

export const metadata = {
  title: "Projects | Kishor Karthik",
  description: "Projects I've built and things I'm working on.",
};

export default function ProjectsPage() {
  return (
    <main id="top">
      <header className="page-header">
        <Link href="/" className="back-link">
          ← Home
        </Link>

        <h1>Projects</h1>
        <p className="page-description">
          Things I&apos;ve built, explored, and continue to work on.
        </p>
      </header>

      <section>
        <ProjectList />
      </section>
      <section>
        <a
        className="project-github-button"
        href="https://github.com/kishorkarthik"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
      </a>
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
