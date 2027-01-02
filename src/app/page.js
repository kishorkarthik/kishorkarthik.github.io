
import Link from "next/link";
import { getAllPosts } from "@/lib/post";
import { projects } from "@/lib/projects";
import { repositories } from "@/lib/repositories";
import ThemeToggle from "@/components/ThemeToggle";
import SiteNavigation from "@/components/SiteNavigation";
import SocialLinks from "@/components/SocialLinks";
import SearchPalette from "@/components/SearchPalette";


function formatDate(date) {
  const value = String(date);
  const normalized = /^\d{4}-\d{2}$/.test(value)
    ? `${value}-01`
    : value;

  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  }).format(new Date(`${normalized}T00:00:00`));
}

export default function Home() {
  const allPosts = getAllPosts();
  const posts = allPosts.slice(0, 3);
  const searchItems = [
    ...allPosts.map((post) => ({
      title: post.title,
      description: post.description,
      href: `/posts/${post.slug}/`,
      type: "Post",
      keywords: Array.isArray(post.tags) ? post.tags.join(" ") : post.tags ?? "",
    })),
    ...projects.map((project) => ({
      title: project.name,
      description: project.description,
      href: project.href,
      type: "Project",
      keywords: project.stack,
    })),
    ...repositories.map((repository) => ({
      title: repository.name ?? "Unnamed repository",
      description: repository.description ?? "",
      href: repository.url ?? "/repositories",
      type: "Repository",
      keywords: [
        repository.homepage,
        repository.language,
        ...(repository.topics ?? []),
        repository.archived ? "archived" : "",
        repository.fork ? "fork" : "",
        repository.stars,
      ]
        .filter(
          (value) => value !== null && value !== undefined && value !== "",
        )
        .join(" "),
    })),
  ];

  return (
    <>
      {/*
      <div className="migration-bar" role="status">
        This site is currently under migration. Some content may be incomplete.
      </div>
      */}
      <main id="about">
        <header className="page-header home-page-header">
        <h1 className="page-title">Kishor Karthik</h1>
        <SearchPalette items={searchItems} />
        </header>
        <section>
          <div className="about">
            <p>
              I'm a student in the BS in Data Science and Applications
              program at IIT Madras. Outside coursework, I like building small things that catch my interest, and I try to share them as open source. You can find some of that work in my{" "}
              <a
                href="https://github.com/kishorkarthik/"
                target="_blank"
                rel="noopener noreferrer"
                className="about-link"
              >
                README.md
              </a>
              . I've also been experimenting with agentic workflows, and I keep the bits I
              find reusable in{" "}
              <a
                href="https://github.com/kishorkarthik/agent-scripts"
                target="_blank"
                rel="noopener noreferrer"
                className="about-link"
              >
                agent-scripts
              </a>
              . I also write often, mostly to make sense of what I'm learning and making.
              If you're looking for something to read, there's a small{" "}
              <Link href="/bookshelf" className="about-link">
                bookshelf
              </Link>{" "}
              of books I've appreciated. I was born in Kerala, raised in Tamil Nadu, and grew up with two native languages. I still miss Kerala's rainy days and quiet evenings, and watching aeroplanes fly
              overhead as they approach for landing or climb after takeoff.
            </p>
          </div>

          <hr className="section-divider" />

          <SocialLinks />
        </section>

        <section>
          <h2>Journey</h2>
          <div className="journey-item">
            <span className="post-date">2025 - Present</span>
            <div>
              <div className="post-title">
                BS in Data Science and Applications
              </div>
              <p className="post-subtitle">
                {" "}
                <a
                  href="https://www.iitm.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Indian Institute of Technology, Madras
                </a>
              </p>
              <p className="post-description">
                Studying mathematics, statistics, and computing while developing
                a foundation in computer science through coursework and
                independent projects.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2>Posts</h2>
          <div className="post-list">
            {posts.map((post) => (
              <article className="post" key={post.slug}>
                <time className="post-date" dateTime={post.date}>
                  {formatDate(post.date)}
                </time>
                <div>
                  <Link
                    href={`/posts/${post.slug}/`}
                    className="post-title"
                  >
                    {post.title}
                  </Link>
                  {post.description && (
                    <p className="post-description">
                      {post.description}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
          <Link className="section-link" href="/posts/">
            All posts →
          </Link>
        </section>

        <section>
          <h2>Projects</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <Link
                className="project-card"
                href={project.href}
                key={project.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="project-card-header">
                  <h3>{project.name}</h3>
                  <span className="project-card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <p>{project.description}</p>
                <span className="project-card-stack">{project.stack}</span>
              </Link>
            ))}
          </div>
          <Link className="section-link" href="/repositories">
            All repositories ↗
          </Link>
        </section>

        <SiteNavigation />

        <footer>
          <span>
            {" "}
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
    </>
  );
}
