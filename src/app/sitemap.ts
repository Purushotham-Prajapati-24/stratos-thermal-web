import type { MetadataRoute } from "next";
import { ALL_ROUTE_PATHS } from "@/data/aeo";
import { getCanonicalUrl, getRouteSitemapImages, MODIFIED_ISO } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_ROUTE_PATHS.map((path) => ({
    url: getCanonicalUrl(path),
    lastModified: new Date(MODIFIED_ISO),
    images: getRouteSitemapImages(path),
  }));
}
