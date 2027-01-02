"use client";

import { useState } from "react";
import RepositoryList from "@/components/RepositoryList";

function getRepositorySearchText(repository) {
  return [
    repository.name,
    repository.description,
    repository.homepage,
    repository.language,
    ...(repository.topics ?? []),
    repository.archived ? "archived" : "",
    repository.fork ? "fork" : "",
    Number.isInteger(repository.stars) ? repository.stars : "",
  ]
    .filter(
      (value) => value !== null && value !== undefined && value !== "",
    )
    .join(" ")
    .toLowerCase();
}

export default function RepositorySearch({ repositories }) {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const filteredRepositories = submittedQuery
    ? repositories.filter((repository) =>
        getRepositorySearchText(repository).includes(submittedQuery),
      )
    : repositories;

  function handleSubmit(event) {
    event.preventDefault();
    setSubmittedQuery(query.trim().toLowerCase());
  }

  return (
    <>
      <form className="repository-search-form" onSubmit={handleSubmit}>
        <input
          className="repository-search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Name, description, language, or topic"
          aria-label="Search repositories"
        />
        <button
          className="search-trigger"
          type="submit"
          aria-label="Search repositories"
        >
          Search
        </button>
      </form>
      {filteredRepositories.length > 0 ? (
        <RepositoryList repositories={filteredRepositories} />
      ) : (
        <p className="repository-search-empty" role="status">
          No repositories match that search.
        </p>
      )}
    </>
  );
}
