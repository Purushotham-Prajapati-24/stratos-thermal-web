import type { VerificationLevel } from "@/types/aerospace";

export type RoutePath =
  | "/"
  | "/technology"
  | "/cutaway"
  | "/defense"
  | "/balloon-scope"
  | "/validation"
  | "/compare"
  | "/glossary"
  | "/contact";

export const ALL_ROUTE_PATHS: readonly RoutePath[] = [
  "/",
  "/technology",
  "/cutaway",
  "/defense",
  "/balloon-scope",
  "/validation",
  "/compare",
  "/glossary",
  "/contact",
] as const;

export interface DefinedTermItem {
  readonly term: string;
  readonly definition: string;
}

export interface RelatedRouteLink {
  readonly href: RoutePath;
  readonly label: string;
}

export interface RouteSeoAeoSpec {
  readonly path: RoutePath;
  readonly pageName: string;
  readonly title: string;
  readonly description: string;
  readonly headline: string;
  readonly pageKind: "home" | "techArticle" | "contact";
  readonly keywords: readonly string[];
  readonly tldrQuestion: string;
  readonly tldrAnswer: string;
  readonly tldrTakeaways: readonly string[];
  readonly tldrVerification: VerificationLevel;
  readonly definitionTerm: string;
  readonly definitionSummary: string;
  readonly definedTerms: readonly DefinedTermItem[];
  readonly relatedRoutes: readonly RelatedRouteLink[];
  readonly listItems?: readonly { readonly name: string; readonly url?: string }[];
  readonly faqHeading: string;
  readonly includeHardwareModel?: boolean;
  readonly includeValidationDataset?: boolean;
}

