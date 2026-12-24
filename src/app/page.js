
import Link from "next/link";
import { getAllPosts } from "@/lib/post";
import { projects } from "@/lib/projects";
import ThemeToggle from "@/components/ThemeToggle";
import SiteNavigation from "@/components/SiteNavigation";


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
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      {/*
      <div className="migration-bar" role="status">
        This site is currently under migration. Some content may be incomplete.
      </div>
      */}
      <main id="about">
        <header className="page-header">
        <h1 className="page-title">Kishor Karthik</h1>
      </header>
        <section>
          <div className="about">
            <p>
              Hi, I'm Kishor Karthik, a student in the BS in Data Science and Applications
              program at IIT Madras. Outside coursework, I like to tinker with things that
              catch my interest, and I open source them in case they're useful to someone
              else. You can find more about that work in my{" "}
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
              of books I've appreciated.
            </p>
            <p>
              Born in Kerala, raised in Tamil Nadu. So I grew up with two native languages. I do
              miss Kerala's rainy days, peaceful evenings, and watching aeroplanes fly
              overhead as they approach for landing or climb after takeoff.
            </p>
          </div>

          <div className="social-links">
            <a href="https://github.com/kishorkarthik" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href="https://in.linkedin.com/in/kishor-karthik-ramalingam" target="_blank" rel="noopener noreferrer"
            >
              LinkedIn
            </a>
             <a href="https://x.com/kish_orkarthik" target="_blank" rel="noreferrer">
              X
            </a>
             <a href="https://discord.com/users/1584559792612188" target="_blank" rel="noreferrer">
              Discord
            </a>
            <a href="https://instagram.com/kish_orkarthik" target="_blank" rel="noreferrer">
              Instagram
            </a>
           
            <a href="mailto:kishorkarthikr@gmail.com">kishorkarthikr@gmail.com</a>
          </div>
        </section>

        <section>
          <h2>Journey</h2>
          <div className="journey-item">
            <span className="post-date">2025 — Present</span>
            <div>
              <div className="post-title">
                BS in Data Science and Applications
              </div>
              <p className="post-description">
                {" "}
                <a
                  href="https://www.iitm.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Indian Institute of Technology Madras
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
              >
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <span>{project.stack}</span>
              </Link>
            ))}
          </div>
          <Link className="section-link" href="/projects/">
            All projects →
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
