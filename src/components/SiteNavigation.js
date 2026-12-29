const links = [
  { href: "/bookshelf", label: "Bookshelf" },
  { href: "/playbook", label: "Playbook" },
  { href: "https://kishorkarthik.github.io/web/", label: "Web" },
  { href: "https://kishorkarthik.github.io/web/helios", label: "Helios" },
  { href: "https://github.com/kishorkarthik/notes", label: "Notes" },
];

export default function SiteNavigation() {
  return (
    <section className="site-navigation" aria-label="Explore">
      <nav>
        {links.map(({ href, label }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </section>
  );
}