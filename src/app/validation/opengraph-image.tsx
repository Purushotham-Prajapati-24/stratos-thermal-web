import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  renderRouteOpenGraphImage,
} from "@/lib/og-image";

export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderRouteOpenGraphImage({
    badge: "MATLAB Validation & 2026-2028 IP",
    title: "Transient Lattice Evidence & Patent Trajectory",
    subtitle:
      "20 mm periodic Al-PCM heat-spread run (99.7% melted at t = 58.0 s), competitive comparison, and Form 2 to 2028 grant pathway.",
    metrics: [
      "99.7% Melted at 58.0 s (MATLAB Model)",
      "T_peak 109.3C Verified Transient",
      "Form 2 Provisional Drafted Sept 2026",
    ],
  });
}
