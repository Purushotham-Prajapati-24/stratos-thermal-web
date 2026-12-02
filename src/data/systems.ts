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
    subtitle: "100 x 100 x 150 mm Outer Envelope",
    summary:
      "Drop-in 1.5U CubeSat and tactical UAV avionics housing featuring a 48 x 48 x 98 mm protected inner bay (3/4 cutaway, 6/8 mm structural steps).",
    specs: [
      "Outer Envelope: 100 x 100 x 150 mm (1.5U)",
      "Inner Bay: 48 x 48 x 98 mm protected volume",
      "Integrates 2S2P Li-ion pack, OBC stack, TT&C RF board & Nadir optics",
      "Depressurization-tolerant composite impact shell",
    ],
    verification: "CAD_ARCHITECTURE",
  },
  {
    id: "TPMS-GYROID",
    title: "Conductive Metamaterial Core",
    subtitle: "Al 3003 Honeycomb & DMLS TPMS Gyroid",
    summary:
      "Evolves from Aluminum 3003 honeycomb (k > 150 W/m·K) and metal foam/expanded graphite (> 3.5 W/m·K) to DMLS AlSi10Mg TPMS Sheet Gyroid impregnated with organic PCM.",
    specs: [
      "TPMS Cell: 12.0 mm unit, 24.0% solid Al, 76.0% open porosity",
      "Mesh Resolution: 813k triangular mesh (k > 150 W/m·K)",
      "Latent Core: Alkane/ester PCM, 12-24C (~18C), 185-220 kJ/kg",
      "Hermetic welded Al canisters + bellows for 8-12% expansion",
    ],
    verification: "PROVISIONAL_SPEC",
    secondaryVerification: "CAD_ARCHITECTURE",
  },
  {
    id: "STRATOS-DUAL",
    title: "Stratospheric Boom Validation Rig",
    subtitle: "Dual-Zone Empirical Flight Delta",
    summary:
      "Pairs the stabilized Stratos enclosure against an external boom carrying an identical uninsulated raw PCM block to record live ΔT during ascent and float.",
    specs: [
      "Arduino multi-channel thermocouple data logger",
      "SPOT Trace satellite GPS tracking",
      "HD / IZI ONE 5K onboard flight documentation camera",
      "Measures flash-freeze control curve vs regulated core",
    ],
    verification: "DESIGN_TARGET",
  },
  {
    id: "STRATOS-BREATHE",
    title: "Multi-Day Dynamic Louvers",
    subtitle: "Passive Bimetallic Thermal Venting",
    summary:
      "Conceptual electric-free bimetallic louvers designed to curl open under daytime electronics and solar load, venting heat to -60C air to re-freeze PCM before closing at dusk.",
    specs: [
      "Addresses multi-day enthalpy saturation beyond 2-6 hour cold soak",
      "Zero motors, zero solenoids, zero active sensor loops",
      "Targets 90-day solar HAPS thermal reset cycle",
      "Not yet bench-prototyped; flagged strictly as conceptual",
    ],
    verification: "CONCEPTUAL_UNVALIDATED",
  },
] as const;

