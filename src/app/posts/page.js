
import Link from "next/link";
import { getAllPosts } from "@/lib/post";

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

export default function PostsPage() {
  const posts = getAllPosts();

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

          <h1>Posts</h1>
          <p className="page-description">
            Technical and personal writing.
          </p>
        </header>

        <section>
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
