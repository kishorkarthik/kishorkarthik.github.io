const links = [
  { href: "/llms.txt", label: "llms.txt" },
  { href: "/bookshelf", label: "BookShelf" },
  { href: "/playbook", label: "Playbook" },
  { href: "/resume", label: "Resume" },
];

export default function SiteNavigation() {
  return (
    <section aria-label="Explore">
      <nav className="constellation">
        {links.map(({ href, label }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </section>
  );
}