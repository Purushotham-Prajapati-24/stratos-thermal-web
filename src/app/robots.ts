import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const UNPUBLISHED_DISALLOW = [
  "/api/",
  "/private/",
  "/draft/",
  "/internal/",
  "/admin/",
  "/images/README.txt",
];

const AI_SEARCH_AND_CRAWL_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: UNPUBLISHED_DISALLOW,
      },
      {
        userAgent: AI_SEARCH_AND_CRAWL_AGENTS,
        allow: "/",
        disallow: UNPUBLISHED_DISALLOW,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
