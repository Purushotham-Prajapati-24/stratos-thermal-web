import type { Metadata } from "next";
import { ROUTE_AEO_SPECS, type RoutePath } from "@/data/aeo";
import type { FaqEntry } from "@/data/faq";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://stratos.thermal.purush.dev";

export const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY?.trim() || "7c4e9b2a1f8d4e60a3c5b9e2d1f7a408";

export const SITE_NAME = "Stratos Thermal Technologies";
export const AUTHOR_NAME = "Pranay Rao";
export const AUTHOR_ALT_NAME = "Pranay Rao Shirsat";
export const AUTHOR_ROLE = "Mechanical Engineer";
export const PUBLISHED_ISO = "2026-09-09";
export const MODIFIED_ISO = "2026-12-15";
export const MODIFIED_DISPLAY = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(`${MODIFIED_ISO}T00:00:00Z`));

const VNR_VJIET_AFFILIATION = {
  "@type": "EducationalOrganization",
  name: "VNR Vignana Jyothi Institute of Engineering and Technology (VNR VJIET)",
  url: SITE_URL,
} as const;

export function getCanonicalUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

export function getOgImageUrl(path: string): string {
  return path === "/"
    ? `${SITE_URL}/opengraph-image`
    : `${SITE_URL}${path}/opengraph-image`;
}

const CAD_FIGURE_PATHS = [
  "/images/fig1_isometric.png",
  "/images/fig2_front.png",
  "/images/fig3_top.png",
  "/images/fig4_side.png",
] as const;

const MATLAB_FIGURE_PATH = "/images/fig5_matlab.png";

export function getRouteFigureUrls(path: RoutePath | string): string[] {
  if (path === "/") {
    return [`${SITE_URL}${CAD_FIGURE_PATHS[0]}`];
  }
  if (path === "/technology" || path === "/cutaway") {
    return CAD_FIGURE_PATHS.map((fig) => `${SITE_URL}${fig}`);
  }
  if (path === "/validation") {
    return [`${SITE_URL}${MATLAB_FIGURE_PATH}`];
  }
  return [];
}

export function getRouteSitemapImages(path: RoutePath | string): string[] {
  return [getOgImageUrl(path), ...getRouteFigureUrls(path)];
}