export const THERMAL_LAYERS: readonly ThermalLayer[] = [
  {
    id: "A",
    code: "LAYER A / 01",
    name: "Outer Radiant & IR Reflector",
    provisionalSpec:
      "Metallized polyimide / BOPET infrared reflector (emissivity < 0.05 vs 4 K black-sky sink)",
    cadSpec: "External radiant foil skin bonded over composite shell",
    role: "Blocks radiative cooling to 4 K deep sky and limits solar absorption spikes.",
    telemetryHighlight: "ε < 0.05 vs 4 K Sink",
    verification: "PROVISIONAL_SPEC",
  },
  {
    id: "B",
    code: "LAYER B / 02",
    name: "Stratified Composite & Aerogel Shell",
    provisionalSpec:
      "Silica aerogel / PIR foam (k < 0.022 W/(m·K)) or EPE foam + composite impact shell",
    cadSpec:
      "12.0 mm outer shell: 0.8 mm composite skin + 8.2 mm EPE foam + 3.0 mm aerogel blanket",
    role: "Depressurization-tolerant barrier suppressing conductive loss and absorbing parachute shock.",
    telemetryHighlight: "12.0 mm | k < 0.022 W/(m·K)",
    verification: "CAD_ARCHITECTURE",
  },
  {
    id: "C",
    code: "LAYER C / 03",
    name: "TPMS Gyroid Lattice & Latent PCM Core",
    provisionalSpec:
      "Al 3003 honeycomb (k > 150 W/m·K) + alkane/ester PCM (12-24C, >= 185 to 220 kJ/kg) + expansion bellows (8-12%)",
    cadSpec:
      "Al 3003 / AlSi10Mg TPMS Sheet Gyroid (12.0 mm cell, 24.0% solid, 76.0% open porosity, 220 kJ/kg PCM)",
    role: "Eliminates 120-deg hex corner stagnation and bypasses raw PCM ~0.2 W/m·K insulation bottleneck.",
    telemetryHighlight: "220 kJ/kg | 76.0% Porosity",
    verification: "PROVISIONAL_SPEC",
  },
  {
    id: "D",
    code: "LAYER D / 04",
    name: "Inner Conduction Skeleton & Busbars",
    provisionalSpec:
      "Al 6061-T6 or oxygen-free Cu brackets + non-silicone TIM holding core 0-35C (5-25C float)",
    cadSpec:
      "2.0 mm inner Al distribution plate with Cu thermal grounding pads inside 48 x 48 x 98 mm bay",
    role: "Routes exothermic latent enthalpy directly into 2S2P Li-ion cells, OBC, and optics.",
    telemetryHighlight: "0-35C Core (5-25C Float)",
    verification: "CAD_ARCHITECTURE",
  },
] as const;

export const CUTAWAY_MODES: readonly CutawayMode[] = [
  {
    id: "ascent",
    label: "Mode 1: Ascent Charging",
    thermalWindow: "+15C to +30C Endothermic Melt",
    description:
      "Pre-launch ground heat and ascent electronics dissipation flow outward through the 2.0 mm Al/Cu skeleton into the TPMS Gyroid lattice, melting the 18C-transition PCM below 35C without overheating avionics.",
    activePowerDraw: "0 W Active Heater",
    verification: "PROVISIONAL_SPEC",
    heatDirection: "inward-charge",
  },
  {
    id: "cold-soak",
    label: "Mode 2: Stratospheric Cold-Soak",
    thermalWindow: "-60C Ambient | 0 W Exothermic Release",
    description:
      "At 20-35 km (-60C, < 10 hPa), Layer A (< 0.05 emissivity) and Layer B (12.0 mm aerogel/EPE shell) throttle outward heat leak while the TPMS lattice conducts 220 kJ/kg crystallization enthalpy inward to maintain a 5-25C float window.",
    activePowerDraw: "0 W Active Heater",
    verification: "PROVISIONAL_SPEC",
    heatDirection: "inward-release",
  },
  {
    id: "breathe",
    label: "Mode 3: Multi-Day Breathe",
    thermalWindow: "Bimetallic Louvers (Day Vent / Night Seal)",
    description:
      "Conceptual electric-free bimetallic louvers curl open under excess daytime electronics and solar load to dump heat to -60C ambient air and re-freeze melted PCM, snapping shut at nightfall to prevent single-cycle saturation.",
    activePowerDraw: "0 W Passive Mechanical",
    verification: "CONCEPTUAL_UNVALIDATED",
    heatDirection: "radial-vent",
  },
] as const;

