import { getAllPosts } from "@/lib/post";

const siteUrl = "https://kishorkarthik.github.io";

export const dynamic = "force-static";

export default function sitemap() {
  const pages = ["", "posts/", "bookshelf/", "playbook/"].map((path) => ({
    url: `${siteUrl}/${path}`,
  }));

  const posts = getAllPosts().map((post) => ({
    url: `${siteUrl}/posts/${post.slug}/`,
  }));

  return [...pages, ...posts];
}
