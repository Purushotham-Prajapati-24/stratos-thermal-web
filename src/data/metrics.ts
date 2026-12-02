import type { VerifiedMetric } from "@/types/aerospace";

export const HERO_METRICS: readonly VerifiedMetric[] = [
  {
    id: "active-power",
    code: "Active Draw",
    value: "0 W",
    label: "Passively regulated",
    detail: "Zero electrical load drawn from flight batteries during cold soak.",
    verification: "PROVISIONAL_SPEC",
  },
  {
    id: "ambient-envelope",
    code: "Ambient Envelope",
    value: "-50C to -75C",
    label: "Rarefied stratosphere",
    detail: "-60C nominal design point below 10 hPa (< 1% sea-level air).",
    verification: "PROVISIONAL_SPEC",
  },
  {
    id: "mass-target",
    code: "Battery Mass Cut",
    value: "Up to 60%",
    label: "Heater pack reduction",
    detail: "Target savings when replacing secondary resistive heater packs.",
    verification: "DESIGN_TARGET",
  },
  {
    id: "matlab-melt",
    code: "MATLAB Transient",
    value: "99.7% Melted",
    label: "t = 58.0 s (T_peak 109.3C)",
    detail: "20 mm periodic Al-PCM cell conduction proof prior to cold-soak runs.",
    verification: "MATLAB_HEAT_SPREAD_MODEL",
  },
] as const;

export const ENVIRONMENTAL_BOTTLENECK_PILLARS = [
  {
    id: "rarefied-cold-soak",
    index: "01",
    altitudeRange: "11-35 km & LEO",
    title: "Rarefied Cold Soak",
    metric: "> 90% convection loss",
    summary:
      "Ambient air drops to -50C through -75C below 10 hPa, driving severe Li-ion impedance spikes and voltage collapse.",
    verification: "PROVISIONAL_SPEC" as const,
  },
  {
    id: "active-heater-penalty",
    index: "02",
    altitudeRange: "Flight Power Drain",
    title: "Active Heater Penalties",
    summary:
      "Resistive Kapton/PTC heaters consume propulsion battery reserves, add auxiliary mass, and introduce wiring failure risks.",
    metric: "Single-point circuit risk",
    verification: "PROVISIONAL_SPEC" as const,
  },
  {
    id: "passive-baseline-limits",
    index: "03",
    altitudeRange: "Raw Insulators",
    title: "Crust Freeze & Saturation",
    metric: "k ≈ 0.2 W/m·K crust trap",
    summary:
      "Passive blankets saturate in 2-6 hours, while raw organic PCM freezes into an insulating outer crust blocking core heat flow.",
    verification: "PROVISIONAL_SPEC" as const,
  },
] as const;

export const ECOSYSTEM_TRUST_ITEMS = [
  {
    name: "Pranay Rao · Mechanical Engineer",
    detail: "Founder & Lead Inventor · Stratos Thermal Technologies",
    tone: "primary" as const,
  },
  {
    name: "VNR VJIET Hyderabad",
    detail: "NAAC A++ (3.68/4.0) · NIRF 151-200 · VJ-Hub & MSME VJTBI",
    tone: "cold" as const,
  },
  {
    name: "Form 2 Provisional Patent",
    detail: "Drafted 9 Sept 2026 in Hyderabad · 12-month priority",
    tone: "primary" as const,
  },
  {
    name: "TIFR & iDEX Pathways",
    detail: "25-35 km Hyderabad corridor · SPARK & IN-SPACe aligned",
    tone: "cold" as const,
  },
] as const;
