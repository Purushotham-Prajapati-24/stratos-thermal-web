import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import Script from "next/script";
import { MotionConfig } from "motion/react";
import { TacticalFooter } from "@/components/layout/TacticalFooter";
import { TacticalHeader } from "@/components/layout/TacticalHeader";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { buildOrganizationJsonLd, SITE_NAME, SITE_URL } from "@/lib/seo";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Zero-Power Defense & Near-Space Thermal Shielding`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Zero-power passive thermal shielding enclosures combining stratified aerogel/IR barriers, Aluminum 3003 / AlSi10Mg TPMS lattices, and latent PCM cores. Incubated at VNR VJIET, Hyderabad.",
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
        <script type="application/ld+json">
          {JSON.stringify(jsonLd).replace(/</g, "\\u003c")}
        </script>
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
