import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  renderRouteOpenGraphImage,
} from "@/lib/og-image";

export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderRouteOpenGraphImage({
    badge: "4-Layer CAD & TPMS Architecture",
    title: "STRATOS-1.5U & TPMS Sheet Gyroid Core",
    subtitle:
      "Metallized IR reflector, 12.0 mm aerogel shell, DMLS AlSi10Mg 76.0% porous gyroid lattice, and 220 kJ/kg latent PCM.",
    metrics: [
      "100 x 100 x 150 mm (CAD Architecture)",
      "k > 150 W/m*K Lattice (Provisional Spec)",
      "0-35C Protected Bay (CAD Architecture)",
    ],
  });
}
