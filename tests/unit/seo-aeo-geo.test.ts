import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ALL_ROUTE_PATHS, ROUTE_AEO_SPECS, type RoutePath } from "@/data/aeo";
import {
  BALLOON_FAQS,
  COMPARE_FAQS,
  CONTACT_FAQS,
  CUTAWAY_FAQS,
  DEFENSE_FAQS,
  GLOSSARY_FAQS,
  HOME_FAQS,
  TECHNOLOGY_FAQS,
  VALIDATION_FAQS,
  type FaqEntry,
} from "@/data/faq";
import {
  AUTHOR_ALT_NAME,
  AUTHOR_NAME,
  buildOrganizationJsonLd,
  buildPageJsonLd,
  buildRouteMetadata,
  getCanonicalUrl,
  getOgImageUrl,
  INDEXNOW_KEY,
  SITE_URL,
} from "@/lib/seo";

const FAQ_MAP: Record<RoutePath, readonly FaqEntry[]> = {
  "/": HOME_FAQS,
  "/technology": TECHNOLOGY_FAQS,
  "/cutaway": CUTAWAY_FAQS,
  "/defense": DEFENSE_FAQS,
  "/balloon-scope": BALLOON_FAQS,
  "/validation": VALIDATION_FAQS,
  "/compare": COMPARE_FAQS,
  "/glossary": GLOSSARY_FAQS,
  "/contact": CONTACT_FAQS,
};

