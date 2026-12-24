const links = [
  { href: "/bookshelf/", label: "bookshelf" },
  { href: "/playbook/", label: "playbook" },
  { href: "https://github.com/kishorkarthik/notes", label: "notes" },
  { href: "https://kishorkarthik.github.io/web/", label: "web" },
];

export default function SiteNavigation() {
  return (
    <section className="site-navigation" aria-label="Explore">
      <nav>
        {links.map(({ href, label }) => (
          <a key={href} href={href}>
            /{label}
          </a>
        ))}
      </nav>
    </section>
  );
}