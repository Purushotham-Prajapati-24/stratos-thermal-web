import type { MetadataRoute } from "next";
import { ALL_ROUTE_PATHS } from "@/data/aeo";
import { getCanonicalUrl, getOgImageUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_ROUTE_PATHS.map((path) => ({
    url: getCanonicalUrl(path),
    images: [getOgImageUrl(path)],
  }));
}
