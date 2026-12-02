import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgb(11, 12, 14)",
          borderRadius: "36px",
          border: "8px solid rgb(245, 106, 40)",
        }}
      >
        <div
          style={{
            width: "96px",
            height: "96px",
            borderRadius: "18px",
            border: "7px solid rgb(120, 183, 208)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "8px",
              backgroundColor: "rgb(245, 106, 40)",
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
