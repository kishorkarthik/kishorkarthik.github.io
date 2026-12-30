
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

const root = path.dirname(
  path.dirname(path.dirname(fileURLToPath(import.meta.url)))
);
const postsDirectory = path.join(root, "content", "posts");
const outputDirectory = path.join(root, "public", "webmcp");

function findMarkdownFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) return findMarkdownFiles(fullPath);

    return entry.isFile() &&
      entry.name.endsWith(".md") &&
      entry.name.toLowerCase() !== "readme.md"
      ? [fullPath]
      : [];
  });
}

const posts = findMarkdownFiles(postsDirectory).map((filePath) => {
  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);

  if (!data.title || !data.slug || !data.date) {
    throw new Error(`Missing required frontmatter: ${filePath}`);
  }

  return {
    title: data.title,
    slug: data.slug,
    date: data.date,
    description: data.description ?? "",
    tags: data.tags ?? [],
    content,
    url: `/posts/${data.slug}/`,
    listed: data.listed !== false,
  };
})
  .filter((post) => post.listed)
  .map(({ listed, ...post }) => post)
  .sort((a, b) => new Date(b.date) - new Date(a.date));

fs.mkdirSync(outputDirectory, { recursive: true });

fs.writeFileSync(
  path.join(outputDirectory, "posts.json"),
  JSON.stringify(posts, null, 2)
);

console.log(`Generated WebMCP data for ${posts.length} posts.`);
