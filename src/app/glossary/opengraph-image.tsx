import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  renderRouteOpenGraphImage,
} from "@/lib/og-image";

export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderRouteOpenGraphImage({
    badge: "Aerospace Thermal Glossary",
    title: "TPMS, PCM, STRATOS-1.5U & Near-Space Terms",
    subtitle:
      "Standardized definitions for passive thermal containment, cold-soak impedance collapse, STRATOS-DUAL, and Rockoon shielding.",
    metrics: [
      "1.5U: 100 x 100 x 150 mm Envelope",
      "76.0% Porous DMLS AlSi10Mg Lattice",
      "Data Honesty Verification Taxonomy",
    ],
  });
}
