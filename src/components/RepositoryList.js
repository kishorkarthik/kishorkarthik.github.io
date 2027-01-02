function formatRepositoryDate(repository) {
  const date = repository.pushedAt || repository.updatedAt;

  if (!date) return null;

  const timestamp = new Date(date);
  if (Number.isNaN(timestamp.getTime())) return null;

  const label = repository.pushedAt ? "Pushed" : "Updated";
  const formattedDate = new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(timestamp);

  return {
    date,
    label: `${label} ${formattedDate}`,
  };
}

function getHomepageLabel(homepage) {
  if (!homepage) return null;

  const website = new URL(homepage);
  return `${website.host}${website.pathname === "/" ? "" : website.pathname}`;
}

export default function RepositoryList({ repositories }) {
  return (
    <div className="repository-list">
      {repositories.map((repository, index) => {
        const repositoryName = repository.name || "Unnamed repository";
        const repositoryDate = formatRepositoryDate(repository);
        const websiteLabel = getHomepageLabel(repository.homepage);

        return (
          <article
            className="repository-row"
            key={repository.url || repository.name || `repository-${index}`}
          >
            <h2 className="repository-row-title">
              {repository.url ? (
                <a
                  href={repository.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {repositoryName}
                  <span className="repository-row-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : (
                repositoryName
              )}
            </h2>
            <div className="repository-row-details">
              <p>
                {repository.description || "No description provided."}
              </p>
              {repository.homepage && websiteLabel && (
                <a
                  className="repository-website"
                  href={repository.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m10 13.5 4-4" />
                    <path d="M7.5 14.5 5.8 16.2a3.2 3.2 0 0 1-4.5-4.5l4.4-4.4a3.2 3.2 0 0 1 4.5 0" />
                    <path d="m16.5 9.5 1.7-1.7a3.2 3.2 0 0 1 4.5 4.5l-4.4 4.4a3.2 3.2 0 0 1-4.5 0" />
                  </svg>
                  <span>{websiteLabel}</span>
                </a>
              )}
              <div
                className="repository-row-meta"
                role="group"
                aria-label={`${repositoryName} details`}
              >
                {repository.language && <span>{repository.language}</span>}
                {Number.isInteger(repository.stars) && (
                  <span>{repository.stars} stars</span>
                )}
                {repositoryDate && (
                  <time dateTime={repositoryDate.date}>
                    {repositoryDate.label}
                  </time>
                )}
                {repository.topics.length > 0 && (
                  <span>Topics: {repository.topics.join(", ")}</span>
                )}
                {repository.archived && <span>Archived</span>}
                {repository.fork && <span>Fork</span>}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
