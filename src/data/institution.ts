import type { GrantPathway, IpMilestone } from "@/types/aerospace";

export const IP_ROADMAP_MILESTONES: readonly IpMilestone[] = [
  {
    horizon: "SEPT 2026",
    title: "Form 2 Provisional Specification Drafted",
    statusLabel: "Priority Window Anchor",
    details: [
      "Title: Zero-Power Passive Thermal Regulation Apparatus and Enclosure for High-Altitude Stratospheric Payloads",
      "Applicant & Sole Inventor: Pranay Rao Shirsat (Hyderabad)",
      "Establishes priority scope for stratified shell, directional Al/TPMS conduction skeleton, and latent PCM core.",
    ],
    verification: "PROVISIONAL_SPEC",
  },
  {
    horizon: "2027 (12-MONTH WINDOW)",
    title: "DMLS / TVAC Validation & Statutory Complete Filing",
    statusLabel: "Active Execution Window",
    details: [
      "Benchtop DMLS TPMS Gyroid fabrication & sub-zero -60C TVAC chamber cycling",
      "35 km STRATOS-DUAL stratospheric balloon flight qualification in Hyderabad corridor",
      "DPIIT Startup incorporation, Complete Specification filing, Form 9 (Early Publication) & Form 18A (Expedited Examination)",
    ],
    verification: "DESIGN_TARGET",
  },
  {
    horizon: "2028 TARGET",
    title: "Targeted Patent Grant & Orbital Demonstration",
    statusLabel: "Commercialization Horizon",
    details: [
      "Targeted Indian Patent Grant under expedited startup examination rules",
      "Pre-orbital / LEO 1.5U CubeSat thermal payload demonstration",
      "Commercial BOM and unit pricing finalized strictly after DMLS vendor quotes and payload sizing.",
    ],
    verification: "DESIGN_TARGET",
  },
] as const;

export const GRANT_PATHWAY_LADDER: readonly GrantPathway[] = [
  {
    step: "STEP 01",
    program: "VJ-Hub & MSME VJTBI Incubation",
    agency: "VNR VJIET / iTIC IIT-H BUILD Partner",
    ceiling: "Campus Prototype Infrastructure",
    focus:
      "Access to 36-workstation Additive Mfg Lab, Composite Materials Centre, and MSME Hackathon seed ecosystem.",
  },
  {
    step: "STEP 02",
    program: "DST NIDHI-PRAYAS",
    agency: "iTIC Incubator IIT Hyderabad",
    ceiling: "Prototype Translation Grant",
    focus:
      "DMLS AlSi10Mg TPMS Gyroid coupon fabrication, PCM encapsulation bellows, and benchtop thermal-vacuum validation.",
  },
  {
    step: "STEP 03",
    program: "IN-SPACe Seed Fund & Tech Adoption Fund",
    agency: "IN-SPACe (Dept. of Space)",
    ceiling: "Up to Rs 1 Cr Seed | Rs 500 Cr TAF Corpus",
    focus:
      "Suborbital balloon flight qualification at TIFR Hyderabad corridor and CubeSat avionics qualification.",
  },
  {
    step: "STEP 04",
    program: "iDEX SPARK / iDEX Prime",
    agency: "MoD / T-Hub Partner Incubator",
    ceiling: "Up to Rs 1.5 Cr (SPARK) | Rs 10 Cr (Prime)",
    focus:
      "Cold-weather Ladakh/Siachen tactical UAV battery shielding and CSIR-NAL class HAPS qualification.",
  },
] as const;

export const VNR_VJIET_ORIGIN = {
  instituteName:
    "VNR Vignana Jyothi Institute of Engineering and Technology (VNR VJIET)",
  address:
    "Vignana Jyothi Nagar, Pragathi Nagar, Bachupally / Nizampet, Hyderabad, Telangana",
  established: "1995 (21-Acre Campus)",
  accreditation: "NAAC A++ (3.68 / 4.0 CGPA) | NIRF Engineering 2025: 151-200",
  labsAndCenters: [
    "VJ-Hub: 16 active startups, 18 graduates, Partner Incubator in IIT Hyderabad iTIC BUILD",
    "MSME Vignana Jyothi Technology Business Incubator (MSME VJTBI) & ED Cell (Rs 75L across 5 MSME Hackathon 5.0 awards)",
    "AICTE IDEA Lab & Mechanical Engineering Dept (36 faculty, > 80% PhDs)",
    "Additive Manufacturing Lab (36 workstations), CNC Lab, Centre for Composite Materials & High Energy Absorption Structures facility",
  ],
  disclaimer:
    "Note: Official Indian Patent Office government fee schedules and final commercial BOM/retail pricing depend on finalized DMLS vendor quotes, payload sizing, and IPO filings at submission time.",
} as const;