describe("SEO, GEO & AEO Governance Verification", () => {
  it("anchors SITE_URL to the production domain with no trailing slash", () => {
    assert.equal(SITE_URL.endsWith("/"), false);
    assert.equal(SITE_URL, "https://stratos.thermal.purush.dev");
  });

  it("enforces title (45-62 chars), description (130-160 chars), and answer-first bounds across all 9 routes", () => {
    assert.equal(ALL_ROUTE_PATHS.length, 9);

    for (const route of ALL_ROUTE_PATHS) {
      const spec = ROUTE_AEO_SPECS[route];
      const meta = buildRouteMetadata(route);
      const renderedTitle =
        typeof meta.title === "string"
          ? `${meta.title} | Stratos Thermal`
          : (meta.title as { absolute: string }).absolute;

      assert.ok(
        renderedTitle.length >= 45 && renderedTitle.length <= 62,
        `Unexpected title length (${renderedTitle.length}) on ${route}: ${renderedTitle}`,
      );
      assert.ok(
        spec.description.length >= 130 && spec.description.length <= 160,
        `Unexpected description length (${spec.description.length}) on ${route}`,
      );
      assert.ok(spec.headline.length <= 110, `Headline > 110 chars on ${route}`);
      assert.ok(spec.keywords.length >= 5, `Keywords missing on ${route}`);
      assert.ok(
        spec.tldrAnswer.split(/\s+/).length <= 70,
        `TL;DR answer too verbose on ${route}`,
      );
      assert.equal(spec.tldrTakeaways.length, 3);
      assert.ok(spec.relatedRoutes.length >= 3, `Related routes missing on ${route}`);
      assert.ok(FAQ_MAP[route].length >= 3, `Expected >= 3 FAQs on ${route}`);

      assert.equal(
        (meta.alternates as { canonical: string }).canonical,
        getCanonicalUrl(route),
      );
      const ogImages = meta.openGraph?.images as Array<{ url: string }>;
      assert.equal(ogImages[0]?.url, getOgImageUrl(route));
    }
  });

  it("emits valid Organization, WebSite, Person, and ResearchProject root JSON-LD", () => {
    const rootGraph = buildOrganizationJsonLd();
    assert.equal(rootGraph["@context"], "https://schema.org");

    const nodes = rootGraph["@graph"] as Array<Record<string, unknown>>;
    const types = new Set(nodes.map((node) => node["@type"]));
    assert.ok(types.has("Organization"));
    assert.ok(types.has("WebSite"));
    assert.ok(types.has("Person"));
    assert.ok(types.has("ResearchProject"));

    const person = nodes.find((node) => node["@type"] === "Person");
    assert.equal(person?.name, AUTHOR_NAME);
    assert.equal(person?.alternateName, AUTHOR_ALT_NAME);
  });

  it("emits route-accurate JSON-LD graphs including ItemList, DefinedTermSet, and Dataset without invalid Product errors", () => {
    for (const route of ALL_ROUTE_PATHS) {
      const spec = ROUTE_AEO_SPECS[route];
      const pageGraph = buildPageJsonLd({
        path: spec.path,
        pageName: spec.pageName,
        headline: spec.headline,
        description: spec.description,
        pageKind: spec.pageKind,
        keywords: spec.keywords,
        faqs: FAQ_MAP[route],
        definedTerms: spec.definedTerms,
        listItems: spec.listItems,
        includeProductSchema: spec.includeHardwareModel,
        includeValidationDataset: spec.includeValidationDataset,
      });

      assert.equal(pageGraph["@context"], "https://schema.org");
      const nodes = pageGraph["@graph"] as Array<Record<string, unknown>>;
      const types = new Set(nodes.map((node) => node["@type"]));

      const breadcrumb = nodes.find((node) => node["@type"] === "BreadcrumbList");
      if (route === "/") {
        assert.equal(breadcrumb, undefined);
        assert.equal(nodes.find((node) => node["@type"] === "WebPage")?.breadcrumb, undefined);
      } else {
        assert.equal((breadcrumb?.itemListElement as unknown[])?.length, 2);
      }
      assert.ok(types.has("DefinedTermSet"));
      assert.ok(types.has("FAQPage"));
      assert.equal(
        types.has("Product"),
        false,
        `Avoid incomplete commercial Product schema on ${route}`,
      );

      if (route === "/contact") {
        assert.ok(types.has("ContactPage"));
        assert.equal(types.has("TechArticle"), false);
      } else {
        assert.ok(types.has("WebPage"));
        assert.ok(types.has("TechArticle"));
      }

      if (route === "/validation") {
        assert.ok(types.has("Dataset"));
      }
      if (route === "/" || route === "/technology" || route === "/cutaway") {
        assert.ok(types.has("ProductModel"));
      }
      if (spec.listItems && spec.listItems.length > 0) {
        assert.ok(types.has("ItemList"), `Missing ItemList on ${route}`);
      }
    }
  });

  it("ships IndexNow verification key file, robots.ts disallow rules, and clean llms.txt / llms-full.txt", () => {
    const rootDir = process.cwd();
    const keyFile = fs
      .readFileSync(path.join(rootDir, "public", `${INDEXNOW_KEY}.txt`), "utf8")
      .trim();
    assert.equal(keyFile, INDEXNOW_KEY);

    for (const iconFile of ["favicon.ico", "icon-48.png", "icon-96.png", "icon-192.png", "apple-touch-icon.png", "icon.svg"]) {
      const stat = fs.statSync(path.join(rootDir, "public", iconFile));
      assert.ok(stat.size > 100, `Missing or empty public/${iconFile}`);
    }

    const robotsSrc = fs.readFileSync(
      path.join(rootDir, "src", "app", "robots.ts"),
      "utf8",
    );
    assert.match(robotsSrc, /\/api\//);
    assert.match(robotsSrc, /GPTBot/);
    assert.match(robotsSrc, /OAI-SearchBot/);
    assert.match(robotsSrc, /PerplexityBot/);
    assert.match(robotsSrc, /ClaudeBot/);

    for (const fileName of ["llms.txt", "llms-full.txt"]) {
      const content = fs.readFileSync(
        path.join(rootDir, "public", fileName),
        "utf8",
      );
      assert.ok(content.includes("https://stratos.thermal.purush.dev"));
      assert.ok(content.includes("/compare"));
      assert.ok(content.includes("/glossary"));
      assert.equal(/\u2014|\u2013/.test(content), false);
      assert.equal(/\$5\.8B|\+3 to \+4 hours|spraybot/i.test(content), false);
    }
  });
});
