import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0C0E",
          color: "#F0EFEA",
          padding: "64px",
          border: "8px solid #262A31",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #262A31",
            paddingBottom: "24px",
          }}
        >
          <span
            style={{
              fontSize: 22,
              letterSpacing: "0.14em",
              color: "#F56A28",
              fontWeight: 700,
            }}
          >
            STRATOS THERMAL TECHNOLOGIES
          </span>
          <span style={{ fontSize: 18, color: "#78B7D0" }}>
            TRL 3-4 | VNR VJIET HYDERABAD
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.05,
              textTransform: "uppercase",
            }}
          >
            Zero-Power Thermal Shielding From Within
          </div>
          <div style={{ fontSize: 24, color: "#9CA1AA" }}>
            Aluminum 3003 TPMS Gyroid + 220 kJ/kg PCM Containment for -50C to
            -75C Defense &amp; Near-Space Payloads
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "32px",
            borderTop: "2px solid #262A31",
            paddingTop: "24px",
            fontSize: 20,
            color: "#3FB984",
          }}
        >
          <span>0 W Active Draw [PROVISIONAL SPEC]</span>
          <span>1.5U Modular Bay [CAD ARCHITECTURE]</span>
          <span>99.7% Melted at 58.0 s [MATLAB MODEL]</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
