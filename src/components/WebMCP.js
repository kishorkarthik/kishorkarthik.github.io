
"use client";

import { useEffect } from "react";
import { books } from "../lib/books";

export default function WebMCP() {
  useEffect(() => {
    if (!("modelContext" in document)) {
      console.warn("WebMCP API is unavailable in this browser context.");
      return;
    }

    const unregister = [];
    let cancelled = false;

    const register = async () => {
      try {
        const modelContext = document.modelContext;

        const tools = [
          {
            name: "get_bookshelf",
            description:
              "Retrieve the list of books recommended on Kishor Karthik's personal website bookshelf.",
            inputSchema: {
              type: "object",
              properties: {},
            },
            annotations: { readOnlyHint: true },
            execute: async () => JSON.stringify(books),
          },
          {
            name: "search_posts",
            description:
              "Search Kishor Karthik's posts by title, description, tags, or content.",
            inputSchema: {
              type: "object",
              properties: {
                query: {
                  type: "string",
                  description: "Keywords or topic to search for.",
                },
              },
              required: ["query"],
            },
            annotations: { readOnlyHint: true },
            execute: async ({ query }) => {
              const response = await fetch("/webmcp/posts.json");

              if (!response.ok) {
                throw new Error("Unable to load posts.");
              }

              const posts = await response.json();
              const term = query.trim().toLowerCase();

              if (!term) return JSON.stringify([]);

              const results = posts
                .filter((post) => {
                  const searchable = [
                    post.title,
                    post.description,
                    ...(post.tags || []),
                    post.content,
                  ]
                    .join(" ")
                    .toLowerCase();

                  return searchable.includes(term);
                })
                .slice(0, 10)
                .map(({ title, slug, date, description, tags, url }) => ({
                  title,
                  slug,
                  date,
                  description,
                  tags,
                  url,
                }));

              return JSON.stringify(results);
            },
          },
          {
            name: "get_post",
            description:
              "Retrieve a complete post from Kishor Karthik's website using its slug.",
            inputSchema: {
              type: "object",
              properties: {
                slug: {
                  type: "string",
                  description: "The post slug.",
                },
              },
              required: ["slug"],
            },
            annotations: { readOnlyHint: true },
            execute: async ({ slug }) => {
              const response = await fetch("/webmcp/posts.json");

              if (!response.ok) {
                throw new Error("Unable to load posts.");
              }

              const posts = await response.json();
              const post = posts.find((item) => item.slug === slug);

              return post
                ? JSON.stringify(post)
                : JSON.stringify({ error: "Post not found." });
            },
          },
        ];

        for (const tool of tools) {
          if (cancelled) break;

          const cleanup = await modelContext.registerTool(tool);
          unregister.push(cleanup);
        }

        if (!cancelled) {
          console.log("WebMCP tools registered successfully.");
        }
      } catch (error) {
        console.error("WebMCP registration failed:", error);
      }
    };

    register();

    return () => {
      cancelled = true;
      unregister.forEach((cleanup) => cleanup?.());
    };
  }, []);

  return null;
}
