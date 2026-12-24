
import Link from "next/link";
import { books } from "../../lib/books";
import ThemeToggle from "@/components/ThemeToggle";

export default function Bookshelf() {
  return (
    <>

      <main id="top">
        <header className="page-header">
          <Link href="/" className="back-link">
            ← Home
          </Link>

          <h1>Bookshelf</h1>

          <p className="page-description">
            If you like books, you may like this.
          </p>
        </header>

        <section className="article-content">
          <ul>
            {books.map((book) => (
              <li key={book.title}>
                <a
                  href={book.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {book.title}
                </a>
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

          <ThemeToggle />
        </footer>

      </main>
    </>
  );
}
