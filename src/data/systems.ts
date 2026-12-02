import type {
  CutawayMode,
  DualSpecRow,
  SystemPillar,
  ThermalLayer,
} from "@/types/aerospace";

export const SYSTEM_PILLARS: readonly SystemPillar[] = [
  {
    id: "STRATOS-1.5U",
    title: "Modular Payload Chassis",
    subtitle: "100 x 100 x 150 mm · 1.5U Form Factor",
    summary:
      "Drop-in 1.5U avionics and CubeSat housing protecting a 48 x 48 x 98 mm payload bay behind a depressurization-tolerant composite shell.",
    specs: [
      "100 x 100 x 150 mm external envelope (3/4 cutaway, 6/8 mm steps)",
      "48 x 48 x 98 mm protected avionics cavity",
      "Fits 2S2P Li-ion packs, OBC stacks, TT&C RF boards & Nadir optics",
      "Depressurization-tolerant composite impact shell",
    ],
    verification: "CAD_ARCHITECTURE",
  },
  {
    id: "TPMS-GYROID",
    title: "Conductive Metamaterial Core",
    subtitle: "Al 3003 Honeycomb & DMLS TPMS Gyroid",
    summary:
      "Progresses from Aluminum 3003 honeycomb (k > 150 W/m·K) and compressed graphite (> 3.5 W/m·K) to DMLS AlSi10Mg TPMS Gyroid infiltrated with latent PCM.",
    specs: [
      "12.0 mm TPMS cell · 24.0% solid Al · 76.0% open porosity",
      "813k triangular CAD mesh (k > 150 W/m·K)",
      "Alkane/ester PCM (12-24C, ~18C plateau, 185-220 kJ/kg)",
      "Hermetic welded Al canisters + 8-12% expansion bellows",
    ],
    verification: "PROVISIONAL_SPEC",
    secondaryVerification: "CAD_ARCHITECTURE",
  },
  {
    id: "STRATOS-DUAL",
    title: "Stratospheric Validation Rig",
    subtitle: "Dual-Zone Ascent Comparison",
    summary:
      "Pairs the insulated 1.5U chamber against an external boom holding an uninsulated raw PCM control block to measure empirical flight ΔT.",
    specs: [
      "Arduino multi-channel thermocouple logger",
      "SPOT Trace satellite GPS telemetry",
      "HD / IZI ONE 5K onboard documentation camera",
      "Compares flash-frozen PCM vs regulated core",
    ],
    verification: "DESIGN_TARGET",
  },
  {
    id: "STRATOS-BREATHE",
    title: "Multi-Day Bimetallic Louvers",
    subtitle: "Conceptual Passive Thermal Venting",
    summary:
      "Concept-stage bimetallic vents that curl open under daytime electronics heat to re-freeze PCM against -60C ambient air and close at dusk.",
    specs: [
      "Addresses multi-day enthalpy saturation (> 2-6 hours)",
      "Zero motors, solenoids, or active sensor loops",
      "Targets 90-day solar HAPS thermal reset cycling",
      "Conceptual architecture only (not yet bench-prototyped)",
    ],
    verification: "CONCEPTUAL_UNVALIDATED",
  },
] as const;

export const THERMAL_LAYERS: readonly ThermalLayer[] = [
  {
    id: "A",
    code: "Layer A",
    name: "Outer Radiant & IR Reflector",
    provisionalSpec: "Metallized polyimide/BOPET reflector (emissivity < 0.05 vs 4 K sky)",
    cadSpec: "External radiant foil skin bonded over composite housing",
    role: "Suppresses radiative cooling to 4 K deep sky and solar load spikes.",
    telemetryHighlight: "ε < 0.05",
    verification: "PROVISIONAL_SPEC",
  },
  {
    id: "B",
    code: "Layer B",
    name: "Composite & Aerogel Shell",
    provisionalSpec: "Silica aerogel/PIR foam (k < 0.022 W/(m·K)) + composite skin",
    cadSpec: "12.0 mm shell: 0.8 mm composite, 8.2 mm EPE foam, 3.0 mm aerogel",
    role: "Limits conductive heat leak at < 10 hPa and cushions recovery impact.",
    telemetryHighlight: "k < 0.022 W/(m·K)",
    verification: "CAD_ARCHITECTURE",
  },
  {
    id: "C",
    code: "Layer C",
    name: "TPMS Lattice & Latent PCM",
    provisionalSpec: "Al 3003 honeycomb (k > 150 W/m·K) + 185-220 kJ/kg PCM + bellows",
    cadSpec: "Al 3003 / AlSi10Mg TPMS Gyroid (12.0 mm cell, 76.0% porosity, 220 kJ/kg)",
    role: "Eliminates raw PCM insulation crust (~0.2 W/m·K) via 3D metallic conduction.",
    telemetryHighlight: "220 kJ/kg · 76% open",
    verification: "PROVISIONAL_SPEC",
  },
  {
    id: "D",
    code: "Layer D",
    name: "Inner Conduction Busbars",
    provisionalSpec: "Al 6061-T6 / oxygen-free Cu brackets + non-silicone TIM",
    cadSpec: "2.0 mm Al distribution plate + Cu pads inside 48 x 48 x 98 mm bay",
    role: "Routes stored latent heat directly to Li-ion packs, OBC, and optics (0-35C).",
    telemetryHighlight: "0-35C Core",
    verification: "CAD_ARCHITECTURE",
  },
] as const;

