import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import Script from "next/script";
import { MotionConfig } from "motion/react";
import { TacticalFooter } from "@/components/layout/TacticalFooter";
import { TacticalHeader } from "@/components/layout/TacticalHeader";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  AUTHOR_NAME,
  buildOrganizationJsonLd,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const gscVerification =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() ||
  "iIJQn7o2qw1Vd9gU6X7PyQd9GwzWFfmIzemBW1Li99E";
const bingVerification =
  process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim() ||
  "8E5FB34607995D1EB532E1A90C644FD0";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Zero-Power TPMS & PCM Thermal Shielding`,
    template: "%s | Stratos Thermal",
  },
  description:
    "Zero-power passive thermal shielding enclosures combining stratified aerogel/IR barriers, Aluminum 3003 / AlSi10Mg TPMS lattices, and latent PCM cores. Incubated at VNR VJIET.",
  authors: [{ name: `${AUTHOR_NAME}, Mechanical Engineer`, url: `${SITE_URL}/contact` }],
  creator: AUTHOR_NAME,
  publisher: SITE_NAME,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  ...(gscVerification || bingVerification
    ? {
      verification: {
        ...(gscVerification ? { google: gscVerification } : {}),
        ...(bingVerification
          ? { other: { "msvalidate.01": bingVerification } }
          : {}),
      },
    }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const jsonLd = buildOrganizationJsonLd();

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${archivo.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-[100dvh] bg-canvas text-ink-primary antialiased flex flex-col">
        <Script src="/theme-init.js" strategy="beforeInteractive" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-on-primary"
        >
          Skip to main content
        </a>
        <JsonLd data={jsonLd} />
        <ThemeProvider>
          <MotionConfig reducedMotion="user">
            <TooltipProvider>
              <TacticalHeader />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <TacticalFooter />
            </TooltipProvider>
          </MotionConfig>
        </ThemeProvider>
      </body>
    </html>
  );
}
