import type {
  BalloonRoadmapStage,
  PlatformComparisonRow,
} from "@/types/aerospace";

export const PLATFORM_COMPARISON_ROWS: readonly PlatformComparisonRow[] = [
  {
    platform: "HALE Drones",
    altitude: "12-18 km",
    duration: "24-48 hrs",
    payloadClass: "20-60 kg",
    costBenchmark: "$250k-$500k / mission",
    recovery: "Runway landing",
  },
  {
    platform: "Stratos Balloon Rig",
    altitude: "20-35 km (-60C, < 1% atm)",
    duration: "Hours to weeks",
    payloadClass: "100-350 kg class",
    costBenchmark: "< $35k benchmark",
    recovery: "100% parachute recovery",
    highlight: true,
  },
  {
    platform: "LEO Satellites",
    altitude: "400-800 km",
    duration: "5-10 min / pass",
    payloadClass: "Dedicated / Rideshare",
    costBenchmark: "$3M-$15M",
    recovery: "Destructive re-entry",
  },
] as const;

export const BALLOON_ROADMAP_STAGES: readonly BalloonRoadmapStage[] = [
  {
    stageCode: "Stage 1",
    title: "TIFR Hyderabad Corridor Qualification (STRATOS-DUAL)",
    altitude: "25-35 km",
    summary:
      "Validate 0 W containment at -60C (< 1% atm) in Hyderabad's near-equatorial corridor anchored by TIFR NBF (est. 1961) with 100% parachute recovery.",
    benchmarkNote:
      "TIFR NBF flies up to 740,000 m3 balloons (~1,000 kg payload) to 40-51.83 km; regional corridor used by Dhruva Space, Halo Space, and Red Balloon Aerospace.",
    verification: "DESIGN_TARGET",
  },
  {
    stageCode: "Stage 2",
    title: "Ultra-Light Near-Space Payload Hosting",
    altitude: "20-35 km",
    summary:
      "Supply Indian NewSpace teams and research labs with low-mass passive thermal bays for Beyond-5G relays, quantum nodes, and pre-orbital CubeSat avionics.",
    benchmarkNote:
      "Backed by India's 400+ space startups and Hyderabad's $205M NewSpace cluster.",
    verification: "DESIGN_TARGET",
  },
  {
    stageCode: "Stage 3",
    title: "Rockoon (Balloon-to-Orbit) Thermal Protection",
    altitude: "21-35 km Ignition",
    summary:
      "Protect upper-stage guidance avionics and N2O hybrid oxidizer manifolds (0.7 MPa saturation at 20 km cold) across multi-hour balloon ascents.",
    benchmarkNote:
      "Balloon launch above 99.9% of atmosphere cuts max-Q to 1/10th (AIAA) and targets up to 70% propellant mass savings.",
    verification: "DESIGN_TARGET",
  },
  {
    stageCode: "Stage 4",
    title: "Aerostats & Off-Grid Biopharma Carriers",
    altitude: "1-20 km & Terrestrial",
    summary:
      "Extend sealed stratified PCM-lattice panels to tethered border surveillance aerostats and vacuum-resilient vaccine transport containers.",
    benchmarkNote:
      "Multi-day cycling relies on the conceptual STRATOS-BREATHE bimetallic louver architecture.",
    verification: "CONCEPTUAL_UNVALIDATED",
  },
] as const;

export const TIFR_CORRIDOR_FACTS = [
  { label: "Established", value: "1961 (Geomagnetic Equator)" },
  { label: "Max Balloon Volume", value: "740,000 m3" },
  { label: "Payload / Lift", value: "~1,000 kg / 2,500 kg" },
  { label: "Peak Altitude", value: "40-42 km (51.83 km record)" },
  { label: "Recovery Corridor", value: "~100% Vikarabad / Telangana" },
] as const;
