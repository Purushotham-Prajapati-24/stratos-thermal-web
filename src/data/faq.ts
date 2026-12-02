export interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

export const HOME_FAQS: readonly FaqEntry[] = [
  {
    question:
      "How does Stratos Thermal protect avionics without electric battery heaters?",
    answer:
      "Passive TPMS thermal shielding combines a low-emissivity radiant barrier, a 12.0 mm aerogel and composite shell, and an Aluminum 3003 / AlSi10Mg gyroid lattice filled with 220 kJ/kg latent Phase Change Material (PCM). Rather than drawing 10-60 W continuously from flight batteries, stored crystallization enthalpy conducts inward at 0 W electrical draw to hold electronics between 0C and 35C.",
  },
  {
    question:
      "Why do raw Phase Change Materials fail alone at -50C to -75C?",
    answer:
      "Organic paraffin PCM has low bulk thermal conductivity (~0.2 W/m*K). In rarefied air below 10 hPa, the exterior layer of unassisted PCM freezes rapidly into an insulating solid crust that traps remaining latent heat away from batteries and sensors.",
  },
  {
    question:
      "Who engineered Stratos Thermal Technologies and what is its validation stage?",
    answer:
      "Stratos Thermal Technologies is led by Pranay Rao (Mechanical Engineer) and incubated at VNR VJIET in Hyderabad (NAAC A++, NIRF 151-200). A Form 2 Indian Provisional Patent Specification was drafted in September 2026, MATLAB transient melt-spread modeling shows 99.7% PCM melted at t = 58.0 s (109.3C peak), and physical DMLS TVAC and balloon testing are next-stage milestones.",
  },
  {
    question:
      "Which platforms can integrate the STRATOS-1.5U passive thermal enclosure?",
    answer:
      "The 100 x 100 x 150 mm (1.5U) architecture targets Himalayan tactical UAVs, 17-23 km solar HAPS, LEO defense CubeSats across 35-minute eclipses, TIFR Hyderabad stratospheric balloon experiments, and Rockoon upper-stage avionics.",
  },
];

export const TECHNOLOGY_FAQS: readonly FaqEntry[] = [
  {
    question:
      "Why upgrade from hexagonal aluminum honeycomb to a TPMS Sheet Gyroid lattice?",
    answer:
      "Conventional Aluminum 3003 honeycomb improves 1D wall conduction (k > 150 W/m*K) but leaves stagnant fluid zones inside 120-degree hex corners. An additive DMLS TPMS Sheet Gyroid (12.0 mm cell, 24.0% solid Al, 76.0% open porosity) forms continuous 3D minimal surfaces that equalize phase-change temperature without corner stagnation.",
  },
  {
    question: "What hardware fits inside the STRATOS-1.5U inner cavity?",
    answer:
      "Within a drop-in 100 x 100 x 150 mm (1.5U) outer envelope, the concentric 48 x 48 x 98 mm protected bay accommodates a 2S2P Li-ion battery pack, onboard computer (OBC) stack, TT&C RF transceiver board with ADCs, and Nadir optics.",
  },
  {
    question:
      "How does the enclosure handle PCM volumetric expansion during melting?",
    answer:
      "Layer C pairs hermetic welded aluminum canisters with integrated 8-12% expansion bellows so alkane or ester PCM (12-24C transition) expands and contracts safely without rupturing seals under < 10 hPa depressurization.",
  },
  {
    question:
      "Is the STRATOS-BREATHE multi-day louver system commercially tested?",
    answer:
      "No. STRATOS-BREATHE passive bimetallic louvers are explicitly flagged as Conceptual. They are intended for future 90-day solar HAPS cycles requiring daytime heat rejection to re-freeze PCM against -60C air, pending benchtop prototyping.",
  },
];

