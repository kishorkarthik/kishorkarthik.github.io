"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/llms.txt", label: "llms.txt" },
  { href: "/bookshelf", label: "BookShelf" },
  { href: "/playbook", label: "Playbook" },
  { href: "/resume", label: "Resume", desktopOnly: true },
];

export default function SiteNavigation() {
  const navRef = useRef(null);
  const resumeRef = useRef(null);
  const [hideResume, setHideResume] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    const resume = resumeRef.current;
    const firstLink = nav?.querySelector("a:not(.resume-nav-link-hidden)");

    if (!nav || !resume || !firstLink) return;

    let animationFrame;

    function updateResumeVisibility() {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const wasHidden = resume.classList.contains(
          "resume-nav-link-hidden",
        );
        const previousDisplay = resume.style.display;
        const previousVisibility = resume.style.visibility;

        if (wasHidden) {
          resume.style.display = "inline-flex";
          resume.style.visibility = "hidden";
        }

        const shouldHide =
          resume.getBoundingClientRect().top >
          firstLink.getBoundingClientRect().top + 1;

        resume.style.display = previousDisplay;
        resume.style.visibility = previousVisibility;
        setHideResume(shouldHide);
      });
    }

    const observer = new ResizeObserver(updateResumeVisibility);
    observer.observe(nav);
    updateResumeVisibility();

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, []);

  return (
    <section className="site-navigation-section" aria-label="Explore">
      <nav className="constellation" ref={navRef}>
        {links.map(({ href, label, desktopOnly }) => (
          <a
            key={href}
            href={href}
            ref={desktopOnly ? resumeRef : undefined}
            className={
              desktopOnly && hideResume ? "resume-nav-link-hidden" : undefined
            }
          >
            {label}
          </a>
        ))}
      </nav>
    </section>
  );
}