import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

const FIGURE_FILES = [
  "fig1_isometric",
  "fig2_front",
  "fig3_top",
  "fig4_side",
  "fig5_matlab",
] as const;

const availableFigures = FIGURE_FILES.filter((id) =>
  fs.existsSync(path.join(process.cwd(), "public", "images", `${id}.png`)),
);

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_AVAILABLE_FIGURES: JSON.stringify(availableFigures),
  },
  ...(isStaticExport ? { output: "export", trailingSlash: true } : {}),
  images: {
    unoptimized: isStaticExport,
  },
  ...(!isStaticExport
    ? {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: [
                { key: "X-Frame-Options", value: "DENY" },
                { key: "X-Content-Type-Options", value: "nosniff" },
                {
                  key: "Referrer-Policy",
                  value: "strict-origin-when-cross-origin",
                },
                {
                  key: "Permissions-Policy",
                  value: "camera=(), microphone=(), geolocation=()",
                },
              ],
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
