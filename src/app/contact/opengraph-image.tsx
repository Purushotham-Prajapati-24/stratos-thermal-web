import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  renderRouteOpenGraphImage,
} from "@/lib/og-image";

export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderRouteOpenGraphImage({
    badge: "VNR VJIET Hyderabad & Dossier Desk",
    title: "Request Technical Dossier & CAD Specs",
    subtitle:
      "Connect across Defense/HAPS, CubeSat, Balloon Rideshare, or Grant evaluation tracks anchored at VNR VJIET Hyderabad.",
    metrics: [
      "Pranay Rao · Mechanical Engineer",
      "VNR VJIET NAAC A++ (3.68/4.0)",
      "VJ-Hub & MSME VJTBI Incubator Base",
    ],
  });
}
