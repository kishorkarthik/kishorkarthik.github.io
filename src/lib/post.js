
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "content", "posts");

function findMarkdownFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      return findMarkdownFiles(fullPath);
    }

    return entry.isFile() &&
      entry.name.endsWith(".md") &&
      entry.name.toLowerCase() !== "readme.md"
      ? [fullPath]
      : [];
  });
}

export function getAllPosts() {
  const files = findMarkdownFiles(postsDirectory);

  const posts = files.map((filePath) => {
    const source = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(source);

    if (!data.title || !data.slug || !data.date) {
      throw new Error(
        `Missing required frontmatter (title, slug, date): ${filePath}`
      );
    }

    return {
      title: data.title,
      slug: data.slug,
      date: data.date,
      description: data.description ?? "",
      tags: data.tags ?? [],
      content,
    };
  });

  return posts.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
}

export async function getPostBySlug(slug) {
  const post = getAllPosts().find((item) => item.slug === slug);

  if (!post) {
    return null;
  }

  const processedContent = await remark()
    .use(html)
    .process(post.content);

  return {
    ...post,
    contentHtml: processedContent.toString(),
  };
}
