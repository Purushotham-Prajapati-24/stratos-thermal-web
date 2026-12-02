import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  renderRouteOpenGraphImage,
} from "@/lib/og-image";

export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderRouteOpenGraphImage({
    badge: "Mission Overview",
    title: "Zero-Power Thermal Shielding From Within",
    subtitle:
      "Aluminum 3003 TPMS Gyroid lattices and 220 kJ/kg latent PCM containment for -50C to -75C defense UAVs, HAPS, and CubeSats.",
    metrics: [
      "0 W Active Draw (Provisional Spec)",
      "1.5U Modular Bay (CAD Architecture)",
      "99.7% Melted at 58.0 s (MATLAB Model)",
    ],
  });
}
