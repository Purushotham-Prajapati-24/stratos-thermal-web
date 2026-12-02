import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  renderRouteOpenGraphImage,
} from "@/lib/og-image";

export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderRouteOpenGraphImage({
    badge: "TIFR Hyderabad & Rockoon Roadmap",
    title: "25-35 km Stratospheric Qualification & Hosting",
    subtitle:
      "Dual-zone STRATOS-DUAL balloon flight testing in Hyderabad ahead of ultra-light payload hosting and Rockoon thermal protection.",
    metrics: [
      "20-35 km at -60C (Design Target)",
      "< $35k Benchmark vs $3M-$15M LEO",
      "100% Parachute Recovery Corridor",
    ],
  });
}
