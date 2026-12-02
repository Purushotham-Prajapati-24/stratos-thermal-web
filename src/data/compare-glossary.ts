import type { VerificationLevel } from "@/types/aerospace";

export interface ArchitectureComparisonBlock {
  readonly id: string;
  readonly heading: string;
  readonly queryTarget: string;
  readonly winnerSummary: string;
  readonly chooseStratosWhen: readonly string[];
  readonly chooseBaselineWhen: readonly string[];
  readonly verification: VerificationLevel;
}

export interface GlossaryEntry {
  readonly id: string;
  readonly term: string;
  readonly category: string;
  readonly shortDefinition: string;
  readonly engineeringDetail: string;
  readonly relatedRoute: string;
  readonly relatedLabel: string;
  readonly verification: VerificationLevel;
}

export const HEAD_TO_HEAD_COMPARISONS: readonly ArchitectureComparisonBlock[] = [
  {
    id: "passive-pcm-vs-kapton",
    heading: "Stratos TPMS-PCM vs. Active Kapton & PTC Patch Heaters",
    queryTarget: "Passive PCM shielding vs electric battery heaters",
    winnerSummary:
      "Stratos passive containment eliminates continuous 10-60 W electrical draw and heater relay single-point failure risks for 2-8 hour cold-soak profiles, while active resistive heaters remain suited for multi-day missions with continuous surplus bus power.",
    chooseStratosWhen: [
      "Flight battery reserves are mass- or endurance-constrained (Himalayan UAVs, CubeSat 35-min eclipses).",
      "Zero single-point heater thermostat or wiring faults are permitted during mission critical ascent.",
      "Operating cold-soak window falls inside 2-8 hour single-cycle enthalpy buffering [Provisional Spec].",
    ],
    chooseBaselineWhen: [
      "Platform carries abundant continuous solar or generator power surplus (> 60 W thermal budget).",
      "Multi-week continuous positive heat injection is required without conceptual bimetallic louvers.",
    ],
    verification: "PROVISIONAL_SPEC",
  },
  {
    id: "tpms-gyroid-vs-honeycomb",
    heading: "DMLS TPMS Sheet Gyroid vs. Conventional Al 3003 Honeycomb",
    queryTarget: "TPMS Sheet Gyroid vs hexagonal honeycomb PCM heat sink",
    winnerSummary:
      "Both use high-conductivity aluminum (k > 150 W/m*K) to bypass raw paraffin PCM insulation (~0.2 W/m*K). Hexagonal Al 3003 honeycomb excels for cost-sensitive flat panels, whereas DMLS AlSi10Mg TPMS Sheet Gyroid eliminates 120-degree corner stagnation in compact 3D 1.5U bays.",
    chooseStratosWhen: [
      "Uniform 3D radial and axial heat distribution is needed inside a compact 48 x 48 x 98 mm cavity [CAD Architecture].",
      "Eliminating stagnant PCM corners and maximizing surface-area-to-volume contact at 76.0% porosity matters.",
    ],
    chooseBaselineWhen: [
      "Planar 1D conduction through flat sandwich panels meets thermal uniformity requirements at lower unit tooling cost [Provisional Spec].",
    ],
    verification: "CAD_ARCHITECTURE",
  },
  {
    id: "balloon-vs-leo",
    heading: "TIFR Hyderabad Stratospheric Balloon Rig vs. LEO Satellite Launch",
    queryTarget: "Stratospheric balloon testing vs CubeSat LEO thermal qualification",
    winnerSummary:
      "Sounding balloons along TIFR Hyderabad's 25-35 km corridor reproduce sub-zero rarefied cold (-60C, < 1% atm) at under $35k industry benchmark with 100% parachute recovery, versus $3M-$15M destructive LEO orbital qualification.",
    chooseStratosWhen: [
      "Teams need metallurgical post-flight inspection of DMLS TPMS canisters, bellows, and PCM integrity [Design Target].",
      "Early TRL 3-5 validation requires rapid hardware iteration before committing to orbital rideshare budgets.",
    ],
    chooseBaselineWhen: [
      "Full orbital radiation dose (TID), atomic oxygen, and 90-minute eclipse cycling over months are mandatory.",
    ],
    verification: "DESIGN_TARGET",
  },
] as const;

