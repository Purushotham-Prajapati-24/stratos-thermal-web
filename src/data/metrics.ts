import type { VerifiedMetric } from "@/types/aerospace";

export const HERO_METRICS: readonly VerifiedMetric[] = [
  {
    id: "active-power",
    code: "PWR-00",
    value: "0 W",
    label: "Active Heater Power Draw",
    detail: "Zero electrical draw from flight packs during cold soak.",
    verification: "PROVISIONAL_SPEC",
  },
  {
    id: "ambient-envelope",
    code: "ENV-60",
    value: "-50C to -75C",
    label: "Stratospheric Ambient Envelope",
    detail: "-60C nominal design point at < 10 hPa (< 1% sea-level pressure).",
    verification: "PROVISIONAL_SPEC",
  },
  {
    id: "mass-target",
    code: "MAS-60",
    value: "Up to 60%",
    label: "Target Thermal Battery Mass Cut",
    detail: "Targeted reduction when replacing secondary resistive heater packs.",
    verification: "DESIGN_TARGET",
  },
  {
    id: "matlab-melt",
    code: "SIM-58",
    value: "99.7% Melted",
    label: "Lattice Melt at t = 58.0 s",
    detail: "T_peak = 109.3C across 20 mm periodic aluminum-PCM lattice.",
    verification: "MATLAB_HEAT_SPREAD_MODEL",
  },
] as const;

export const ENVIRONMENTAL_BOTTLENECK_PILLARS = [
  {
    id: "rarefied-cold-soak",
    index: "01",
    altitudeRange: "11-35 km & LEO",
    title: "Rarefied Cold Soak",
    metric: "> 90% Convection Drop",
    summary:
      "Between the 11-20 km tropopause and 35 km, ambient temperatures drop to -50C through -75C while pressure falls below 10 hPa (< 1% sea level). Unheated Li-ion cells suffer severe impedance spikes and premature voltage collapse.",
    verification: "PROVISIONAL_SPEC" as const,
  },
  {
    id: "active-heater-penalty",
    index: "02",
    altitudeRange: "Onboard Power Drain",
    title: "Active Heater Penalties",
    summary:
      "Conventional resistive and Kapton/PTC patch heaters drain finite onboard propulsion batteries in sub-zero air, add heavy secondary battery mass, and introduce single-point electrical circuit failures.",
    metric: "Single-Point Failure Risk",
    verification: "PROVISIONAL_SPEC" as const,
  },
  {
    id: "passive-baseline-limits",
    index: "03",
    altitudeRange: "2-6 Hour Saturation",
    title: "Why Insulators & Raw PCM Fail",
    metric: "k ≈ 0.2 W/m·K Crust Trap",
    summary:
      "Passive EPS or aerogel shells lack enthalpy replenishment and saturate after 2-6 hours. Raw organic PCM (~0.2 W/m·K) behaves like an insulator: its outer skin freezes into a crust, trapping latent heat away from avionics.",
    verification: "PROVISIONAL_SPEC" as const,
  },
] as const;

export const ECOSYSTEM_TRUST_COLUMNS = {
  campusBase: {
    heading: "Incubation & Campus R&D Base",
    items: [
      {
        name: "VNR VJIET Hyderabad",
        detail: "NAAC A++ (3.68/4.0) | NIRF Engineering 151-200",
      },
      {
        name: "VJ-Hub Incubator",
        detail: "16 active startups | iTIC IIT-H BUILD Partner",
      },
      {
        name: "MSME VJTBI & ED Cell",
        detail: "Rs 75L secured across five MSME Hackathon 5.0 awards",
      },
      {
        name: "AICTE IDEA & Mech Labs",
        detail: "36-workstation Additive Mfg Lab & Composite Centre",
      },
    ],
  },
  strategicPathways: {
    heading: "Strategic Defense & Space Pathways",
    items: [
      {
        name: "Form 2 Provisional Patent",
        detail: "Drafted 9 Sept 2026 | Pranay Rao Shirsat (Hyderabad)",
      },
      {
        name: "TIFR National Balloon Corridor",
        detail: "Hyderabad near-equatorial 25-35 km recovery range",
      },
      {
        name: "iDEX & Defence Innovation Target",
        detail: "DISC SPARK (up to Rs 1.5 Cr) & Prime (up to Rs 10 Cr)",
      },
      {
        name: "IN-SPACe & NIDHI-PRAYAS Target",
        detail: "Seed Fund (up to Rs 1 Cr) & Tech Adoption Fund",
      },
    ],
  },
} as const;
