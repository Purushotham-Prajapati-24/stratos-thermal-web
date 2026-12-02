import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  renderRouteOpenGraphImage,
} from "@/lib/og-image";

export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderRouteOpenGraphImage({
    badge: "3D CAD Enclosure Cutaway",
    title: "STRATOS-1.5U Stepped Quarter-Section",
    subtitle:
      "Procedural Al 3003 TPMS sheet gyroid, switchable Solid/Liquid 220 kJ/kg PCM fill, 2S2P Li-ion bay, PC/104 stack, and nadir optics.",
    metrics: [
      "100 x 100 x 150 mm (CAD Architecture)",
      "48 x 48 x 98 mm Bay (CAD Architecture)",
      "0 W Passive Containment (Provisional Spec)",
    ],
  });
}
