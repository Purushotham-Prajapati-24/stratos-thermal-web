import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://stratos-thermal-web.vercel.app";
const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY?.trim() || "7c4e9b2a1f8d4e60a3c5b9e2d1f7a408";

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

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "worker-src 'self' blob:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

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
                {
                  key: "Content-Security-Policy",
                  value: CONTENT_SECURITY_POLICY,
                },
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=63072000; includeSubDomains; preload",
                },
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
                {
                  key: "x-indexnow-key",
                  value: INDEXNOW_KEY,
                },
                {
                  key: "x-indexnow-key-location",
                  value: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
                },
              ],
            },
            {
              source: "/api/:path*",
              headers: [
                {
                  key: "X-Robots-Tag",
                  value: "noindex, nofollow, noarchive",
                },
                {
                  key: "Cache-Control",
                  value: "no-store",
                },
              ],
            },
            {
              source: "/images/README.txt",
              headers: [
                {
                  key: "X-Robots-Tag",
                  value: "noindex, nofollow, noarchive",
                },
              ],
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
