import { ImageResponse } from "next/og";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const OG_IMAGE_CONTENT_TYPE = "image/png";

interface RouteOgParams {
  badge: string;
  title: string;
  subtitle: string;
  metrics: readonly [string, string, string];
}

/**
 * Generates consistent 1200x630 OpenGraph images per route using Satori-safe RGB tokens.
 */
export function renderRouteOpenGraphImage({
  badge,
  title,
  subtitle,
  metrics,
}: RouteOgParams) {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "rgb(11, 12, 14)",
          color: "rgb(240, 239, 234)",
          padding: "60px 64px",
          border: "6px solid rgb(38, 42, 49)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid rgb(38, 42, 49)",
            paddingBottom: "22px",
          }}
        >
          <span
            style={{
              fontSize: 24,
              color: "rgb(255, 130, 67)",
              fontWeight: 700,
            }}
          >
            Stratos Thermal Technologies · {badge}
          </span>
          <span style={{ fontSize: 18, color: "rgb(120, 183, 208)" }}>
            Pranay Rao · Mechanical Engineer · VNR VJIET Hyderabad
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 50,
              fontWeight: 800,
              lineHeight: 1.08,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 23,
              lineHeight: 1.35,
              color: "rgb(156, 161, 170)",
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "36px",
            borderTop: "2px solid rgb(38, 42, 49)",
            paddingTop: "22px",
            fontSize: 19,
            color: "rgb(63, 185, 132)",
          }}
        >
          <span>{metrics[0]}</span>
          <span>{metrics[1]}</span>
          <span>{metrics[2]}</span>
        </div>
      </div>
    ),
    { ...OG_IMAGE_SIZE },
  );
}
