"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function SearchPalette({ items }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const resultRefs = useRef([]);

  const normalizedQuery = query.trim().toLowerCase();
  const results = normalizedQuery
    ? items
        .filter((item) =>
          `${item.title} ${item.description} ${item.keywords} ${item.type}`
            .toLowerCase()
            .includes(normalizedQuery)
        )
        .slice(0, 8)
    : [];

  useEffect(() => {
    const dialog = dialogRef.current;

    if (isOpen && dialog && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!isOpen && dialog?.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    function handleShortcut(event) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setIsOpen((open) => !open);
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  function closeSearch() {
    setIsOpen(false);
    setQuery("");
  }

  function handleInputKeyDown(event) {
    if (event.key === "ArrowDown" && results.length > 0) {
      event.preventDefault();
      resultRefs.current[0]?.focus();
    } else if (event.key === "Enter" && results.length > 0) {
      event.preventDefault();
      resultRefs.current[0]?.click();
    }
  }

  function handleResultKeyDown(event, index) {
    if (event.key === "ArrowDown" && index < results.length - 1) {
      event.preventDefault();
      resultRefs.current[index + 1]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (index === 0) {
        inputRef.current?.focus();
      } else {
        resultRefs.current[index - 1]?.focus();
      }
    }
  }

  return (
    <>
      <button
        type="button"
        className="search-trigger"
        aria-label="Search site content"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="site-search-dialog"
        aria-keyshortcuts="Control+K Meta+K"
        onClick={() => setIsOpen(true)}
      >
        {/* <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.5 4.5" />
        </svg> */}
        <span>Search</span>
        <kbd>⌘ K</kbd>
      </button>

      <dialog
        id="site-search-dialog"
        ref={dialogRef}
        className="search-dialog"
        aria-label="Search posts, projects, and repositories"
        onClose={closeSearch}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
      >
        <div className="search-panel">
          <div className="search-input-row">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <input
              ref={inputRef}
              className="search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Search posts, projects, and repositories..."
              aria-label="Search posts, projects, and repositories"
              autoComplete="off"
            />
            <button
              type="button"
              className="search-close"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close search"
            >
              <kbd>Esc</kbd>
            </button>
          </div>

          {results.length > 0 ? (
            <ul className="search-results">
              {results.map((item, index) => (
                <li key={`${item.type}:${item.href}`}>
                  <Link
                    ref={(element) => {
                      resultRefs.current[index] = element;
                    }}
                    href={item.href}
                    className="search-result-link"
                    onKeyDown={(event) => handleResultKeyDown(event, index)}
                  >
                    <span className="search-result-content">
                      <span className="search-result-title">{item.title}</span>
                      {item.description && (
                        <span className="search-result-description">
                          {item.description}
                        </span>
                      )}
                    </span>
                    <span className="search-result-type">{item.type}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="search-empty">
              {normalizedQuery
                ? "No posts, projects, or repositories found."
                : "Start typing to search posts, projects, and repositories."}
            </p>
          )}

          <div className="search-footer">
            <span>↑↓ to navigate</span>
            <span>Enter to open</span>
            <span>Esc to close</span>
          </div>
        </div>
      </dialog>
    </>
  );
}