export const DEFENSE_FAQS: readonly FaqEntry[] = [
  {
    question:
      "How does passive thermal containment benefit Himalayan UAVs in Ladakh and Siachen?",
    answer:
      "High-altitude missions face sub-zero gusts where cold impedance drops force 35% low-battery warnings and mandatory 40% return-to-base aborts. Stabilizing Li-ion electrochemistry at 0 W electrical draw preserves flight propulsion reserves rather than spending 30+ W on resistive patch heaters.",
  },
  {
    question:
      "Which Indian defense procurement programs align with Stratos Thermal?",
    answer:
      "Stratos Thermal aligns with Ministry of Defence iDEX pathways via Hyderabad partner incubators (DISC/Open Challenge SPARK up to Rs 1.5 Cr, iDEX Prime up to Rs 10 Cr, ADITI up to Rs 25 Cr) alongside DRDO Seva First cold-weather field evaluations.",
  },
  {
    question:
      "How does a 1.5U passive enclosure protect LEO defense CubeSats during 35-minute eclipses?",
    answer:
      "During orbital shadow passes, radiative heat rejection drops optical barrels, clock oscillators, and 2S2P battery packs rapidly. The stratified outer IR reflector (emissivity < 0.05) and 220 kJ/kg latent TPMS core buffer temperature swings without electric relay or thermostat single-point failures.",
  },
];

export const BALLOON_FAQS: readonly FaqEntry[] = [
  {
    question:
      "Why qualify thermal hardware on Hyderabad stratospheric balloons before LEO?",
    answer:
      "Sounding flights along TIFR Hyderabad's geomagnetic-equator corridor reach 20-35 km (-60C, < 1% sea-level pressure) at an industry benchmark under $35k with 100% parachute recovery for metallurgical inspection, compared to $3M-$15M non-recoverable LEO satellite launches.",
  },
  {
    question:
      "How does STRATOS-DUAL prove real thermal performance in flight?",
    answer:
      "STRATOS-DUAL mounts the insulated 1.5U core alongside an external control boom carrying raw uninsulated PCM, logging empirical core-versus-boom temperature deltas across ascent and float via multi-channel Arduino thermocouples and SPOT Trace telemetry.",
  },
  {
    question:
      "How does passive thermal shielding support balloon-to-orbit Rockoons?",
    answer:
      "Rockoons launch above 99.9% of Earth's atmosphere at 21-35 km to cut max dynamic pressure by 1/10th (AIAA) and target up to 70% propellant savings. Zero-power containment keeps upper-stage avionics, batteries, and N2O hybrid oxidizer manifolds (0.7 MPa saturation at 20 km) thermally stabilized prior to ignition.",
  },
];

export const VALIDATION_FAQS: readonly FaqEntry[] = [
  {
    question:
      "What did the MATLAB 20 mm Al-PCM periodic cell simulation establish?",
    answer:
      "The transient conduction run verified rapid heat distribution across an aluminum-infiltrated PCM matrix, achieving 99.7% melted fraction at t = 58.0 s and T_peak = 109.3C. Sub-zero -60C solidification kinetics and physical TVAC cycling are upcoming validation steps.",
  },
  {
    question:
      "What is the patent filing roadmap from September 2026 to 2028?",
    answer:
      "Following the 9 September 2026 Form 2 Provisional Patent Specification, the 2027 12-month window covers DMLS/TVAC bench tests, STRATOS-DUAL balloon flight, DPIIT startup incorporation, Complete Specification filing, Form 9 early publication, and Form 18A expedited examination toward a 2028 target patent grant.",
  },
  {
    question:
      "Does Stratos Thermal publish commercial unit BOM pricing yet?",
    answer:
      "No. Following strict Data Honesty rules, final commercial BOM and retail unit pricing are not published because they depend on finalized DMLS AlSi10Mg vendor quotes and customer payload sizing.",
  },
];

export const COMPARE_FAQS: readonly FaqEntry[] = [
  {
    question:
      "What is the main advantage of TPMS-PCM over Kapton resistive heaters?",
    answer:
      "Passive TPMS-PCM draws 0 W continuously from flight batteries, targets up to 60% auxiliary thermal battery mass reduction, and removes electrical relay, thermostat, and wiring single-point failure risks across 2-8 hour cold-soak missions.",
  },
  {
    question:
      "Why do EPS and silica aerogel blankets alone fail extended stratospheric cold soak?",
    answer:
      "Pure insulators slow conductive heat leak (k < 0.022 W/(m*K)) but store zero latent enthalpy, allowing internal electronics to cool continuously until saturation after 2-6 hours without a phase-change thermal reservoir.",
  },
  {
    question:
      "When is Aluminum 3003 honeycomb preferred over DMLS TPMS Sheet Gyroid?",
    answer:
      "Aluminum 3003 honeycomb provides high 1D wall conductivity (k > 150 W/m*K) for planar panels with lower manufacturing complexity, while DMLS AlSi10Mg TPMS Gyroid eliminates 120-degree hex corner stagnation inside tight 3D 1.5U bays.",
  },
];