export const ENGINEERING_GLOSSARY_ENTRIES: readonly GlossaryEntry[] = [
  {
    id: "stratos-1-5u",
    term: "STRATOS-1.5U Modular Payload Chassis",
    category: "Hardware Envelope",
    shortDefinition:
      "A drop-in 100 x 100 x 150 mm (1.5U) aerospace thermal containment housing enclosing a 48 x 48 x 98 mm electronics cavity.",
    engineeringDetail:
      "Accommodates 2S2P Li-ion battery packs, onboard computers (OBC), TT&C RF transceivers with ADCs, and Nadir optics behind a depressurization-tolerant shell.",
    relatedRoute: "/technology",
    relatedLabel: "Inspect 1.5U CAD Architecture",
    verification: "CAD_ARCHITECTURE",
  },
  {
    id: "tpms-sheet-gyroid",
    term: "TPMS Sheet Gyroid Conductive Lattice",
    category: "Metamaterial Core",
    shortDefinition:
      "A Triply Periodic Minimal Surface aluminum lattice (12.0 mm cell, 24.0% solid, 76.0% open porosity, 813k CAD mesh) infiltrated with latent PCM.",
    engineeringDetail:
      "Additive DMLS AlSi10Mg geometry builds continuous 3D metallic thermal bridges (k > 150 W/m*K) that eliminate stagnant corners present in 120-degree hex honeycomb.",
    relatedRoute: "/technology",
    relatedLabel: "Compare Honeycomb vs TPMS",
    verification: "CAD_ARCHITECTURE",
  },
  {
    id: "latent-pcm-shielding",
    term: "Latent Phase Change Material (PCM) Shielding",
    category: "Thermal Storage",
    shortDefinition:
      "Isothermal enthalpy storage using alkane or ester organic media (12-24C transition, ~18C plateau, 185-220 kJ/kg latent heat) inside hermetic canisters.",
    engineeringDetail:
      "Raw unassisted PCM (~0.2 W/m*K) freezes into an insulating crust at < 10 hPa; pairing PCM with 8-12% expansion bellows and metallic TPMS keeps crystallization heat flowing inward.",
    relatedRoute: "/validation",
    relatedLabel: "View MATLAB 58.0 s Melt Dataset",
    verification: "PROVISIONAL_SPEC",
  },
  {
    id: "cold-soak-impedance",
    term: "Cold-Soak Impedance Collapse",
    category: "Failure Physics",
    shortDefinition:
      "Sharp sub-zero increase in lithium-ion electrolyte resistance below 0C causing rapid terminal voltage sag under tactical flight loads.",
    engineeringDetail:
      "In Ladakh and Siachen UAV sorties, battery voltage collapse triggers early 35% low-battery warnings and mandatory 40% return-to-base aborts unless cells stay within 0-35C.",
    relatedRoute: "/defense",
    relatedLabel: "Run Heater Trade-Off Sandbox",
    verification: "PROVISIONAL_SPEC",
  },
  {
    id: "stratos-dual",
    term: "STRATOS-DUAL Sounding Validation Rig",
    category: "Flight Testing",
    shortDefinition:
      "A dual-zone TIFR Hyderabad stratospheric balloon testbed comparing a shielded 1.5U enclosure against an external uninsulated raw PCM boom.",
    engineeringDetail:
      "Instrumented with multi-channel Arduino thermocouples, SPOT Trace satellite GPS telemetry, and HD / IZI ONE 5K video to record empirical ascent and float delta-T at 25-35 km.",
    relatedRoute: "/balloon-scope",
    relatedLabel: "Explore TIFR Corridor Roadmap",
    verification: "DESIGN_TARGET",
  },
  {
    id: "stratos-breathe",
    term: "STRATOS-BREATHE Bimetallic Louvers",
    category: "Conceptual Subsystem",
    shortDefinition:
      "A conceptual passive bimetallic thermal louver mechanism designed to open under daytime solar/compute heat and re-freeze PCM against -60C ambient air.",
    engineeringDetail:
      "Explicitly flagged Conceptual (unvalidated) pending benchtop prototyping; targets 90-day solar HAPS cycling without motors, solenoids, or active feedback electronics.",
    relatedRoute: "/technology",
    relatedLabel: "Inspect Mode 3 Cutaway State",
    verification: "CONCEPTUAL_UNVALIDATED",
  },
  {
    id: "rockoon-thermal-control",
    term: "Rockoon Balloon-to-Orbit Thermal Protection",
    category: "Launch Infrastructure",
    shortDefinition:
      "Zero-power pre-ignition thermal stabilization for rocket stages lofted by stratospheric balloons to 21-35 km prior to ignition.",
    engineeringDetail:
      "Ascending above > 99.9% of atmosphere reduces max dynamic pressure to 1/10th (AIAA benchmark) while protecting guidance avionics and N2O hybrid oxidizers (0.7 MPa at 20 km).",
    relatedRoute: "/balloon-scope",
    relatedLabel: "View Stage 3 Rockoon Scope",
    verification: "DESIGN_TARGET",
  },
] as const;
