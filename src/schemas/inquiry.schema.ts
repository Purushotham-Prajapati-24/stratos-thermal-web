import { z } from "zod";
import type { InquiryTrackId } from "@/types/aerospace";

export const INQUIRY_TRACKS: readonly {
  readonly id: InquiryTrackId;
  readonly label: string;
  readonly shortCode: string;
  readonly placeholderNote: string;
}[] = [
  {
    id: "defense-haps",
    label: "Defense / UAV / HAPS",
    shortCode: "DEF-HAPS",
    placeholderNote:
      "Target altitude (e.g., 20 km HAPS or Ladakh UAV), cold-soak duration, battery chemistry, or heater wattage.",
  },
  {
    id: "cubesat-newspace",
    label: "CubeSat / NewSpace",
    shortCode: "ORB-1.5U",
    placeholderNote:
      "Orbit / eclipse profile (e.g., 35-min LEO eclipse), target bay volume (1.5U or custom), allowable temperature window.",
  },
  {
    id: "balloon-rideshare",
    label: "Balloon Flight Rideshare",
    shortCode: "TIFR-BAL",
    placeholderNote:
      "Target stratospheric altitude (25-35 km), payload mass budget, logger/telemetry interface, or Rockoon ascent window.",
  },
  {
    id: "incubator-investor",
    label: "Incubator / Grant / Investor",
    shortCode: "GRANT-VC",
    placeholderNote:
      "Program or diligence context (iDEX, IN-SPACe, NIDHI-PRAYAS, VNR VJIET / VJ-Hub, or deep-tech seed evaluation).",
  },
] as const;

export const inquirySchema = z.object({
  track: z.enum([
    "defense-haps",
    "cubesat-newspace",
    "balloon-rideshare",
    "incubator-investor",
  ]),
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  organization: z
    .string()
    .trim()
    .min(2, "Enter your organization, lab, or agency name.")
    .max(120, "Organization must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Enter a valid institutional or work email address.")
    .max(160, "Email address is too long."),
  targetTempEnvelope: z
    .string()
    .trim()
    .min(10, "Provide at least 10 characters describing your thermal envelope or request.")
    .max(1200, "Notes must be 1200 characters or fewer."),
  companyWebsiteTrap: z.string().max(0).optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export interface InquiryReceiptResponse {
  readonly ok: boolean;
  readonly referenceId: string;
  readonly submittedAtIso: string;
  readonly trackLabel: string;
  readonly deliveryMode: "dispatched" | "preview-receipt";
}
