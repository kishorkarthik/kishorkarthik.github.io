
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/post";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

function formatDate(date) {
  const value = String(date);
  const normalized = /^\d{4}-\d{2}$/.test(value)
    ? `${value}-01`
    : value;

  return new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
  }).format(new Date(`${normalized}T00:00:00`));
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <div className="migration-bar" role="status">
        This site is currently under migration. Some content may be incomplete.
      </div>

      <main id="top">
        <header className="page-header">
          <Link href="/posts/" className="back-link">
            ← All posts
          </Link>

          <h1>{post.title}</h1>

          <p className="article-meta">
            {formatDate(post.date)}
          </p>

          {post.description && (
            <p className="page-description">
              {post.description}
            </p>
          )}
        </header>

        <article
          className="article-content"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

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
