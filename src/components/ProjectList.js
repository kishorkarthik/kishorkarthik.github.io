"use client";

import { useState } from "react";
import { projects } from "@/lib/projects";

export default function ProjectList() {
  const [selectedTags, setSelectedTags] = useState([]);
  const tags = [
    ...new Set(projects.flatMap((project) => project.stack.split(" · "))),
  ];
  const visibleProjects =
    selectedTags.length === 0
      ? projects
      : projects.filter((project) =>
          selectedTags.some((tag) => project.stack.split(" · ").includes(tag)),
        );

  function toggleTag(tag) {
    setSelectedTags((currentTags) =>
      currentTags.includes(tag)
        ? currentTags.filter((currentTag) => currentTag !== tag)
        : [...currentTags, tag],
    );
  }

  return (
    <>
      <details className="project-filter-dropdown">
        <summary className="project-filter-trigger">
          Filter by tag
          {selectedTags.length > 0 && (
            <span className="project-filter-count">
              {selectedTags.length} selected
            </span>
          )}
        </summary>
        <div className="project-filter-menu">
          <div
            className="project-filters"
            role="group"
            aria-label="Filter projects by tag"
          >
            <button
              className="project-filter"
              type="button"
              aria-pressed={selectedTags.length === 0}
              onClick={() => setSelectedTags([])}
            >
              All
            </button>
            {tags.map((tag) => (
              <label
                className={`project-filter${selectedTags.includes(tag) ? " is-selected" : ""}`}
                key={tag}
              >
                <input
                  className="project-filter-input"
                  type="checkbox"
                  checked={selectedTags.includes(tag)}
                  onChange={() => toggleTag(tag)}
                />
                <span>{tag}</span>
              </label>
            ))}
          </div>
        </div>
      </details>
      <div className="project-list" aria-live="polite">
        {visibleProjects.map((project) => (
          <a
            className="project-row"
            href={project.href}
            key={project.name}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h3 className="project-row-title">
              {project.name}
              <span className="project-row-arrow" aria-hidden="true">
                ↗
              </span>
            </h3>
            <div className="project-row-details">
              <p>{project.description}</p>
              <span className="project-row-stack">{project.stack}</span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
