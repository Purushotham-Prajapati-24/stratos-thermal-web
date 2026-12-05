import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Stratos Thermal",
    description:
      "Zero-power passive thermal shielding enclosures pairing Aluminum 3003 / AlSi10Mg TPMS lattices with latent Phase Change Material for defense UAVs, HAPS, CubeSats, and stratospheric balloons.",
    start_url: "/",
    display: "standalone",
    background_color: "rgb(11, 12, 14)",
    theme_color: "rgb(245, 106, 40)",
    icons: [
      {
        src: "/icon-48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/icon-96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
