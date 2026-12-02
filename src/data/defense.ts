import type { DefenseUseCase, MissionProfilePreset } from "@/types/aerospace";

export const DEFENSE_USE_CASES: readonly DefenseUseCase[] = [
  {
    id: "himalayan-uav",
    code: "Frontier UAVs",
    title: "Himalayan & Siachen Tactical UAVs",
    operationalContext:
      "Ladakh/Siachen sub-zero gusts trigger 35% low-battery warnings and mandatory 40% return-to-base abort limits.",
    passiveAdvantage:
      "Holds Li-ion cells inside 0-35C passively, freeing mission endurance from continuous electric heater drain.",
    keyConstraint: "35% warning · 40% mandatory RTB",
    verification: "PROVISIONAL_SPEC",
  },
  {
    id: "haps-persistence",
    code: "Solar HAPS",
    title: "High-Altitude Pseudo-Satellites (20-23 km)",
    operationalContext:
      "Post-2017 CSIR-NAL class HAPS platforms (up to 37.05 m span, 165 kg MTOW) target 90-day persistent stratospheric loiter.",
    passiveAdvantage:
      "Cuts overnight heater power penalties across multi-hour -60C stratospheric cold soak.",
    keyConstraint: "20-23 km loiter · 90-day target",
    verification: "DESIGN_TARGET",
  },
  {
    id: "defense-cubesats",
    code: "LEO CubeSats",
    title: "Defense CubeSats & Eclipse Cycling",
    operationalContext:
      "During 35-minute orbital eclipses, optical barrels, clocks, and 2S2P packs face rapid radiative cooling.",
    passiveAdvantage:
      "Drop-in 1.5U stratified core buffers cyclic eclipse temperature swings with zero wiring single-point failures.",
    keyConstraint: "35-minute eclipse transitions",
    verification: "CAD_ARCHITECTURE",
  },
  {
    id: "emergency-cold-chain",
    code: "Biopharma",
    title: "Forward Medical & Emergency Cold-Chain",
    operationalContext:
      "High-altitude border posts require vacuum-resilient isothermal carriers for blood plasma and vaccines off-grid.",
    passiveAdvantage:
      "Hermetic PCM-lattice cassettes hold stable phase-change temperatures across pressure swings.",
    keyConstraint: "0 W isothermal field transit",
    verification: "DESIGN_TARGET",
  },
] as const;

export const MISSION_PROFILE_PRESETS: readonly MissionProfilePreset[] = [
  {
    id: "cubesat-1.5u",
    label: "1.5U Defense CubeSat",
    altitudeBand: "LEO · 35-min Eclipse",
    defaultDurationHours: 4,
    defaultHeaterWatts: 15,
    operationalNote:
      "Models auxiliary power saved across cyclic orbital shadow transits in a 1.5U bay.",
  },
  {
    id: "tactical-uav",
    label: "High-Altitude UAV",
    altitudeBand: "Ladakh / Siachen Cold Ops",
    defaultDurationHours: 3.5,
    defaultHeaterWatts: 30,
    operationalNote:
      "Estimates battery capacity conserved when eliminating continuous sub-zero pack warming.",
  },
  {
    id: "solar-haps",
    label: "Solar HAPS",
    altitudeBand: "17-23 km Night Loiter",
    defaultDurationHours: 8,
    defaultHeaterWatts: 45,
    operationalNote:
      "Models overnight thermal battery reserve freed across -60C stratospheric night soak.",
  },
] as const;

export const IDEX_DEFENSE_PROGRAMS = [
  {
    program: "iDEX DISC / SPARK",
    ceiling: "Up to Rs 1.5 Cr",
    partnerContext:
      "T-Hub Hyderabad defense pathway (Rs 250 Cr procurement orders, Rs 55+ Cr SPARK grants across 80+ startups).",
  },
  {
    program: "iDEX Prime",
    ceiling: "Up to Rs 10 Cr",
    partnerContext:
      "Scale-up qualification for ruggedized defense UAV battery packs and avionics containment.",
  },
  {
    program: "ADITI Scheme",
    ceiling: "Up to Rs 25 Cr",
    partnerContext:
      "Critical strategic technology development under Ministry of Defence iDEX framework.",
  },
  {
    program: "Seva First & DRDO Trials",
    ceiling: "Field Validation",
    partnerContext:
      "Targeting Surveillance & Protection tracks and Armed Forces sub-zero field evaluations.",
  },
] as const;
