
"use client";

import { useEffect } from "react";
import { books } from "../lib/books";

export default function WebMCP() {
  useEffect(() => {
    if (!("modelContext" in document)) {
      console.warn("WebMCP API is unavailable in this browser context.");
      return;
    }

    const register = async () => {
      try {
        await document.modelContext.registerTool({
          name: "get_bookshelf",
          description:
            "Retrieve the list of books recommended on Kishor Karthik's personal website bookshelf.",
          inputSchema: {
            type: "object",
            properties: {},
          },
          annotations: {
            readOnlyHint: true,
          },
          execute: async () => JSON.stringify(books),
        });

        console.log("WebMCP tool registered: get_bookshelf");
      } catch (error) {
        console.error("WebMCP registration failed:", error);
      }
    };

    register();
  }, []);

  return null;
}