export const DUAL_SPEC_COMPARISON: readonly DualSpecRow[] = [
  {
    subsystem: "Form Factor & Envelope",
    provisionalHoneycomb:
      "Concentric aerospace payload housing (4-hour nominal flight profile)",
    additiveTpmsCad:
      "100 x 100 x 150 mm (1.5U) outer envelope; 48 x 48 x 98 mm inner bay (3/4 cutaway, 6/8 mm steps)",
    engineeringRole:
      "Drop-in modular enclosure housing 2S2P Li-ion pack, OBC stack, TT&C RF board with ADCs, and Nadir optics.",
    verification: "CAD_ARCHITECTURE",
  },
  {
    subsystem: "Environmental Envelope",
    provisionalHoneycomb:
      "11-20 km up to 35 km; -50C to -75C (-60C design point); < 10 hPa (< 1% sea level); > 90% convection drop",
    additiveTpmsCad: "Ambient Cold-Soak Boundary: -60C",
    engineeringRole:
      "Eliminates active resistive heating failure points where lithium batteries suffer impedance spikes.",
    verification: "PROVISIONAL_SPEC",
  },
  {
    subsystem: "Layer 1: Outer Radiant & Insulation",
    provisionalHoneycomb:
      "Metallized polyimide/BOPET IR reflector (emissivity < 0.05 vs 4 K sink) + silica aerogel/PIR (< 0.022 W/(m·K))",
    additiveTpmsCad:
      "12.0 mm outer shell: 0.8 mm composite skin, 8.2 mm EPE foam, 3.0 mm aerogel blanket",
    engineeringRole:
      "Depressurization-tolerant barrier minimizing radiative and conductive heat loss while absorbing landing shock.",
    verification: "CAD_ARCHITECTURE",
  },
  {
    subsystem: "Layer 2: Conductive Metallic Matrix",
    provisionalHoneycomb:
      "Aluminum 3003 Honeycomb (k > 150 W/m·K), or open-cell Al foam / compressed expanded graphite (> 3.5 W/m·K)",
    additiveTpmsCad:
      "Al 3003 / AlSi10Mg TPMS Sheet Gyroid (12.0 mm cell, 24.0% solid Al, 76.0% open porosity, 813k triangular mesh)",
    engineeringRole:
      "Bypasses raw PCM insulation (k ≈ 0.2 W/m·K); TPMS eliminates 120-deg hex corner stagnation and boosts 3D conduction.",
    verification: "PROVISIONAL_SPEC",
  },
  {
    subsystem: "Layer 3: Latent Heat Core (PCM)",
    provisionalHoneycomb:
      "Linear alkane hydrocarbon or bio-based ester PCM; 12-24C (~18C); >= 185 to 200-220 kJ/kg; welded Al canister + bellows (8-12%)",
    additiveTpmsCad:
      "Macro-infiltrated paraffin PCM (220 kJ/kg) inside 76.0% open gyroid pores",
    engineeringRole:
      "Absorbs pre-launch/ascent waste heat below 35C and releases exothermic latent heat over stratospheric float.",
    verification: "PROVISIONAL_SPEC",
  },
  {
    subsystem: "Layer 4: Inner Conduction Skeleton",
    provisionalHoneycomb:
      "Al 6061-T6 or oxygen-free Cu brackets + non-silicone TIM maintaining core 0-35C (5-25C float)",
    additiveTpmsCad:
      "2.0 mm inner Al distribution plate with Cu thermal grounding pads",
    engineeringRole:
      "Routes latent heat inward directly to avionics and battery busbars.",
    verification: "CAD_ARCHITECTURE",
  },
  {
    subsystem: "Multi-Day Saturation Concept",
    provisionalHoneycomb:
      "Conceptual limitation noted for > 2-6 hour cold soak vs enthalpy depletion",
    additiveTpmsCad:
      "Passive Bimetallic Louvers (STRATOS-BREATHE concept)",
    engineeringRole:
      "Conceptual mechanism: electric-free louvers vent daytime excess heat to -60C air to re-freeze PCM, closing at nightfall.",
    verification: "CONCEPTUAL_UNVALIDATED",
  },
  {
    subsystem: "Dual-Zone Validation Rig",
    provisionalHoneycomb:
      "Insulated chamber vs external boom uninsulated raw PCM block + Arduino logger + SPOT Trace + HD camera",
    additiveTpmsCad: "Integrated STRATOS-DUAL flight test platform",
    engineeringRole:
      "Measures flash-freeze curve of unprotected PCM vs stabilized core to establish empirical ΔT.",
    verification: "DESIGN_TARGET",
  },
] as const;