export function buildRouteMetadata(path: RoutePath): Metadata;
export function buildRouteMetadata(params: {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
}): Metadata;
export function buildRouteMetadata(
  pathOrParams:
    | RoutePath
    | {
        title: string;
        description: string;
        path: string;
        keywords?: readonly string[];
      },
): Metadata {
  const spec =
    typeof pathOrParams === "string" ? ROUTE_AEO_SPECS[pathOrParams] : null;
  const title = spec ? spec.title : (pathOrParams as { title: string }).title;
  const description = spec
    ? spec.description
    : (pathOrParams as { description: string }).description;
  const path = spec ? spec.path : (pathOrParams as { path: string }).path;
  const keywords = spec
    ? [...spec.keywords]
    : (pathOrParams as { keywords?: readonly string[] }).keywords
      ? [...(pathOrParams as { keywords: readonly string[] }).keywords]
      : [...ROUTE_AEO_SPECS["/"].keywords];

  const canonicalUrl = getCanonicalUrl(path);
  const ogImageUrl = getOgImageUrl(path);
  const fullTitle = title.includes("Stratos Thermal")
    ? title
    : `${title} | Stratos Thermal`;
  const isArticle = spec ? spec.pageKind === "techArticle" : false;

  return {
    title: path === "/" ? { absolute: fullTitle } : title,
    description,
    keywords,
    authors: [{ name: `${AUTHOR_NAME}, ${AUTHOR_ROLE}`, url: `${SITE_URL}/contact` }],
    creator: AUTHOR_NAME,
    publisher: SITE_NAME,
    category: "Aerospace & Defense Thermal Engineering",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: canonicalUrl,
      types: {
        "text/plain": `${SITE_URL}/llms.txt`,
        "application/rss+xml": `${SITE_URL}/feed.xml`,
      },
    },
    openGraph: {
      type: isArticle ? "article" : "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      ...(isArticle
        ? {
            publishedTime: PUBLISHED_ISO,
            modifiedTime: MODIFIED_ISO,
            authors: [`${AUTHOR_NAME}, ${AUTHOR_ROLE}`],
            section: "Aerospace Thermal Engineering",
            tags: keywords,
          }
        : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${title} | ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: AUTHOR_NAME,
      images: [ogImageUrl],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: "Stratos Thermal",
        url: SITE_URL,
        foundingDate: "2026",
        publishingPrinciples: `${SITE_URL}/validation`,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: `${SITE_URL}/icon-192.png`,
          contentUrl: `${SITE_URL}/icon-192.png`,
          width: 192,
          height: 192,
        },
        image: `${SITE_URL}/opengraph-image`,
        founder: { "@id": `${SITE_URL}/#founder` },
        address: {
          "@type": "PostalAddress",
          streetAddress: "VNR VJIET Campus, Vignana Jyothi Nagar, Pragathi Nagar",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "Technical Evaluation & Engineering Inquiries",
          url: `${SITE_URL}/contact#dossier-console`,
          availableLanguage: ["en"],
        },
        knowsAbout: [
          "Zero-Power Passive Thermal Shielding",
          "Triply Periodic Minimal Surface (TPMS) Sheet Gyroid",
          "Phase Change Material (PCM) Latent Heat Storage",
          "Stratospheric Payload Thermal Protection",
          "Himalayan UAV Battery Thermal Management",
          "Defense CubeSat Thermal Containment",
        ],
        description:
          "Zero-power passive thermal shielding enclosures combining stratified insulation shells, Aluminum 3003 / AlSi10Mg TPMS lattices, and 220 kJ/kg latent Phase Change Material cores for defense UAVs, HAPS, CubeSats, and stratospheric balloons.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: "Stratos Thermal",
        url: SITE_URL,
        inLanguage: "en-IN",
        copyrightYear: 2026,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#founder`,
        name: AUTHOR_NAME,
        alternateName: AUTHOR_ALT_NAME,
        jobTitle: AUTHOR_ROLE,
        url: `${SITE_URL}/contact`,
        worksFor: { "@id": `${SITE_URL}/#organization` },
        affiliation: VNR_VJIET_AFFILIATION,
        knowsAbout: [
          "Passive Thermal Management",
          "Additive Manufacturing TPMS Lattices",
          "Phase Change Material Containment",
          "Stratospheric Avionics Thermal Design",
        ],
        description:
          "Mechanical Engineer, founder, and sole inventor of Stratos Thermal Technologies' passive TPMS-PCM thermal regulation enclosure.",
      },
      {
        "@type": "ResearchProject",
        "@id": `${SITE_URL}/#research-project`,
        name: "Zero-Power Passive Thermal Regulation Apparatus and Enclosure for High-Altitude Stratospheric Payloads",
        description:
          "R&D initiative anchored at VNR VJIET Hyderabad advancing 0 W passive thermal containment from MATLAB transient conduction simulation toward DMLS TVAC testing and 35 km TIFR balloon qualification.",
        url: `${SITE_URL}/validation`,
      image: [`${SITE_URL}${MATLAB_FIGURE_PATH}`],
        founder: { "@id": `${SITE_URL}/#founder` },
        sponsor: VNR_VJIET_AFFILIATION,
      },
    ],
  };
}

