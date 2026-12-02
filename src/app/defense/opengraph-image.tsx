import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  renderRouteOpenGraphImage,
} from "@/lib/og-image";

export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderRouteOpenGraphImage({
    badge: "Defense UAV, HAPS & iDEX Vertical",
    title: "Zero-Power Sub-Zero Avionics Protection",
    subtitle:
      "Eliminating 10-60 W electric patch heater drain across Ladakh/Siachen UAVs, 17-23 km solar HAPS, and LEO defense CubeSats.",
    metrics: [
      "0 W Heater Draw (Provisional Spec)",
      "Up to 60% Mass Target (Design Target)",
      "iDEX SPARK / Prime / ADITI Aligned",
    ],
  });
}
