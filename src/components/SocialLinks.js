import EmailLink from "@/components/EmailLink";

export default function SocialLinks() {
  return (
    <nav className="social-links" aria-label="Social links">
      <a href="https://github.com/kishorkarthik" target="_blank" rel="noreferrer">
        GitHub
      </a>
      <a
        href="https://in.linkedin.com/in/kishor-karthik-ramalingam"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>
      <a
        href="https://instagram.com/kish_orkarthik"
        target="_blank"
        rel="noreferrer"
      >
        Instagram
      </a>
      <a
        href="https://discord.com/users/1584559792612188"
        target="_blank"
        rel="noreferrer"
      >
        Discord
      </a>
      <a href="https://x.com/kish_orkarthik" target="_blank" rel="noreferrer">
        X
      </a>
      <EmailLink email="kishorkarthikr@gmail.com" />
    </nav>
  );
}
