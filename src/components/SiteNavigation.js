const links = [
  { href: "/llms.txt", label: "llms.txt" },
  { href: "/bookshelf", label: "BookShelf" },
  { href: "/playbook", label: "Playbook" },
  { href: "/resume", label: "Resume" },
];

export default function SiteNavigation() {
  return (
    <section className="site-navigation-section" aria-label="Explore">
      <nav className="constellation site-navigation-links">
        {links.map(({ href, label }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </section>
  );
}