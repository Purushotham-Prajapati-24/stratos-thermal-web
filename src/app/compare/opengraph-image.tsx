import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  renderRouteOpenGraphImage,
} from "@/lib/og-image";

export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderRouteOpenGraphImage({
    badge: "Thermal Architecture Comparisons",
    title: "TPMS-PCM vs. Kapton Heaters & LEO Testing",
    subtitle:
      "Head-to-head engineering trade-offs across active heaters, Al 3003 honeycomb vs DMLS gyroid, and TIFR balloon vs LEO launch costs.",
    metrics: [
      "0 W vs 10-60+ W Heater Draw",
      "TPMS Gyroid vs 120-deg Hex Corners",
      "< $35k Balloon vs $3M-$15M LEO",
    ],
  });
}
