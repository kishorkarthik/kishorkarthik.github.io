
import Link from "next/link";

const books = [
  {
    title: "An Astronaut's Guide to Life on Earth",
    url: "https://www.google.co.in/books/edition/An_Astronaut_s_Guide_to_Life_on_Earth/ymqqXuGFL9sC?hl=en&gbpv=0",
  },
  {
    title: "High Output Management",
    url: "https://books.google.co.in/books/about/High_Output_Management.html?id=3j8si29hddwC",
  },
  {
    title: "The Art of Spending Money: Simple Choices for a Richer Life",
    url: "https://www.google.co.in/books/edition/The_Art_of_Spending_Money/xllYEQAAQBAJ?hl=en&gbpv=0",
  },
  {
    title: "Zero to One: Notes on Startups, or How to Build the Future",
    url: "https://books.google.co.in/books/about/Zero_to_One.html?id=Owc2nQEACAAJ&redir_esc=y",
  },
  {
    title: "The Checklist Manifesto",
    url: "https://www.google.co.in/books/edition/The_Checklist_Manifesto/7GJi0fsSmUoC?hl=en&gbpv=0",
  },
  {
    title: "The Psychology of Money: Timeless Lessons on Wealth, Greed and Happiness",
    url: "https://books.google.co.in/books/about/The_Psychology_of_Money.html?id=TnrrDwAAQBAJ&redir_esc=y",
  },
];

export default function Bookshelf() {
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

          <a href="#top">Back to top ↑</a>
        </footer>
        
      </main>
    </>
  );
}
