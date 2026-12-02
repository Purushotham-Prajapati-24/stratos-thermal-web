import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://stratosthermal.in";

export const SITE_NAME = "Stratos Thermal Technologies";

export function buildRouteMetadata(params: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonicalUrl = `${SITE_URL}${params.path === "/" ? "" : params.path}`;
  return {
    title: params.title,
    description: params.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: `${params.title} | ${SITE_NAME}`,
      description: params.description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${params.title} | ${SITE_NAME}`,
      description: params.description,
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Stratos Thermal Technologies",
        url: SITE_URL,
        founder: {
          "@type": "Person",
          name: "Pranay Rao",
          jobTitle: "Mechanical Engineer",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "VNR VJIET Campus, Vignana Jyothi Nagar, Pragathi Nagar",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
        description:
          "Zero-power passive thermal shielding enclosures combining stratified insulation shells, Aluminum 3003 / AlSi10Mg TPMS lattices, and latent Phase Change Material cores for defense UAVs, HAPS, CubeSats, and stratospheric balloons.",
      },
      {
        "@type": "ResearchProject",
        name: "Zero-Power Passive Thermal Regulation Apparatus and Enclosure for High-Altitude Stratospheric Payloads",
        sponsor: {
          "@type": "EducationalOrganization",
          name: "VNR Vignana Jyothi Institute of Engineering and Technology (VNR VJIET)",
        },
      },
    ],
  };
}