export function buildPageJsonLd(params: {
  path: RoutePath | string;
  pageName: string;
  headline: string;
  description: string;
  pageKind?: "home" | "techArticle" | "contact";
  keywords?: readonly string[];
  faqs?: readonly FaqEntry[];
  definedTerms?: readonly { readonly term: string; readonly definition: string }[];
  listItems?: readonly { readonly name: string; readonly url?: string }[];
  includeProductSchema?: boolean;
  includeValidationDataset?: boolean;
}) {
  const canonicalUrl = getCanonicalUrl(params.path);
  const ogImageUrl = getOgImageUrl(params.path);
  const routeImages = getRouteSitemapImages(params.path);
  const cadFigureUrls = getRouteFigureUrls("/technology");
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;
  const webpageId = `${canonicalUrl}#webpage`;
  const hasBreadcrumb = params.path !== "/";

  const graph: Record<string, unknown>[] = [
    {
      "@type": params.pageKind === "contact" ? "ContactPage" : "WebPage",
      "@id": webpageId,
      url: canonicalUrl,
      name: params.pageName,
      description: params.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      ...(hasBreadcrumb && { breadcrumb: { "@id": breadcrumbId } }),
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: ogImageUrl,
        width: 1200,
        height: 630,
      },
      datePublished: PUBLISHED_ISO,
      dateModified: MODIFIED_ISO,
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "[data-aeo-summary='true']"],
      },
    },
  ];

  if (hasBreadcrumb) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Overview", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: params.pageName, item: canonicalUrl },
      ],
    });
  }

  if (params.pageKind !== "contact") {
    graph.push({
      "@type": "TechArticle",
      "@id": `${canonicalUrl}#article`,
      headline: params.headline,
      description: params.description,
      datePublished: PUBLISHED_ISO,
      dateModified: MODIFIED_ISO,
      inLanguage: "en-IN",
      proficiencyLevel: "Expert",
      isAccessibleForFree: true,
      isBasedOn: { "@id": `${SITE_URL}/#research-project` },
      mainEntityOfPage: { "@id": webpageId },
      image: routeImages,
      keywords: params.keywords ? params.keywords.join(", ") : undefined,
      author: { "@id": `${SITE_URL}/#founder` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    });
  }

  if (params.includeProductSchema) {
    graph.push({
      "@type": "ProductModel",
      "@id": `${SITE_URL}/#stratos-1-5u-model`,
      name: "STRATOS-1.5U Passive Thermal Enclosure",
      model: "STRATOS-1.5U",
      description:
        "100 x 100 x 150 mm (1.5U) zero-power aerospace thermal containment CAD model pairing a stratified IR/aerogel shell with Aluminum 3003 / AlSi10Mg TPMS Gyroid lattice and 220 kJ/kg latent PCM core.",
      image: [getOgImageUrl("/technology"), ...cadFigureUrls],
      url: `${SITE_URL}/technology`,
      brand: {
        "@type": "Brand",
        name: SITE_NAME,
      },
      manufacturer: { "@id": `${SITE_URL}/#organization` },
      additionalProperty: [
        {
          "@type": "PropertyValue",
          name: "Outer Dimensions",
          value: "100 x 100 x 150 mm (1.5U)",
        },
        {
          "@type": "PropertyValue",
          name: "Protected Bay",
          value: "48 x 48 x 98 mm",
        },
        {
          "@type": "PropertyValue",
          name: "Ambient Operating Boundary",
          value: "-50C to -75C (< 10 hPa)",
        },
        {
          "@type": "PropertyValue",
          name: "Active Heater Power Draw",
          value: "0 W Passive",
        },
      ],
    });
  }

  if (params.includeValidationDataset) {
    graph.push({
      "@type": "Dataset",
      "@id": `${SITE_URL}/validation#matlab-dataset`,
      name: "MATLAB 20 mm Periodic Al-PCM Cell Transient Heat-Spreading Dataset",
      description:
        "Transient conduction simulation points (0.0 s to 58.0 s) tracking melt fraction percentage (99.7% at 58.0 s), peak temperature (109.3C), and mid-plane temperature across a 20 mm aluminum-PCM periodic lattice cell.",
      url: `${SITE_URL}/validation`,
      image: [`${SITE_URL}${MATLAB_FIGURE_PATH}`],
      creator: { "@id": `${SITE_URL}/#founder` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      datePublished: PUBLISHED_ISO,
      dateModified: MODIFIED_ISO,
      measurementTechnique: "MATLAB Transient Conduction & Phase-Change Modeling",
      variableMeasured: [
        "Time (s)",
        "PCM Melted Fraction (%)",
        "Peak Temperature (C)",
        "Mid-Plane Temperature (C)",
      ],
      isAccessibleForFree: true,
    });
  }

  if (params.listItems && params.listItems.length > 0) {
    graph.push({
      "@type": "ItemList",
      "@id": `${canonicalUrl}#itemlist`,
      name: `${params.pageName} Structured Items`,
      numberOfItems: params.listItems.length,
      itemListElement: params.listItems.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        url: item.url ?? canonicalUrl,
      })),
    });
  }

  if (params.definedTerms && params.definedTerms.length > 0) {
    const termSetId = `${canonicalUrl}#glossary`;
    graph.push({
      "@type": "DefinedTermSet",
      "@id": termSetId,
      name: `${params.pageName} Engineering Definitions`,
      url: canonicalUrl,
      hasDefinedTerm: params.definedTerms.map((item) => ({
        "@type": "DefinedTerm",
        name: item.term,
        description: item.definition,
        inDefinedTermSet: termSetId,
      })),
    });
  }

  if (params.faqs && params.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: params.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
