import type { GrantPathway, IpMilestone } from "@/types/aerospace";

export const IP_ROADMAP_MILESTONES: readonly IpMilestone[] = [
  {
    horizon: "September 2026",
    title: "Form 2 Provisional Specification Drafted",
    statusLabel: "Priority Anchor",
    details: [
      "Zero-Power Passive Thermal Regulation Apparatus and Enclosure for High-Altitude Stratospheric Payloads",
      "Sole Inventor: Pranay Rao, Mechanical Engineer (Hyderabad)",
      "Establishes 12-month statutory priority across the stratified shell, Al/TPMS skeleton, and PCM core.",
    ],
    verification: "PROVISIONAL_SPEC",
  },
  {
    horizon: "2027 Window",
    title: "DMLS / TVAC Tests & Complete Filing",
    statusLabel: "Execution Phase",
    details: [
      "DMLS TPMS Gyroid fabrication & sub-zero -60C TVAC cycling",
      "35 km STRATOS-DUAL balloon flight in Hyderabad corridor",
      "DPIIT startup incorporation, Complete Spec, Form 9 (Early Pub) & Form 18A (Expedited Exam)",
    ],
    verification: "DESIGN_TARGET",
  },
  {
    horizon: "2028 Target",
    title: "Targeted Patent Grant & LEO Demo",
    statusLabel: "Commercialization",
    details: [
      "Target Indian Patent Grant under startup expedited examination",
      "Pre-orbital / LEO 1.5U CubeSat thermal payload demonstration",
      "Final unit BOM and pricing determined after DMLS vendor quotes.",
    ],
    verification: "DESIGN_TARGET",
  },
] as const;

export const GRANT_PATHWAY_LADDER: readonly GrantPathway[] = [
  {
    step: "Step 1",
    program: "VJ-Hub & MSME VJTBI",
    agency: "VNR VJIET / iTIC IIT-H Partner",
    ceiling: "Campus Fabrication",
    focus: "36-workstation Additive Mfg Lab, Composite Centre, and MSME seed network.",
  },
  {
    step: "Step 2",
    program: "DST NIDHI-PRAYAS",
    agency: "iTIC Incubator IIT Hyderabad",
    ceiling: "Prototype Grant",
    focus: "DMLS AlSi10Mg TPMS Gyroid coupons, bellows, and benchtop TVAC testing.",
  },
  {
    step: "Step 3",
    program: "IN-SPACe Seed & TAF",
    agency: "IN-SPACe (Dept. of Space)",
    ceiling: "Up to Rs 1 Cr Seed | Rs 500 Cr TAF",
    focus: "TIFR Hyderabad balloon qualification flights and CubeSat avionics prep.",
  },
  {
    step: "Step 4",
    program: "iDEX SPARK / Prime",
    agency: "MoD / T-Hub Hyderabad",
    ceiling: "Up to Rs 1.5 Cr / Rs 10 Cr",
    focus: "Himalayan tactical UAV battery protection and solar HAPS qualification.",
  },
] as const;

export const VNR_VJIET_ORIGIN = {
  instituteName: "VNR Vignana Jyothi Institute of Engineering & Technology",
  address: "Bachupally / Nizampet, Pragathi Nagar, Hyderabad, Telangana",
  established: "1995 (21-Acre Campus)",
  accreditation: "NAAC A++ (3.68/4.0) · NIRF Engineering 151-200",
  labsAndCenters: [
    "VJ-Hub Incubator (16 startups, 18 graduates · iTIC IIT-H BUILD partner)",
    "MSME VJTBI & ED Cell (Rs 75L across 5 MSME Hackathon 5.0 awards)",
    "AICTE IDEA Lab & Mechanical Engineering (> 80% PhD faculty)",
    "36-workstation Additive Mfg Lab, CNC Lab & Composite Materials Centre",
  ],
  disclaimer:
    "Final commercial BOM, retail pricing, and Indian Patent Office statutory fee filings depend on DMLS vendor quotes and payload sizing.",
} as const;
