
import Link from "next/link";
import { getAllPosts } from "@/lib/post";

const projects = [
  {
    name: "nex",
    description: "Fast, local-first ranked search and link indexing built on Python stdlib + SQLite FTS5.",
    stack: "Python · SQLite · CLI",
    href: "https://github.com/kishorkarthik/nex"
  },
  {
    name: "TimeWatcher",
    description: "Keep your hands on the keyboard—log your active work hours via the CLI.",
    stack: "Python · CLI",
    href: "https://github.com/kishorkarthik/timewatcher"
  },
  {
    name: "MudRox",
    description: "A long-term passion project to build the most satisfying buggy to drive.",
    stack: "Unity · C#",
    href: "https://mudrox.vercel.app/"
  },
  {
    name: "IITM Open Notes",
    description: "Open-source study notes for the IIT Madras BS in Data Science and Applications.",
    stack: "Education · Documentation",
    href: "https://iitm-ds-open-notes.vercel.app/"
  },
];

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
    
      <main id="top">
        <header>

          <h1>
            Hi, I'm Kishor Karthik. I'm doing my BS in Data Science and Applications
            at IIT Madras. Outside my coursework, I build what excites me and release
            it all as open source. See{" "}
            <a
              href="https://github.com/kishorkarthik/"
              target="_blank"
              rel="noopener noreferrer"
              className="about-link"
            >
              README.md
            </a>{" "}
            for more about my open-source work. I experiment with agentic workflows
            and keep the reusable bits in{" "}
            <a
              href="https://github.com/kishorkarthik/agent-scripts"
              target="_blank"
              rel="noopener noreferrer"
              className="about-link"
            >
              agent-scripts
            </a>
            . I write regularly about what I'm learning and building and keep a list
            of{" "}
            <Link href="/bookshelf" className="about-link">
              books
            </Link>{" "}
            that I think are worth reading.
            <br />
            <br />
            Born in Keralam, raised in Tamil Nadu. Grew up with two native languages.
            I do miss Keralam's rainy days, peaceful evenings, and watching aeroplanes
            fly overhead as they approach for landing or climb after takeoff.
          </h1>

          <div className="social-links">
            <a href="https://github.com/kishorkarthik" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href="https://in.linkedin.com/in/kishor-karthik-ramalingam" target="_blank" rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="https://instagram.com/kish_orkarthik" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://x.com/kish_orkarthik" target="_blank" rel="noreferrer">
              X
            </a>
            <a href="mailto:kishorkarthikr@gmail.com">Email</a>
          </div>
        </header>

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