export const ROUTE_AEO_SPECS: Record<RoutePath, RouteSeoAeoSpec> = {
  "/": {
    path: "/",
    pageName: "Overview",
    title: "Stratos Thermal | Zero-Power Aerospace Thermal Shielding",
    description:
      "Stratos Thermal builds zero-power passive thermal shielding for aerospace electronics using aluminum TPMS lattices and phase change material (PCM).",
    headline:
      "Stratos Thermal Zero-Power Thermal Shielding for Aerospace",
    pageKind: "home",
    keywords: [
      "Stratos Thermal Technologies",
      "zero-power passive thermal shielding",
      "TPMS sheet gyroid PCM enclosure",
      "STRATOS-1.5U CubeSat thermal housing",
      "stratospheric payload thermal protection",
      "Pranay Rao Mechanical Engineer",
      "VNR VJIET Hyderabad aerospace startup",
    ],
    tldrQuestion:
      "How does Stratos Thermal shield aerospace electronics at 0 W?",
    tldrAnswer:
      "Stratos Thermal enclosures pair a low-emissivity IR reflector, a 12.0 mm aerogel composite shell, and an Aluminum 3003 / AlSi10Mg TPMS Sheet Gyroid lattice infiltrated with 220 kJ/kg Phase Change Material (PCM). The core buffers electronics at 0-35C without drawing battery heater power across -50C to -75C cold soak.",
    tldrTakeaways: [
      "0 W active heater draw and -50C to -75C ambient boundary (< 10 hPa) [Provisional Spec].",
      "100 x 100 x 150 mm (1.5U) outer envelope protecting a 48 x 48 x 98 mm bay [CAD Architecture].",
      "99.7% PCM melted at t = 58.0 s (T_peak = 109.3C) in 20 mm transient model [MATLAB Model].",
    ],
    tldrVerification: "PROVISIONAL_SPEC",
    definitionTerm: "Passive TPMS-PCM Thermal Shielding",
    definitionSummary:
      "is defined as a zero-power containment architecture embedding high-conductivity metallic Triply Periodic Minimal Surfaces (k > 150 W/m*K) inside latent Phase Change Material so crystallization enthalpy transfers evenly to avionics at -60C without solid-crust insulation.",
    definedTerms: [
      {
        term: "Passive TPMS-PCM Thermal Shielding",
        definition:
          "A zero-power aerospace containment enclosure combining metallized IR shields, silica aerogel insulation, and an Aluminum 3003 / AlSi10Mg TPMS lattice filled with 220 kJ/kg Phase Change Material.",
      },
      {
        term: "STRATOS-1.5U",
        definition:
          "A 100 x 100 x 150 mm drop-in modular payload enclosure safeguarding a 48 x 48 x 98 mm electronics bay containing 2S2P Li-ion batteries, OBC stacks, RF transceivers, and optics.",
      },
    ],
    relatedRoutes: [
      { href: "/technology", label: "4-Layer TPMS & 1.5U CAD Specs" },
      { href: "/defense", label: "Himalayan UAV & HAPS Trade-Off" },
      { href: "/compare", label: "TPMS-PCM vs Kapton Heaters" },
      { href: "/validation", label: "MATLAB 58.0 s Melt Dataset & IP" },
    ],
    faqHeading: "Passive Thermal Shielding Questions",
    includeHardwareModel: true,
  },
  "/technology": {
    path: "/technology",
    pageName: "Technology",
    title: "4-Layer TPMS Gyroid & 1.5U Core Specs",
    description:
      "Inspect Stratos Thermal STRATOS-1.5U (100x100x150 mm), 12 mm aerogel shell, DMLS AlSi10Mg 76% porous TPMS gyroid, and 220 kJ/kg PCM.",
    headline:
      "4-Layer Stratified Containment and TPMS Sheet Gyroid Hardware Architecture",
    pageKind: "techArticle",
    keywords: [
      "Stratos Thermal STRATOS-1.5U specs",
      "TPMS sheet gyroid thermal conductivity",
      "DMLS AlSi10Mg lattice PCM",
      "1.5U CubeSat thermal enclosure CAD",
      "Aluminum 3003 honeycomb heat spreader",
      "silica aerogel composite shell",
      "STRATOS-BREATHE bimetallic louvers",
    ],
    tldrQuestion:
      "What are the four layers inside the STRATOS-1.5U passive thermal enclosure?",
    tldrAnswer:
      "STRATOS-1.5U integrates four concentric thermal layers: (A) metallized polyimide/BOPET IR reflector (< 0.05 emissivity), (B) 12.0 mm composite/EPE/silica aerogel shell (k < 0.022 W/(m*K)), (C) 76.0% porous Aluminum TPMS Sheet Gyroid infiltrated with 220 kJ/kg PCM, and (D) 2.0 mm Al/Cu inner conduction busbars.",
    tldrTakeaways: [
      "Layer C upgrades 1D Al 3003 honeycomb (k > 150 W/m*K) to continuous 3D DMLS AlSi10Mg TPMS gyroid geometry.",
      "Hermetic aluminum canisters include 8-12% expansion bellows for alkane/ester PCM volume change (12-24C transition).",
      "STRATOS-BREATHE bimetallic louvers for multi-day re-freezing are strictly flagged as Conceptual (unvalidated).",
    ],
    tldrVerification: "CAD_ARCHITECTURE",
    definitionTerm: "TPMS Sheet Gyroid",
    definitionSummary:
      "refers to a mathematically continuous Triply Periodic Minimal Surface lattice (12.0 mm unit cell, 24.0% solid AlSi10Mg, 76.0% open porosity, 813k triangular CAD mesh) that eliminates stagnant fluid pockets found in 120-degree hexagonal honeycomb.",
    definedTerms: [
      {
        term: "TPMS Sheet Gyroid",
        definition:
          "An additive DMLS AlSi10Mg conductive skeleton with 12.0 mm cell geometry and 76.0% open porosity engineered to bypass raw paraffin PCM low conductivity (~0.2 W/m*K).",
      },
      {
        term: "STRATOS-BREATHE",
        definition:
          "A conceptual-stage passive bimetallic louver mechanism designed to open under daytime electronics heat to re-freeze PCM against -60C ambient air on multi-day HAPS missions.",
      },
    ],
    relatedRoutes: [
      { href: "/compare", label: "TPMS Gyroid vs Al Honeycomb Comparison" },
      { href: "/validation", label: "MATLAB Transient Heat-Spread Run" },
      { href: "/glossary", label: "Aerospace Thermal Glossary" },
    ],
    listItems: [
      { name: "STRATOS-1.5U Modular Payload Chassis" },
      { name: "TPMS-GYROID Conductive Metamaterial Core" },
      { name: "STRATOS-DUAL Stratospheric Validation Rig" },
      { name: "STRATOS-BREATHE Multi-Day Bimetallic Louvers" },
    ],
    faqHeading: "Architecture & Materials FAQ",
    includeHardwareModel: true,
  },
  "/defense": {
    path: "/defense",
    pageName: "Defense & HAPS",
    title: "Himalayan UAV & HAPS Thermal Shielding",
    description:
      "Stratos Thermal 0 W passive protection for Ladakh UAVs, 17-23 km solar HAPS, LEO defense CubeSats, and MoD iDEX SPARK and ADITI pathways.",
    headline:
      "Zero-Power Sub-Zero Protection for Himalayan UAVs, Solar HAPS, and Defense CubeSats",
    pageKind: "techArticle",
    keywords: [
      "Stratos Thermal defense UAV thermal shielding",
      "Himalayan UAV battery thermal protection",
      "Ladakh Siachen drone cold weather battery",
      "solar HAPS 17-23 km thermal management",
      "iDEX SPARK defense aerospace Hyderabad",
      "CubeSat eclipse passive thermal control",
      "active Kapton heater replacement",
    ],
    tldrQuestion:
      "How does passive PCM shielding cut battery drain on Himalayan UAVs and HAPS?",
    tldrAnswer:
      "Active resistive Kapton/PTC patch heaters consume 10-60 W continuously in sub-zero sorties and introduce single-point wiring failure risks. Passive TPMS-PCM containment holds Li-ion cells within 0-35C at 0 W electrical draw, targeting up to 60% auxiliary thermal battery mass reduction.",
    tldrTakeaways: [
      "Addresses Ladakh/Siachen rules where cold impedance forces 35% warnings and 40% mandatory RTB aborts [Provisional Spec].",
      "Applicable to 17-23 km CSIR-NAL class solar HAPS night loiter and 35-minute LEO orbital eclipses [Design Target / CAD].",
      "Procurement aligned with MoD iDEX SPARK (up to Rs 1.5 Cr), iDEX Prime (up to Rs 10 Cr), and ADITI (up to Rs 25 Cr).",
    ],
    tldrVerification: "PROVISIONAL_SPEC",
    definitionTerm: "Cold-Soak Impedance Collapse",
    definitionSummary:
      "means the sharp rise in lithium-ion electrolyte resistance below 0C that drops terminal voltage under flight load, triggering early 35-40% UAV abort thresholds unless batteries stay insulated above freezing.",
    definedTerms: [
      {
        term: "Cold-Soak Impedance Collapse",
        definition:
          "Sub-zero electrochemical resistance surge in lithium-ion battery packs causing premature voltage sag during high-altitude tactical UAV and HAPS operations.",
      },
      {
        term: "iDEX Defense Pathway",
        definition:
          "Ministry of Defence Innovations for Defence Excellence procurement routes (DISC/SPARK, iDEX Prime, ADITI) accessible via Hyderabad partner incubators such as T-Hub.",
      },
    ],
    relatedRoutes: [
      { href: "/compare", label: "Passive PCM vs Kapton Patch Heaters" },
      { href: "/technology", label: "Inspect 1.5U & Layer A-D Specs" },
      { href: "/contact", label: "Submit Defense Evaluation Track" },
    ],
    listItems: [
      { name: "Himalayan & Siachen Tactical UAVs" },
      { name: "High-Altitude Pseudo-Satellites (20-23 km Solar HAPS)" },
      { name: "Defense CubeSats & LEO Eclipse Cycling" },
      { name: "Forward Medical & Emergency Cold-Chain" },
    ],
    faqHeading: "Defense & Procurement FAQ",
  },
  "/balloon-scope": {
    path: "/balloon-scope",
    pageName: "Balloon & Rockoon",
    title: "TIFR Balloon & Rockoon Thermal Roadmap",
    description:
      "Stratos Thermal qualification on TIFR Hyderabad 25-35 km balloons scaling from STRATOS-DUAL rideshare to Rockoon upper-stage shielding.",
    headline:
      "TIFR Hyderabad Stratospheric Qualification, Payload Hosting, and Rockoon Roadmap",
    pageKind: "techArticle",
    keywords: [
      "Stratos Thermal stratospheric balloon testing",
      "TIFR National Balloon Facility Hyderabad",
      "STRATOS-DUAL stratospheric validation rig",
      "near-space payload hosting India",
      "Rockoon balloon to orbit thermal shield",
      "N2O oxidizer manifold thermal control",
      "Vikarabad balloon recovery corridor",
    ],
    tldrQuestion:
      "Why qualify passive thermal enclosures on TIFR Hyderabad balloons before orbital flight?",
    tldrAnswer:
      "TIFR Hyderabad sounding flights reach 20-35 km (-60C, < 1% sea-level pressure) at an industry benchmark under $35k with 100% parachute recovery across Telangana, avoiding $3M-$15M non-recoverable LEO launches while capturing dual-zone flight telemetry.",
    tldrTakeaways: [
      "TIFR NBF (est. 1961) operates up to 740,000 m3 balloons (~1,000 kg payload) reaching 40-51.83 km.",
      "STRATOS-DUAL compares an insulated 1.5U bay against an exposed raw PCM boom using thermocouples and SPOT GPS [Design Target].",
      "Stage 3 targets Rockoon avionics and N2O oxidizer protection (0.7 MPa saturation at 20 km) above 99.9% of atmosphere.",
    ],
    tldrVerification: "DESIGN_TARGET",
    definitionTerm: "STRATOS-DUAL",
    definitionSummary:
      "is defined as a dual-zone stratospheric sounding testbed pairing the protected 1.5U enclosure with an uninsulated external control boom to log live ascent and float temperature divergence at 25-35 km.",
    definedTerms: [
      {
        term: "STRATOS-DUAL",
        definition:
          "A dual-zone stratospheric validation rig logging thermocouple deltas between a shielded 1.5U PCM core and an exposed raw PCM control sample.",
      },
      {
        term: "Rockoon Thermal Protection",
        definition:
          "Passive thermal stabilization for balloon-launched orbital rockets ascending to 21-35 km where atmospheric density is under 0.1% of sea level.",
      },
    ],
    relatedRoutes: [
      { href: "/compare", label: "Balloon Rig vs LEO Launch Costs" },
      { href: "/validation", label: "Dual-Zone Flight Profile & IP Timeline" },
      { href: "/contact", label: "Balloon Flight Rideshare Inquiry" },
    ],
    listItems: [
      { name: "Stage 1: TIFR Hyderabad Corridor Qualification (STRATOS-DUAL)" },
      { name: "Stage 2: Ultra-Light Near-Space Payload Hosting" },
      { name: "Stage 3: Rockoon Balloon-to-Orbit Thermal Protection" },
      { name: "Stage 4: Aerostats & Off-Grid Biopharma Carriers" },
    ],
    faqHeading: "Stratospheric Corridor FAQ",
  },
  "/validation": {
    path: "/validation",
    pageName: "Validation & IP",
    title: "MATLAB Lattice Validation & IP Roadmap",
    description:
      "Stratos Thermal 20 mm MATLAB heat-spread telemetry (99.7% melted at 58.0 s), dual-zone curve, competitive matrix, and 2026-2028 patent plan.",
    headline:
      "MATLAB Heat-Spread Telemetry, Competitive Matrix, and 2026-2028 IP Trajectory",
    pageKind: "techArticle",
    keywords: [
      "Stratos Thermal MATLAB validation",
      "MATLAB TPMS PCM melt fraction simulation",
      "99.7% melted 58.0 s thermal model",
      "Indian Form 2 Provisional Patent aerospace",
      "Form 9 Form 18A DPIIT patent roadmap",
      "NIDHI-PRAYAS IN-SPACe seed fund thermal",
      "passive PCM vs active Kapton heater matrix",
    ],
    tldrQuestion:
      "What did MATLAB validation prove and what milestones remain from 2026 to 2028?",
    tldrAnswer:
      "Transient modeling across a 20 mm periodic Al-PCM cell verified 99.7% melt fraction at t = 58.0 s with T_peak = 109.3C. Sub-zero -60C solidification runs, DMLS TVAC chamber cycling, and 35 km STRATOS-DUAL flight testing form the 2027 execution window following the September 2026 Form 2 Provisional Patent.",
    tldrTakeaways: [
      "Chart A validates rapid conductive heat-spreading kinetics (not a 4-hour -60C cold-soak test) [MATLAB Model].",
      "Statutory IP sequence: Sept 2026 Form 2 -> 2027 Complete Spec, Form 9, Form 18A -> 2028 target patent grant.",
      "Final commercial BOM and pricing remain explicitly gated on finalized DMLS vendor quotes and payload sizing.",
    ],
    tldrVerification: "MATLAB_HEAT_SPREAD_MODEL",
    definitionTerm: "Transient Lattice Heat-Spread Model",
    definitionSummary:
      "refers to the 20 mm periodic aluminum-PCM MATLAB transient conduction simulation verifying rapid uniform melting (99.7% at 58.0 s) prior to sub-zero solidification and TVAC qualification.",
    definedTerms: [
      {
        term: "Transient Lattice Heat-Spread Model",
        definition:
          "A 4-panel MATLAB transient thermal simulation establishing rapid heat distribution and 99.7% PCM melt fraction at t = 58.0 s across a 20 mm Al-PCM cell.",
      },
      {
        term: "Form 2 Provisional Patent Priority",
        definition:
          "The September 2026 Indian Provisional Patent Specification drafted by Pranay Rao securing a 12-month window for Complete Specification, Form 9, and Form 18A filings.",
      },
    ],
    relatedRoutes: [
      { href: "/technology", label: "Inspect 4-Layer CAD Specifications" },
      { href: "/compare", label: "Full Architecture Comparison" },
      { href: "/glossary", label: "Verification & Engineering Glossary" },
    ],
    listItems: [
      { name: "September 2026: Form 2 Provisional Specification Drafted" },
      { name: "2027 Window: DMLS / TVAC Tests & Complete Filing" },
      { name: "2028 Target: Targeted Patent Grant & LEO Demo" },
    ],
    faqHeading: "Validation & IP FAQ",
    includeValidationDataset: true,
  },
  "/compare": {
    path: "/compare",
    pageName: "Compare Architectures",
    title: "TPMS-PCM vs Kapton Heaters & LEO Compare",
    description:
      "Compare Stratos Thermal TPMS-PCM vs active Kapton heaters, Al 3003 honeycomb vs DMLS TPMS gyroid, and TIFR balloons vs LEO launches.",
    headline:
      "Architecture Comparisons: TPMS-PCM vs. Active Heaters, Honeycomb, and LEO Launches",
    pageKind: "techArticle",
    keywords: [
      "passive PCM thermal shielding vs Kapton heaters",
      "TPMS sheet gyroid vs aluminum honeycomb",
      "stratospheric balloon vs LEO satellite cost",
      "aerospace battery heating alternatives",
      "CubeSat passive thermal control comparison",
      "Stratos Thermal vs active patch heater",
    ],
    tldrQuestion:
      "When should aerospace teams choose TPMS-PCM over active heaters or LEO tests?",
    tldrAnswer:
      "Choose passive TPMS-PCM over resistive Kapton heaters when battery mass or wiring single-point failures constrain 2-8 hour cold-soak flights; choose DMLS TPMS over honeycomb for compact 3D 1.5U uniform spreading; and choose TIFR Hyderabad balloons over LEO for recoverable sub-$35k thermal qualification.",
    tldrTakeaways: [
      "Eliminates 10-60+ W electric heater drain and relay fault modes across 2-8 hour cold soak [Provisional Spec].",
      "TPMS Sheet Gyroid eliminates 120-degree honeycomb stagnation pockets at 76.0% porosity [CAD Architecture].",
      "TIFR 25-35 km balloon benchmark (< $35k, 100% recovery) avoids $3M-$15M destructive LEO qualification [Design Target].",
    ],
    tldrVerification: "PROVISIONAL_SPEC",
    definitionTerm: "Single-Point Heater Risk Elimination",
    definitionSummary:
      "means removing active thermostats, resistive Kapton films, relays, and harnesses from the thermal loop so payload temperature stabilization depends strictly on passive conduction and latent phase enthalpy.",
    definedTerms: [
      {
        term: "Single-Point Heater Risk Elimination",
        definition:
          "Removal of electrically powered patch heaters and thermostat control circuits in favor of deterministic passive phase-change conduction.",
      },
      {
        term: "Honeycomb Corner Stagnation",
        definition:
          "Localized thermal gradient pockets inside sharp 120-degree hexagonal honeycomb corners eliminated by continuous minimal-surface TPMS gyroid geometry.",
      },
    ],
    relatedRoutes: [
      { href: "/technology", label: "STRATOS-1.5U & Dual Core Matrix" },
      { href: "/defense", label: "Interactive Heater Savings Sandbox" },
      { href: "/validation", label: "Competitive Matrix & MATLAB Proof" },
    ],
    listItems: [
      { name: "Stratos TPMS-PCM vs. Active Kapton & PTC Patch Heaters" },
      { name: "DMLS TPMS Sheet Gyroid vs. Conventional Al 3003 Honeycomb" },
      { name: "TIFR Hyderabad Stratospheric Balloon Rig vs. LEO Satellite Launch" },
    ],
    faqHeading: "Comparison & Trade-Off FAQ",
  },
  "/glossary": {
    path: "/glossary",
    pageName: "Engineering Glossary",
    title: "Aerospace TPMS & PCM Thermal Glossary",
    description:
      "Stratos Thermal aerospace glossary defining STRATOS-1.5U, TPMS Sheet Gyroid, latent PCM shielding, cold-soak impedance, and Rockoons.",
    headline:
      "Stratos Thermal Engineering Glossary: TPMS, PCM, 1.5U, and Near-Space Terms",
    pageKind: "techArticle",
    keywords: [
      "Stratos Thermal glossary",
      "TPMS sheet gyroid definition",
      "Phase Change Material PCM aerospace",
      "STRATOS-1.5U meaning",
      "cold-soak impedance collapse Li-ion",
      "what is STRATOS-DUAL",
      "Rockoon thermal protection definition",
    ],
    tldrQuestion:
      "What core engineering terms define zero-power TPMS-PCM thermal containment?",
    tldrAnswer:
      "Zero-power aerospace containment rests on seven standardized concepts: STRATOS-1.5U chassis geometry, TPMS Sheet Gyroid metallic conduction (> 150 W/m*K), latent alkane/ester PCM (220 kJ/kg), sub-zero Li-ion impedance collapse, STRATOS-DUAL flight validation, conceptual STRATOS-BREATHE louvers, and Rockoon pre-ignition protection.",
    tldrTakeaways: [
      "Every engineering term maps directly to its verified Data Honesty tier [Provisional Spec / CAD / Design Target / Conceptual].",
      "Distinguishes proven 185-220 kJ/kg PCM-aluminum physics from conceptual STRATOS-BREATHE louvers.",
      "Standardizes dimensions (100 x 100 x 150 mm outer, 48 x 48 x 98 mm inner bay) for integration teams.",
    ],
    tldrVerification: "CAD_ARCHITECTURE",
    definitionTerm: "Data Honesty Verification Taxonomy",
    definitionSummary:
      "refers to Stratos Thermal's mandatory classification separating Provisional Patent Specs, CAD Architecture, MATLAB Heat-Spread runs, Design Targets, and Conceptual subsystems across every published number.",
    definedTerms: [
      {
        term: "STRATOS-1.5U Modular Payload Chassis",
        definition:
          "Drop-in 100 x 100 x 150 mm passive thermal housing safeguarding a 48 x 48 x 98 mm electronics bay.",
      },
      {
        term: "TPMS Sheet Gyroid Conductive Lattice",
        definition:
          "Additive DMLS AlSi10Mg minimal-surface structure (12.0 mm cell, 76.0% open porosity) eliminating raw PCM crust insulation.",
      },
      {
        term: "Latent Phase Change Material (PCM) Shielding",
        definition:
          "Alkane/ester phase-change enthalpy storage (185-220 kJ/kg, 12-24C transition) stabilized by hermetic aluminum canisters and 8-12% expansion bellows.",
      },
    ],
    relatedRoutes: [
      { href: "/technology", label: "Explore 4-Layer Cutaway Workbench" },
      { href: "/compare", label: "Compare Thermal Architectures" },
      { href: "/contact", label: "Request Engineering Dossier" },
    ],
    listItems: [
      { name: "STRATOS-1.5U Modular Payload Chassis" },
      { name: "TPMS Sheet Gyroid Conductive Lattice" },
      { name: "Latent Phase Change Material (PCM) Shielding" },
      { name: "Cold-Soak Impedance Collapse" },
      { name: "STRATOS-DUAL Sounding Validation Rig" },
      { name: "STRATOS-BREATHE Bimetallic Louvers" },
      { name: "Rockoon Balloon-to-Orbit Thermal Protection" },
    ],
    faqHeading: "Terminology & Verification FAQ",
  },
  "/contact": {
    path: "/contact",
    pageName: "Contact & Origin",
    title: "Contact Pranay Rao & VNR VJIET Dossier",
    description:
      "Request Stratos Thermal CAD specs, Form 2 provisional summary, or TIFR Hyderabad rideshare details from Pranay Rao at VNR VJIET Hyderabad.",
    headline:
      "Stratos Thermal Technical Dossier Console and VNR VJIET Engineering Origin",
    pageKind: "contact",
    keywords: [
      "Stratos Thermal Technologies contact",
      "Pranay Rao VNR VJIET Hyderabad",
      "VJ-Hub MSME VJTBI aerospace",
      "STRATOS-1.5U CAD dossier request",
      "Hyderabad stratospheric rideshare inquiry",
      "AICTE IDEA Lab Additive Manufacturing",
    ],
    tldrQuestion:
      "How can defense, NewSpace, and grant evaluators request technical dossiers?",
    tldrAnswer:
      "Evaluators select one of four inquiry tracks (Defense / UAV / HAPS, CubeSat / NewSpace, Balloon Flight Rideshare, or Incubator / Grant / Investor) and submit target temperature windows and payload heat loads to receive an instant STT-prefixed tracking receipt from our VNR VJIET Hyderabad team.",
    tldrTakeaways: [
      "Incubated at VNR VJIET Hyderabad (est. 1995, NAAC A++ 3.68/4.0, NIRF 151-200) within VJ-Hub and MSME VJTBI.",
      "Supported by a 36-workstation Additive Manufacturing Lab, CNC Lab, and Centre for Composite Materials.",
      "Led by Pranay Rao (Mechanical Engineer), sole inventor of the Sept 2026 Form 2 Provisional Patent Specification.",
    ],
    tldrVerification: "PROVISIONAL_SPEC",
    definitionTerm: "Stratos Thermal Dossier Console",
    definitionSummary:
      "is defined as the Zod-validated technical intake desk routing mission thermal envelope specifications to Pranay Rao and the VNR VJIET Hyderabad R&D team with immediate STT reference tracking.",
    definedTerms: [
      {
        term: "VNR VJIET Incubation Ecosystem",
        definition:
          "VNR Vignana Jyothi Institute of Engineering and Technology in Pragathi Nagar, Hyderabad, hosting VJ-Hub, MSME VJTBI, AICTE IDEA Lab, and 36 Additive Manufacturing workstations.",
      },
    ],
    relatedRoutes: [
      { href: "/cutaway", label: "Launch Interactive 3D Cutaway" },
      { href: "/validation", label: "Review MATLAB & IP Roadmap" },
      { href: "/compare", label: "Compare vs Active Heaters" },
    ],
    faqHeading: "Evaluation & Origin FAQ",
  },
  "/cutaway": {
    path: "/cutaway",
    pageName: "3D CAD Cutaway",
    title: "Interactive 3D CAD Cutaway Workbench",
    description:
      "Orbit the Stratos Thermal STRATOS-1.5U 3D cutaway showing the 12 mm Al 3003 TPMS gyroid, 220 kJ/kg PCM, 2S2P Li-ion pack, and optics.",
    headline:
      "STRATOS-1.5U Interactive 3D Enclosure CAD Cutaway and Subsystems",
    pageKind: "techArticle",
    keywords: [
      "Stratos Thermal 3D CAD cutaway",
      "STRATOS-1.5U 3D CAD cutaway",
      "TPMS gyroid WebGL visualization",
      "Marching cubes sheet gyroid",
      "Phase Change Material solid liquid visualization",
      "2S2P Li-ion aerospace battery bay CAD",
      "PC/104 CubeSat thermal enclosure",
    ],
    tldrQuestion:
      "What does the interactive STRATOS-1.5U 3D cutaway model demonstrate?",
    tldrAnswer:
      "The stepped quarter-section 3D CAD model renders every physical barrier of the 100 x 100 x 150 mm zero-power enclosure: the 12.0 mm composite/EPE/aerogel shell, procedurally meshed Al 3003 TPMS sheet gyroid lattice, switchable Solid/Liquid 220 kJ/kg paraffin PCM core, 2.0 mm Al distribution plate, and protected 2S2P Li-ion, PC/104, and nadir optics payload.",
    tldrTakeaways: [
      "Toggle visibility on all five physical assemblies and inspect sub-component geometry via 3D hover picking.",
      "Switch Macro-PCM state between Solid and Liquid phases and project Orthographic or Perspective views.",
      "Every engineering target metric carries explicit verification tagging (~60% mass cut flagged Design Target).",
    ],
    tldrVerification: "CAD_ARCHITECTURE",
    definitionTerm: "Stepped Quarter-Section 1.5U Cutaway",
    definitionSummary:
      "refers to the 6 mm and 8 mm staggered CAD section cuts exposing the 12.0 mm outer insulation stack, Al 3003 TPMS gyroid core, 2.0 mm inner plate, and 48 x 48 x 98 mm electronics cavity simultaneously.",
    definedTerms: [
      {
        term: "Stepped Quarter-Section 1.5U Cutaway",
        definition:
          "Staggered quarter-quadrant sectioning with 3 mm insulation edge chamfers exposing composite skin, EPE foam, aerogel, gyroid lattice, PCM fill, distribution wall, and avionics bay in one view.",
      },
      {
        term: "Marching-Cubes Sheet Gyroid Lattice",
        definition:
          "Procedurally evaluated implicit minimal-surface lattice (12.0 mm cell, k > 150 W/m*K) computed in a background Web Worker with analytic gradient normals.",
      },
    ],
    relatedRoutes: [
      { href: "/technology", label: "Explore 4-Layer Dual Specs" },
      { href: "/validation", label: "View MATLAB 58.0 s Melt Dataset" },
      { href: "/compare", label: "Compare TPMS vs Honeycomb" },
    ],
    listItems: [
      { name: "Outer Insulation Shell (12.0 mm Composite / EPE / Aerogel)" },
      { name: "Al 3003 TPMS Sheet Gyroid Core (12 mm cell)" },
      { name: "Macro-PCM Paraffin Fill (220 kJ/kg, Solid/Liquid Toggle)" },
      { name: "Inner Distribution Plate (2.0 mm Al + Cu Grounding Pads)" },
      { name: "Protected Avionics Bay (2S2P Li-Ion + PC/104 + Nadir Optics)" },
    ],
    faqHeading: "3D CAD Cutaway & Subsystems FAQ",
    includeHardwareModel: true,
  },
};