export const CUTAWAY_MODES: readonly CutawayMode[] = [
  {
    id: "ascent",
    label: "Mode 1: Ascent Charging",
    thermalWindow: "+15C to +30C Endothermic Melt",
    description:
      "Electronics heat spreads through the 2.0 mm Al/Cu skeleton into the TPMS lattice, melting 18C PCM below 35C.",
    activePowerDraw: "0 W",
    verification: "PROVISIONAL_SPEC",
    heatDirection: "inward-charge",
  },
  {
    id: "cold-soak",
    label: "Mode 2: Stratospheric Cold-Soak",
    thermalWindow: "-60C Ambient · Exothermic Release",
    description:
      "At 20-35 km (< 10 hPa), outer Layers A/B limit heat leak while TPMS releases 220 kJ/kg crystallization enthalpy to hold 5-25C.",
    activePowerDraw: "0 W",
    verification: "PROVISIONAL_SPEC",
    heatDirection: "inward-release",
  },
  {
    id: "breathe",
    label: "Mode 3: Multi-Day Breathe",
    thermalWindow: "Conceptual Bimetallic Venting",
    description:
      "Concept-stage passive louvers curl open during daytime solar/compute spikes to re-freeze PCM against -60C air, closing at dusk.",
    activePowerDraw: "0 W Passive",
    verification: "CONCEPTUAL_UNVALIDATED",
    heatDirection: "radial-vent",
  },
] as const;

export const DUAL_SPEC_COMPARISON: readonly DualSpecRow[] = [
  {
    subsystem: "Chassis Envelope",
    provisionalHoneycomb: "Concentric housing rated for 4-hour nominal cold-soak profile",
    additiveTpmsCad: "100 x 100 x 150 mm (1.5U); 48 x 48 x 98 mm inner bay",
    engineeringRole: "Protects 2S2P Li-ion pack, OBC stack, RF board, and optics.",
    verification: "CAD_ARCHITECTURE",
  },
  {
    subsystem: "Ambient Boundary",
    provisionalHoneycomb: "11-35 km; -50C to -75C (-60C design point); < 10 hPa pressure",
    additiveTpmsCad: "-60C ambient cold-soak target",
    engineeringRole: "Prevents Li-ion cold impedance spikes with zero active heaters.",
    verification: "PROVISIONAL_SPEC",
  },
  {
    subsystem: "Layer 1: Outer Shell",
    provisionalHoneycomb: "Polyimide/BOPET reflector (ε < 0.05) + aerogel/PIR (< 0.022 W/(m·K))",
    additiveTpmsCad: "12.0 mm composite/EPE/aerogel stack",
    engineeringRole: "Suppresses radiative loss to 4 K sky and parachute impact shock.",
    verification: "CAD_ARCHITECTURE",
  },
  {
    subsystem: "Layer 2: Conductive Matrix",
    provisionalHoneycomb: "Al 3003 honeycomb (k > 150 W/m·K) or open Al foam / graphite",
    additiveTpmsCad: "DMLS AlSi10Mg TPMS Gyroid (12.0 mm, 24% solid, 76% porous)",
    engineeringRole: "Bypasses ~0.2 W/m·K raw PCM insulation without 120-deg stagnation.",
    verification: "PROVISIONAL_SPEC",
  },
  {
    subsystem: "Layer 3: Latent PCM Core",
    provisionalHoneycomb: "Alkane/ester PCM (12-24C, 185-220 kJ/kg) + 8-12% expansion bellows",
    additiveTpmsCad: "220 kJ/kg paraffin PCM infiltrated through TPMS pores",
    engineeringRole: "Buffers ascent heat below 35C and releases latent warmth at float.",
    verification: "PROVISIONAL_SPEC",
  },
  {
    subsystem: "Layer 4: Inner Skeleton",
    provisionalHoneycomb: "Al 6061-T6 / Cu brackets + non-silicone TIM (0-35C core)",
    additiveTpmsCad: "2.0 mm Al distribution plate + Cu grounding pads",
    engineeringRole: "Transfers crystallization warmth evenly to battery and processor buses.",
    verification: "CAD_ARCHITECTURE",
  },
  {
    subsystem: "Multi-Day Cycling Concept",
    provisionalHoneycomb: "Single-cycle enthalpy saturation above 2-6 hour cold soak",
    additiveTpmsCad: "STRATOS-BREATHE bimetallic louvers",
    engineeringRole: "Conceptual passive re-freezing vent cycle for 90-day solar HAPS.",
    verification: "CONCEPTUAL_UNVALIDATED",
  },
  {
    subsystem: "Flight Validation Rig",
    provisionalHoneycomb: "Protected core vs external boom raw PCM + Arduino/SPOT/HD logging",
    additiveTpmsCad: "STRATOS-DUAL bimodal sounding testbed",
    engineeringRole: "Captures flash-freeze control curve vs regulated payload core ΔT.",
    verification: "DESIGN_TARGET",
  },
] as const;
