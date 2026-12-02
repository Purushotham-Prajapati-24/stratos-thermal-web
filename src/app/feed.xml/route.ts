import { ALL_ROUTE_PATHS, ROUTE_AEO_SPECS } from "@/data/aeo";
import { AUTHOR_NAME, MODIFIED_ISO, SITE_NAME, SITE_URL, getCanonicalUrl } from "@/lib/seo";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const pubDate = new Date(`${MODIFIED_ISO}T10:00:00Z`).toUTCString();
  const feedUrl = `${SITE_URL}/feed.xml`;

  const itemsXml = ALL_ROUTE_PATHS.map((path) => {
    const spec = ROUTE_AEO_SPECS[path];
    const url = getCanonicalUrl(path);
    return [
      "    <item>",
      `      <title>${escapeXml(`${spec.title} | ${SITE_NAME}`)}</title>`,
      `      <link>${escapeXml(url)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
      `      <description>${escapeXml(spec.tldrAnswer)}</description>`,
      `      <author>contact@stratosthermal.example (${escapeXml(AUTHOR_NAME)})</author>`,
      `      <category>${escapeXml(spec.pageName)}</category>`,
      `      <pubDate>${pubDate}</pubDate>`,
      "    </item>",
    ].join("\n");
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)} - Engineering Specifications &amp; Validation</title>
    <link>${escapeXml(SITE_URL)}</link>
    <description>${escapeXml(ROUTE_AEO_SPECS["/"].description)}</description>
    <language>en-in</language>
    <lastBuildDate>${pubDate}</lastBuildDate>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