export const GLOSSARY_FAQS: readonly FaqEntry[] = [
  {
    question:
      "What does the Data Honesty tag Provisional Spec mean across Stratos Thermal?",
    answer:
      "Provisional Spec indicates engineering boundaries disclosed in the September 2026 draft Indian Form 2 Provisional Patent Specification, including 0 W active draw, -50C to -75C ambient operating envelope, < 10 hPa pressure, and 185-220 kJ/kg PCM.",
  },
  {
    question:
      "Why must the 58.0 s MATLAB Model not be confused with a 4-hour cold soak?",
    answer:
      "The MATLAB run models rapid baseplate melting kinetics across a 20 mm periodic aluminum-PCM cell (99.7% melted at 58.0 s, 109.3C peak). A full 4-hour -60C cold-soak solidification simulation and physical TVAC test remain upcoming validation milestones.",
  },
  {
    question:
      "What is the difference between STRATOS-1.5U and STRATOS-DUAL?",
    answer:
      "STRATOS-1.5U is the modular 100 x 100 x 150 mm CAD payload enclosure itself, whereas STRATOS-DUAL is the target stratospheric balloon flight rig pairing that shielded bay with an exposed raw PCM control boom to measure flight delta-T.",
  },
];

export const CONTACT_FAQS: readonly FaqEntry[] = [
  {
    question:
      "What payload details help prepare a STRATOS-1.5U technical evaluation?",
    answer:
      "Sharing target survival temperature window (for example +5C to +25C float or 0-35C operational), ambient cold-soak duration in hours, internal electronics heat dissipation in watts, and volumetric form factor allows our Hyderabad engineering team to size latent enthalpy and shell thickness.",
  },
  {
    question: "Where is Stratos Thermal incubated and tested?",
    answer:
      "Engineering and incubation are anchored at VNR VJIET (Vignana Jyothi Nagar, Pragathi Nagar, Hyderabad) using the VJ-Hub incubator, MSME VJTBI ecosystem, AICTE IDEA Lab, and 36-workstation Additive Manufacturing facility.",
  },
  {
    question:
      "Which inquiry tracks are available on the Technical Dossier Console?",
    answer:
      "Evaluators can submit requests across four tracks: Defense / UAV / HAPS, CubeSat / NewSpace, Balloon Flight Rideshare, and Incubator / Grant / Investor. Valid submissions receive an immediate STT-prefixed tracking reference ID.",
  },
];

export const CUTAWAY_FAQS: readonly FaqEntry[] = [
  {
    question:
      "How is the TPMS gyroid core rendered inside the 3D cutaway viewer?",
    answer:
      "A background Web Worker evaluates the periodic sheet-gyroid implicit surface via Marching Cubes at 12.0 mm cell wavelength with analytic normals, vertex ambient occlusion, and real-time solid-fraction and porosity reporting.",
  },
  {
    question:
      "What does the Solid vs. Liquid PCM phase toggle illustrate?",
    answer:
      "The Solid state visualizes crystallized paraffin enthalpy reserves stored around the gyroid struts during sub-zero cold soak, whereas the Liquid state illustrates translucent melted paraffin during endothermic ascent charging (+15C to +30C).",
  },
  {
    question:
      "Which internal electronics are packed inside the 48 x 48 x 98 mm bay?",
    answer:
      "The shielded bay models a 2S2P 3.6 V Li-ion battery pack with nickel busbars and copper thermal grounding pads, a 3-board PC/104 stack (EPS-2 Power, OBC-3 Flight CPU, TT&C Telemetry), and a sealed nadir optics assembly.",
  },
];
