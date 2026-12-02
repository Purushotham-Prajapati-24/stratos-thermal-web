import type { DefenseUseCase, MissionProfilePreset } from "@/types/aerospace";

export const DEFENSE_USE_CASES: readonly DefenseUseCase[] = [
  {
    id: "himalayan-uav",
    code: "DEF-01",
    title: "Himalayan & Frontier Tactical UAVs",
    operationalContext:
      "Along high-altitude Ladakh and Siachen Glacier sectors, severe cold and mountain winds degrade drone lithium reserves, driving operational rules that trigger critical low-battery warnings at 35% and mandatory return-to-base at 40%.",
    passiveAdvantage:
      "Zero-power PCM-TPMS containment stabilizes Li-ion electrochemistry inside the 0-35C operational window without draining flight packs on electric heaters.",
    keyConstraint: "Operational Warning 35% / Mandatory RTB 40%",
    verification: "PROVISIONAL_SPEC",
  },
  {
    id: "haps-persistence",
    code: "DEF-02",
    title: "High-Altitude Pseudo-Satellites (HAPS)",
    operationalContext:
      "Following post-2017 Doklam surveillance mandates, India accelerated solar HAPS platforms (CSIR-NAL subscale 11-12 m wingspan < 22 kg for 8.5-11 hours; full-scale 30-37.05 m, 165 kg MTOW, 15 kg payload targeting 20-23 km and 90-day endurance).",
    passiveAdvantage:
      "Eliminating night-cycle resistive patch heater loads preserves finite propulsion energy across sub-zero 17-23 km stratospheric loiters.",
    keyConstraint: "20-23 km Nighttime Cold Soak | 90-Day Target",
    verification: "DESIGN_TARGET",
  },
  {
    id: "defense-cubesats",
    code: "DEF-03",
    title: "Defense CubeSats & LEO Constellations",
    operationalContext:
      "During 35-minute orbital eclipses, optical barrels, oscillator clocks, and 2S2P battery modules endure abrupt radiative cooling without atmospheric convection.",
    passiveAdvantage:
      "Drop-in 1.5U stratified core buffers cyclic eclipse transitions with zero heater circuit single-point failures.",
    keyConstraint: "35-Minute LEO Eclipse Transitions",
    verification: "CAD_ARCHITECTURE",
  },
  {
    id: "emergency-cold-chain",
    code: "DEF-04",
    title: "Defense & Emergency Biopharma Cold-Chain",
    operationalContext:
      "Remote border medical logistics and off-grid forward bases require vacuum-resilient isothermal carriers for blood plasma, vaccines, and biologics without field grid power.",
    passiveAdvantage:
      "Sealed PCM-lattice cassettes maintain stable phase-change plateau temperature across rapid elevation and pressure swings.",
    keyConstraint: "Zero-Power Isothermal Transit",
    verification: "DESIGN_TARGET",
  },
] as const;

export const MISSION_PROFILE_PRESETS: readonly MissionProfilePreset[] = [
  {
    id: "cubesat-1.5u",
    label: "1.5U Defense CubeSat",
    altitudeBand: "LEO / 35-min Eclipse Cycling",
    defaultDurationHours: 4,
    defaultHeaterWatts: 15,
    operationalNote:
      "Models auxiliary battery preservation across cyclic orbital shadow transits inside a 100 x 100 x 150 mm chassis.",
  },
  {
    id: "tactical-uav",
    label: "High-Altitude Tactical UAV",
    altitudeBand: "Ladakh / Siachen 5-8 km+ Cold Ops",
    defaultDurationHours: 3.5,
    defaultHeaterWatts: 30,
    operationalNote:
      "Estimates resistive heating reserve freed when avoiding continuous battery pack warming below -20C.",
  },
  {
    id: "solar-haps",
    label: "Solar Stratospheric HAPS",
    altitudeBand: "17-23 km Stratospheric Night Loiter",
    defaultDurationHours: 8,
    defaultHeaterWatts: 45,
    operationalNote:
      "Models overnight thermal battery energy conserved across multi-hour -60C stratospheric cold soak.",
  },
] as const;

export const IDEX_DEFENSE_PROGRAMS = [
  {
    program: "iDEX DISC / Open Challenge SPARK",
    ceiling: "Up to Rs 1.5 Cr",
    partnerContext:
      "Ministry of Defence iDEX via T-Hub Hyderabad (Rs 250 Cr commercial orders, Rs 55+ Cr SPARK grants across 80+ startups).",
  },
  {
    program: "iDEX Prime",
    ceiling: "Up to Rs 10 Cr",
    partnerContext:
      "Scale-up funding for ruggedized defense hardware, cold-weather UAV payloads, and dual-use aerospace qualification.",
  },
  {
    program: "ADITI Scheme",
    ceiling: "Up to Rs 25 Cr",
    partnerContext:
      "Acing Development of Innovative Technologies with iDEX for strategic critical technologies.",
  },
  {
    program: "Seva First & DRDO Trials",
    ceiling: "Field Validation Track",
    partnerContext:
      "Targets Surveillance and Protection tracks plus DRDO / Armed Forces cold-weather tactical UAV and space trials.",
  },
] as const;
