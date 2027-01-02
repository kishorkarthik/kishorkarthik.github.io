import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const outputPath = path.join(root, "src", "data", "repositories.json");
const apiUrl =
  "https://api.github.com/users/kishorkarthik/repos?type=owner&sort=pushed&per_page=100";

function getNextPage(linkHeader) {
  const nextLink = linkHeader?.match(/<([^>]+)>;\s*rel="next"/);
  return nextLink?.[1] ?? null;
}

function normalizeHomepage(homepage) {
  if (typeof homepage !== "string" || !homepage.trim()) return null;

  const value = homepage.trim();
  const candidate = /^[a-z][a-z\d+.-]*:/i.test(value)
    ? value
    : `https://${value}`;

  try {
    const url = new URL(candidate);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function normalizeRepository(repository) {
  return {
    name: typeof repository.name === "string" ? repository.name : null,
    description:
      typeof repository.description === "string"
        ? repository.description
        : null,
    url: typeof repository.html_url === "string" ? repository.html_url : null,
    homepage: normalizeHomepage(repository.homepage),
    language:
      typeof repository.language === "string" ? repository.language : null,
    stars: Number.isInteger(repository.stargazers_count)
      ? repository.stargazers_count
      : null,
    pushedAt:
      typeof repository.pushed_at === "string" ? repository.pushed_at : null,
    updatedAt:
      typeof repository.updated_at === "string" ? repository.updated_at : null,
    topics: Array.isArray(repository.topics)
      ? repository.topics.filter((topic) => typeof topic === "string")
      : [],
    archived: repository.archived === true,
    fork: repository.fork === true,
  };
}

async function fetchRepositories() {
  const repositories = [];
  let pageUrl = apiUrl;

  while (pageUrl) {
    const response = await fetch(pageUrl, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "kishorkarthik.github.io repository sync",
      },
    });

    if (!response.ok) {
      throw new Error(
        `GitHub API request failed with ${response.status} ${response.statusText}`,
      );
    }

    const page = await response.json();
    if (!Array.isArray(page)) {
      throw new Error("GitHub API returned an unexpected repository response.");
    }

    repositories.push(...page.map(normalizeRepository));
    pageUrl = getNextPage(response.headers.get("link"));
  }

  return repositories;
}

async function main() {
  const repositories = await fetchRepositories();
  const output = `${JSON.stringify(repositories, null, 2)}\n`;

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });

  if (
    fs.existsSync(outputPath) &&
    fs.readFileSync(outputPath, "utf8") === output
  ) {
    console.log(
      `Repository catalogue is unchanged (${repositories.length} repositories).`,
    );
    return;
  }

  fs.writeFileSync(outputPath, output);
  console.log(`Updated repository catalogue with ${repositories.length} repositories.`);
}

main().catch((error) => {
  console.error(`Repository synchronisation failed: ${error.message}`);
  process.exitCode = 1;
});
