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
    recovery: "Reusable runway recovery",
  },
  {
    platform: "Stratos Balloon Rig",
    altitude: "20-35 km (-60C, < 1% atm)",
    duration: "Hours to weeks",
    payloadClass: "100-350 kg class",
    costBenchmark: "< $35k industry benchmark",
    recovery: "100% parachute recovery",
    highlight: true,
  },
  {
    platform: "LEO Satellites",
    altitude: "400-800 km",
    duration: "5-10 min / pass",
    payloadClass: "Dedicated / Rideshare",
    costBenchmark: "$3M-$15M",
    recovery: "Destructive atmospheric burn-up",
  },
] as const;

export const BALLOON_ROADMAP_STAGES: readonly BalloonRoadmapStage[] = [
  {
    stageCode: "STAGE 01",
    title: "TIFR Hyderabad Corridor Validation (STRATOS-DUAL)",
    altitude: "25-35 km",
    summary:
      "Qualify 0 W enclosures at -60C and < 1% sea-level pressure along the Hyderabad near-equatorial corridor anchored by TIFR National Balloon Facility (est. 1961), with 100% parachute recovery for post-flight microstructural PCM/lattice audits.",
    benchmarkNote:
      "TIFR NBF operates up to 740,000 m3 balloons (~1,000 kg payload / 2,500 kg lift) to 40-51.83 km across Vikarabad recovery zones, validated by Dhruva Space, Halo Space (800 kg test), Serendipity Space, and Red Balloon Aerospace.",
    verification: "DESIGN_TARGET",
  },
  {
    stageCode: "STAGE 02",
    title: "Commercial Ultra-Light Payload Hosting",
    altitude: "20-35 km",
    summary:
      "Provide Indian NewSpace teams and university labs with low-mass passive thermal bays (up to 60% target thermal battery weight reduction) for Beyond-5G telecom relays, quantum communication nodes, and pre-orbital CubeSat avionics.",
    benchmarkNote:
      "Builds directly on India's 400+ space startups and $205M Hyderabad space-tech investment corridor.",
    verification: "DESIGN_TARGET",
  },
  {
    stageCode: "STAGE 03",
    title: "Enabling Rockoon (Balloon-to-Orbit) Vehicles",
    altitude: "21-35 km Ignition",
    summary:
      "Protect upper-stage guidance avionics, batteries, and temperature-sensitive hybrid/liquid oxidizer manifolds during multi-hour sub-zero climbs at 0 W pre-ignition battery drain before rocket ignition above 99.9% of Earth's atmosphere.",
    benchmarkNote:
      "Rockoon peers (B2Space 21+ km test targeting 35 km / 200 kg LEO, Leo Aerospace, Zero 2 Infinity Bloostar) cut max-Q to 1/10th (AIAA) and target up to 70% propellant savings, while N2O oxidizer drops to 0.7 MPa saturation pressure at 20 km cold.",
    verification: "DESIGN_TARGET",
  },
  {
    stageCode: "STAGE 04",
    title: "Long-Endurance Aerostats & Biopharma Cold-Chain",
    altitude: "1-20 km & Terrestrial",
    summary:
      "Scale modular stratified PCM-lattice panels onto tethered border surveillance aerostats and sealed vacuum-resilient containers for biologics and vaccines across off-grid networks.",
    benchmarkNote:
      "Multi-day cycling leverages the conceptual STRATOS-BREATHE bimetallic louver architecture.",
    verification: "CONCEPTUAL_UNVALIDATED",
  },
] as const;

export const TIFR_CORRIDOR_FACTS = [
  { label: "Established", value: "1961 (Geomagnetic Equator)" },
  { label: "Max Balloon Volume", value: "740,000 m3 (Zero/Super-Pressure)" },
  { label: "Payload / Gross Lift", value: "~1,000 kg / 2,500 kg" },
  { label: "Peak Envelope", value: "40-42 km (up to 51.83 km)" },
  { label: "Recovery Corridor", value: "~100% Telangana / Vikarabad" },
] as const;
