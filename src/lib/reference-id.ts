import type { InquiryTrackId } from "@/types/aerospace";

const TRACK_PREFIX: Record<InquiryTrackId, string> = {
  "defense-haps": "DEF",
  "cubesat-newspace": "ORB",
  "balloon-rideshare": "STR",
  "incubator-investor": "INC",
};

/**
 * Generates a deterministic tactical reference ID for submitted dossier inquiries.
 */
export function generateTacticalReferenceId(
  track: InquiryTrackId,
  seedTimestamp: Date = new Date(),
  entropyHex?: string,
): string {
  const yyyy = seedTimestamp.getUTCFullYear();
  const mm = String(seedTimestamp.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(seedTimestamp.getUTCDate()).padStart(2, "0");
  const suffix = (
    entropyHex ??
    Math.floor(Math.random() * 0xffff)
      .toString(16)
      .padStart(4, "0")
  )
    .toUpperCase()
    .slice(0, 4);

  return `STT-${TRACK_PREFIX[track]}-${yyyy}${mm}${dd}-${suffix}`;
}
