import type { MetadataRoute } from "next";
import { MODIFIED_ISO, SITE_URL } from "@/lib/seo";

const ROUTE_ENTRIES: readonly {
  readonly path: string;
  readonly priority: number;
  readonly changeFrequency: "weekly" | "monthly";
}[] = [
  { path: "", priority: 1.0, changeFrequency: "weekly" },
  { path: "/technology", priority: 0.9, changeFrequency: "monthly" },
  { path: "/cutaway", priority: 0.9, changeFrequency: "monthly" },
  { path: "/defense", priority: 0.9, changeFrequency: "monthly" },
  { path: "/validation", priority: 0.9, changeFrequency: "monthly" },
  { path: "/balloon-scope", priority: 0.85, changeFrequency: "monthly" },
  { path: "/compare", priority: 0.85, changeFrequency: "monthly" },
  { path: "/glossary", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.75, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTE_ENTRIES.map((entry) => {
    const pageUrl = `${SITE_URL}${entry.path}`;
    const ogImageUrl =
      entry.path === ""
        ? `${SITE_URL}/opengraph-image`
        : `${pageUrl}/opengraph-image`;

    return {
      url: pageUrl,
      lastModified: new Date(MODIFIED_ISO),
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      images: [ogImageUrl],
    };
  });
}
