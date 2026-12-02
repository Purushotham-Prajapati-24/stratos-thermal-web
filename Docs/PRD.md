# Product Requirements Document (PRD) — Stratos Thermal Technologies Website

| Metadata | Value |
| :--- | :--- |
| **Document Status** | Approved Baseline (v1.0) |
| **Product Name** | Stratos Thermal Technologies Web Platform |
| **Organization / Base** | Stratos Thermal Technologies, Incubated at VNR VJIET (Hyderabad, Telangana) |
| **Founder & Sole Inventor** | Pranay Rao Shirsat |
| **IP Reference** | Draft Indian Form 2 Provisional Specification (Dated 9 September 2026) |
| **Technology Readiness** | TRL 3-4 (Analytical / CAD / Transient Lattice Simulation -> Benchtop & Balloon Validation) |
| **Target Launch Scope** | Multi-Route Production Web Platform (v1.0 Launch) |

---

## 1. Executive Summary & Strategic Synthesis

Stratos Thermal Technologies develops **zero-power passive thermal shielding enclosures** combining a stratified outer radiation/insulation shell, a conductive metallic lattice (`Al 3003` Honeycomb transitioning to DMLS `AlSi10Mg / Al 3003` TPMS Sheet Gyroid), and macro-infiltrated Phase Change Material (PCM) to protect defense UAV batteries, High-Altitude Pseudo-Satellite (HAPS) avionics, CubeSat optics, and stratospheric/Rockoon payloads against `-50°C` to `-75°C` cold soak.

This web platform synthesizes two proven deep-tech web architectures tailored to Stratos Thermal's domain:

1. **Red Balloon Security (`redballoonsecurity.com`) — Defense Authority & "Protect From Within" Visual Thesis:** Establishes dark tactical contrast, hardware cutaway storytelling (internal PCM + metallic lattice defending flight batteries and avionics from within), bifurcated ecosystem trust strips (academic/campus R&D separated from national defense/space pathways), 4-pillar capability clarity, and operational defense vertical pages.
2. **Red Balloon Aerospace (`red-balloon.space`) — Indian Near-Space Platform Taxonomy:** Establishes crisp uppercase near-space headline framing, a clean 6-domain navigation bar, four acronym-named system pillars (`STRATOS-1.5U`, `TPMS-GYROID`, `STRATOS-DUAL`, `STRATOS-BREATHE`), Indian incubator ecosystem credibility, and a multi-stage stratospheric expansion roadmap anchored in the Hyderabad/TIFR balloon corridor.

Critically, the platform enforces **Defense UI/UX Data Honesty**: every metric, dimension, simulation output, and commercial target is tagged with an explicit verification badge so defense procurement officers, grant reviewers, and deep-tech investors can immediately separate verified analytical/CAD/MATLAB outputs from unvalidated engineering targets and conceptual subsystems.

---

## 2. Problem Statement

At altitudes between `11 km` and `35 km` (and during `35-minute` LEO orbital eclipses), ambient temperatures drop to `-50°C` through `-75°C` (`-60°C` nominal design point) while barometric pressure falls below `10 hPa` (`< 1%` sea-level pressure), reducing natural convective cooling/heating by over `90%`.

* **Hardware & Operational Failure:** Unheated lithium-ion battery packs suffer severe internal impedance spikes and premature voltage collapse. Along Himalayan sectors (Ladakh, Siachen Glacier), flight operating rules force critical low-battery warnings at `35%` and mandatory return-to-base at `40%`.
* **Active Heater Penalty:** Conventional resistive and Kapton/PTC patch heaters drain finite onboard battery reserves, add heavy secondary thermal battery mass, and introduce single-point electrical circuit failure risks.
* **Passive Baseline Limits:** Standard EPS or aerogel shells lack enthalpy storage and succumb to cold soak after `2-6` hours. Conversely, bulk raw organic PCM (`k ≈ 0.2 W/m·K`) acts as an insulator—its outer perimeter freezes into a solid crust that traps latent enthalpy away from central avionics.
* **Website Credibility Gap:** Deep-tech defense and NewSpace buyers reject marketing sites that rely on generic SaaS templates, unverified TAM projections, or conflated academic robotics projects. Stratos Thermal requires a technically rigorous, verification-tagged digital flagship that converts defense, NewSpace, and grant evaluators into technical dossier requests.

---

## 3. Target Audience & User Personas

| Persona | Profile & Affiliation | Primary Goal on Site | Key Conversion Trigger |
| :--- | :--- | :--- | :--- |
| **P1: Defense & HAPS Evaluator** | iDEX / T-Hub / DRDO / Armed Forces tactical UAV or CSIR-NAL HAPS reviewer | Assess whether 0 W passive containment eliminates heater battery penalties without risking single-point failure | Parametric Heater Trade-Off Sandbox + Ladakh/HAPS operational relevance + Dossier Request |
| **P2: NewSpace & Payload Engineer** | CubeSat, Rockoon, or TIFR stratospheric payload integration lead (India / Global) | Inspect 1.5U envelope dimensions (`100 × 100 × 150 mm`), inner bay clearance (`48 × 48 × 98 mm`), and thermal float window (`5-25°C`) | Interactive 4-Layer Cutaway Explorer + CAD views + Balloon Rideshare track |
| **P3: Deep-Tech Grant & VC Reviewer** | DST NIDHI-PRAYAS (iTIC IIT-H), IN-SPACe, MSME VJTBI, or early-stage hardware investor | Verify institutional grounding (VNR VJIET), IP protection timeline (Form 2 -> 2028 Grant), and intellectual honesty on TRL 3-4 status | Explicit Data Honesty pills + 2026-2028 IP Roadmap + Verified benchmarks |
| **P4: Academic & Test Corridor Partner** | University sensor team, TIFR NBF coordinator, or fabrication vendor (DMLS / composites) | Understand STRATOS-DUAL dual-zone validation test plan and potential payload hosting collaboration | Validation telemetry charts + VNR VJIET Additive/Composite Lab origin |

---

## 4. Product Scope & Explicit Exclusions

### 4.1 In Scope (v1.0 Production Launch)
* Six-route Next.js App Router web platform (`/`, `/technology`, `/defense`, `/balloon-scope`, `/validation`, `/contact`) plus unified executive overview funnel on `/`.
* Interactive 4-Layer Cutaway Explorer (3 thermal operating modes + 4 interactive layers + orthographic CAD slot viewer).
* Interactive Passive vs. Active Heater Trade-Off Sandbox with dynamic parametric calculation.
* Live interactive data visualizations for MATLAB Heat-Spread Verification (`Chart A`) and Illustrative Dual-Zone Stratospheric Profile (`Chart B`).
* Drop-in image pipeline supporting `fig1_isometric.png`, `fig2_front.png`, `fig3_top.png`, `fig4_side.png`, and `fig5_matlab.png` with precision vector CAD fallbacks when PNG files are not yet supplied.
* Multi-track Technical Dossier & Pilot Inquiry Console with Zod validation, server-side/static-safe submission handling, and tactical confirmation reference receipt.
* Full SEO metadata, OpenGraph cards, XML sitemap, `robots.txt`, and JSON-LD structured data (`Organization`, `ResearchProject`).

### 4.2 Explicitly Out of Scope (Non-Goals & Banned Content)
* **No unrelated VNR VJIET robotics templates:** Zero references to agricultural rovers, spraybots, or pneumatic arms.
* **No unverified financial/market claims:** Do not display `$5.8B TAM`, guaranteed `+3 to +4 hours` UAV flight endurance gains, unquoted commercial BOM pricing, or unverified retail unit prices.
* **No hard-coded Indian Patent Office fee tables:** Keep the IP roadmap focused strictly on statutory milestones (Form 2 -> Complete Specification -> Form 9 -> Form 18A -> 2028 target).
* **No misrepresentation of simulation scope:** Never label the `58.0 s` MATLAB melting/heat-spreading plot as a `4-hour` `-60°C` cold-soak test.
* **No authentication, user accounts, CMS admin dashboard, or database dependency required for v1.0 launch.**
* **No Claude Artifact sandbox workarounds** (`localStorage`, single-file `.jsx` monolith, placeholder `<a href>` bans).

---

## 5. Data Honesty Taxonomy (Mandatory Requirement)

Every quantitative engineering metric, chart, diagram, and roadmap target rendered on the website **MUST** carry one of the following standardized verification badges:

| Verification Pill | Meaning & Permitted Usage |
| :--- | :--- |
| `[PROVISIONAL SPEC]` | Parameters disclosed in the Sept 2026 draft Indian Form 2 Provisional Specification (`0 W` active draw, `-50°C to -75°C` envelope, `< 10 hPa`, `> 90%` convection drop, `Al 3003` honeycomb, `>= 185-220 kJ/kg` PCM, `12-24°C` transition). |
| `[CAD ARCHITECTURE]` | Exact geometric and assembly parameters from the `1.5U` CAD enclosure (`100 × 100 × 150 mm` outer, `48 × 48 × 98 mm` inner bay, `12.0 mm` outer shell layers, `12.0 mm` TPMS cell, `24.0%` solid / `76.0%` porosity, `813k` triangular mesh, `2.0 mm` Al plate + Cu pads). |
| `[MATLAB HEAT-SPREAD MODEL]` | Metrics directly observed in the 4-panel MATLAB transient conduction plot (`99.7%` PCM melted at `t = 58.0 s`, `T_peak = 109.3°C` across `20 mm` periodic lattice). |
| `[DESIGN TARGET]` | Engineering goals awaiting physical validation (`Up to 60%` thermal battery mass reduction, `STRATOS-DUAL` flight test platform, `35 km` stratospheric balloon validation). |
| `[CONCEPTUAL - UNVALIDATED]` | Proposed future mechanisms not yet prototyped (`STRATOS-BREATHE` passive bimetallic louvers for multi-day re-freezing). |
| `[PARAMETRIC ENGINEERING MODEL - NOT FLIGHT MEASURED]` | Computed outputs from the interactive Defense Heater Trade-Off Sandbox (`Wh` saved, qualitative mass impact). |
| `[ILLUSTRATIVE TARGET FLIGHT PROFILE]` | Target comparison trajectory in Chart B (`0-240 min` float window `+5°C to +25°C` vs uninsulated `-60°C` control). |

---

## 6. Functional Requirements & Acceptance Criteria

### FR-01: Sticky Tactical Navigation & Multi-Route Architecture (`MUST`)
* **User Story:** As an evaluator, I want clean, single-line desktop navigation across the six domain sections and an immediately accessible primary CTA so I can jump straight to technical specifications, validation data, or dossier requests.
* **Requirements:**
  * Left: Geometric inline SVG emblem + `STRATOS THERMAL` wordmark + subtle status metadata `TRL 3-4 | VNR VJIET HYDERABAD`.
  * Center links (6 routes): `Overview` (`/`), `Technology` (`/technology`), `Defense & HAPS` (`/defense`), `Balloon & Rockoon` (`/balloon-scope`), `Validation & IP` (`/validation`), `VNR VJIET & Contact` (`/contact`).
  * Right CTA (Tactical Amber `#F59E0B`): `Request Technical Dossier` (opens Dossier Request modal drawer OR navigates smoothly to `#contact` / `/contact`).
  * Mobile `< 1024px`: Collapses cleanly into an accessible slide-over navigation drawer with keyboard escape and focus management.
* **Acceptance Criteria:**
  * **Given** a desktop viewport (`>= 1024px`), **When** the header renders, **Then** all navigation links and the primary CTA remain on a single horizontal row with header height `<= 72px` and zero text wrapping.

### FR-02: Hero Section & 4-Metric Telemetry HUD (`MUST`)
* **User Story:** As a defense buyer landing on `/`, I want to immediately grasp Stratos Thermal's core thesis ("protect from within"), key engineering parameters, and institutional legitimacy within the first viewport.
* **Requirements:**
  * Concise uppercase H1 (`ZERO-POWER THERMAL SHIELDING FOR EXTREME DEFENSE & NEAR-SPACE PAYLOADS`), 1-sentence subheadline (`<= 25` words recommended for scanability while preserving full technical precision), and 2 CTAs: Primary `Request Technical Dossier` (`#F59E0B`) + Secondary `Inspect 4-Layer Core` (links to `#cutaway` or `/technology`).
  * 4-Card Telemetry HUD (`font-mono`, `tabular-nums`), each with a mandatory verification pill:
    1. `0 W` — Active Heater Power Draw `[PROVISIONAL SPEC]`
    2. `-50°C to -75°C` — Stratospheric Ambient Envelope (`-60°C` nominal; `< 10 hPa`) `[PROVISIONAL SPEC]`
    3. `Up to 60%` — Target Thermal Battery Mass Reduction `[DESIGN TARGET]`
    4. `99.7% Melted` — Lattice Phase Transformation at `t = 58.0 s` (`T_peak = 109.3°C`) `[MATLAB HEAT-SPREAD MODEL]`
  * Dedicated **Bifurcated Ecosystem Strip** immediately below the hero fold separating:
    * *Incubation & Campus R&D Base:* VNR VJIET (`NAAC A++ | NIRF 151-200`), VJ-Hub (`iTIC IIT-H BUILD Partner`), MSME VJTBI & ED Cell (`₹75L` MSME Hackathon 5.0 ecosystem), AICTE IDEA Lab & Mechanical Additive Manufacturing Lab (`36` workstations).
    * *Strategic Defense & Space Pathways:* Indian Provisional Patent Drafted (`Sept 2026`), TIFR National Balloon Corridor (`Hyderabad`), iDEX / Defence Innovation Target, IN-SPACe & NIDHI-PRAYAS Target.
* **Acceptance Criteria:**
  * **Given** a `1440×900` desktop viewport, **When** `/` loads, **Then** H1, subheadline, and primary/secondary CTAs are visible without scrolling, and the bifurcated ecosystem strip sits cleanly below the hero stack.

### FR-03: The Sub-Zero Bottleneck Section (`MUST`)
* **User Story:** As an aerospace systems architect, I want to see the physical failure physics clearly separated across rarefied cold soak, active heater penalties, and baseline passive failures.
* **Requirements:**
  * Present the 3 physical failure modes (asymmetric layout or stepped technical breakdown—avoiding generic SaaS 3-equal-card clichés):
    1. *Rarefied Cold Soak (`11-35 km` & LEO):* `-50°C` to `-75°C`, `< 10 hPa` (`< 1%` sea level), `> 90%` convection drop, Li-ion impedance spikes & voltage collapse.
    2. *Active Heater Penalties:* Drain onboard lithium packs, require heavy secondary thermal batteries, create single-point electrical failure points.
    3. *Why Simple Insulators & Raw PCM Fail:* EPS/aerogel shells saturate after `2-6 hours` without enthalpy storage; raw organic PCM (`~0.2 W/m·K`) forms an insulating frozen outer crust trapping heat away from electronics.

### FR-04: 4 System Pillars & Interactive 4-Layer Cutaway Explorer (`MUST`)
* **User Story:** As a payload mechanical/thermal engineer, I want to inspect each of the four named Stratos subsystems and interactively toggle thermal operating modes across all four enclosure layers.
* **Requirements:**
  * 4 System Pillar Selector Cards (modeled on Red Balloon Aerospace's named platform taxonomy):
    1. `STRATOS-1.5U` — Modular Payload Chassis (`100 × 100 × 150 mm` outer, `48 × 48 × 98 mm` inner bay, `2S2P` Li-ion + OBC + TT&C RF + Nadir optics) `[CAD ARCHITECTURE]`
    2. `TPMS-GYROID` — Conductive Metamaterial Core (`Al 3003` honeycomb `k > 150 W/m·K` / DMLS `AlSi10Mg` `12.0 mm` cell, `24.0%` solid / `76.0%` porosity, `813k` triangular mesh, `220 kJ/kg` paraffin/alkane/ester PCM, `12-24°C` transition, `8-12%` expansion bellows) `[PROVISIONAL SPEC]` + `[CAD ARCHITECTURE]`
    3. `STRATOS-DUAL` — Stratospheric Boom Validation Rig (Arduino multi-channel thermocouple logger, SPOT Trace GPS, HD / IZI ONE 5K camera vs uninsulated raw PCM boom) `[DESIGN TARGET]`
    4. `STRATOS-BREATHE` — Multi-Day Dynamic Louvers (passive bimetallic vents opening under daytime solar/electronics load to re-freeze PCM against `-60°C` air, closing at dusk) `[CONCEPTUAL - UNVALIDATED]`
  * Interactive 4-Layer Cutaway Explorer:
    * **Thermal Mode Switcher:**
      * Mode 1: *Ascent Charging* (`+15°C to +30°C` Endothermic Melt)
      * Mode 2: *Stratospheric Cold-Soak* (`-60°C` Exothermic Release, `0 W` active draw)
      * Mode 3: *Multi-Day Breathe* (Bimetallic Louvers `[CONCEPTUAL - UNVALIDATED]`)
    * **Layer Inspector (Layers A-D):** Clicking/selecting Layer A (`Metallized polyimide/BOPET IR reflector, emissivity < 0.05 vs 4 K black-sky sink`), Layer B (`12.0 mm outer shell: 0.8 mm composite skin, 8.2 mm EPE foam, 3.0 mm silica aerogel/PIR k < 0.022 W/(m·K)`), Layer C (`Al 3003 / AlSi10Mg TPMS Gyroid + 220 kJ/kg PCM`), or Layer D (`2.0 mm Al 6061-T6 distribution plate + oxygen-free Cu grounding pads + non-silicone TIM maintaining 0-35°C / 5-25°C float`) updates the cutaway highlight and technical telemetry pane.
    * **CAD View Switcher & Drop-In Asset Slots:** Toggle between Interactive Schematic and Orthographic CAD asset slots (`fig1_isometric.png`, `fig2_front.png`, `fig3_top.png`, `fig4_side.png`).
* **Acceptance Criteria:**
  * **Given** the user clicks `Mode 2: Stratospheric Cold-Soak` and selects `Layer C`, **When** state updates, **Then** the cutaway visualization highlights the exothermic PCM lattice heat path toward the inner bay and displays `220 kJ/kg` + `[PROVISIONAL SPEC]` / `[CAD ARCHITECTURE]` badges.

### FR-05: Defense & High-Altitude Surveillance Vertical (`/defense`) (`MUST`)
* **User Story:** As a defense innovation evaluator (iDEX / DRDO / HAPS), I want mission-specific Indian operational context and an interactive trade-off calculator quantifying passive vs. active electric heating energy savings.
* **Requirements:**
  * 4 Defense Use Cases:
    1. *Himalayan & Frontier Tactical UAVs (Ladakh / Siachen):* Low-battery warning `35%`, mandatory RTB `40%`, severe wind/cold electrochemical degradation.
    2. *High-Altitude Pseudo-Satellites (HAPS):* `17-23 km` solar HAPS frontier (referencing CSIR-NAL subscale `11-12 m` / `8.5-11 hr` and full-scale `30-37.05 m`, `165 kg` MTOW, `15 kg` payload, `90-day` post-Doklam surveillance context).
    3. *Defense CubeSats & LEO Constellations:* Protecting optical barrels, clock oscillators, and Li-ion packs across `35-minute` eclipses.
    4. *Defense & Emergency Cold-Chain (Dual-Use):* Vacuum-resilient isothermal blood plasma and vaccine carriers.
  * **Interactive Widget — Passive vs. Active Heater Trade-Off Sandbox:**
    * Inputs: Mission Profile selector (`1.5U CubeSat`, `High-Altitude Tactical UAV`, `Solar HAPS`), Cold-Soak Duration slider (`2` to `8` hours, step `0.5`), Legacy Active Heater Power slider (`10` to `60 W`, step `5`).
    * Dynamic Outputs (labeled `[PARAMETRIC ENGINEERING MODEL - NOT FLIGHT MEASURED]`):
      * Total Electrical Energy Saved (`Wh = Heater W × Duration h`)
      * Qualitative Auxiliary Thermal Battery Mass Impact (`Target up to ~60% mass reduction`)
      * Single-Point Electrical Failure Risk (`Eliminated (0 W Passive)` vs `Active Circuit Dependency`)
  * Explicit Indian Defense Procurement Alignment block: **iDEX** via **T-Hub** (`₹250 Cr` orders, `₹55+ Cr` SPARK grants across `80+` startups), **DISC / Open Challenge SPARK** (`up to ₹1.5 Cr`), **iDEX Prime** (`up to ₹10 Cr`), **ADITI** (`up to ₹25 Cr`), **Seva First Innovation Challenge** ("Surveillance and Protection").

### FR-06: Future Balloon Scope, Hyderabad Corridor & Rockoon Horizons (`/balloon-scope`) (`MUST`)
* **User Story:** As a NewSpace payload lead or investor, I want to see how Stratos scales from suborbital balloon qualification at TIFR Hyderabad into payload hosting and Rockoon upper-stage thermal protection.
* **Requirements:**
  * **Platform Cost & Access Comparison Matrix** (attributed to StartupWire & project specs):
    * HALE Drones (`12-18 km`, `24-48 hrs`, `20-60 kg`, `$250k-$500k/mission`, reusable)
    * Stratos Balloon Rig (`20-35 km`, `-60°C`, `< 1%` sea-level pressure, hours to weeks, `100-350 kg` class, `< $35k` industry benchmark / fraction of satellite cost, `100%` parachute recovery)
    * LEO Satellites (`400-800 km`, `5-10 min/pass`, `$3M-$15M`, destructive burn-up)
  * **4-Stage Near-Space Expansion Roadmap:**
    1. *Stage 1: TIFR Hyderabad Corridor Validation (`STRATOS-DUAL`)* — `25-35 km` testing near TIFR NBF (est. `1961`, `740,000 m³`, `~1,000 kg` payload / `2,500 kg` gross lift, `40-51.83 km`, `~100%` recovery across Vikarabad/Telangana; corridor peers Dhruva Space, Halo Space `800 kg`, Serendipity Space, Red Balloon Aerospace).
    2. *Stage 2: Commercial Ultra-Light Payload Hosting* — Telecom/Beyond-5G relays, atmospheric sensors, quantum comms nodes, pre-orbital avionics qualification.
    3. *Stage 3: Enabling "Rockoons" (Balloon-to-Orbit Launches)* — Benchmarking B2Space (`21+ km` test -> `35 km` / `200 kg` LEO target), Leo Aerospace, Zero 2 Infinity (Bloostar); `> 99.9%` atmosphere bypassed, `1/10th` max dynamic pressure (AIAA), up to `70%` propellant savings; specifically protecting guidance avionics, batteries, and N₂O oxidizer (`0.7 MPa` saturation pressure at `20 km` cold) at `0 W` pre-ignition draw.
    4. *Stage 4: Long-Endurance Aerostats & Biopharma Cold-Chain* — Tethered aerostats and sealed isothermal transport cassettes.

### FR-07: Validation, Live Telemetry Charts, Competitive Matrix & IP Roadmap (`/validation`) (`MUST`)
* **User Story:** As a technical diligence reviewer, I want interactive charts of the MATLAB heat-spread verification and dual-zone target profile, a competitive comparison, and a transparent 2026-2028 IP and funding ladder.
* **Requirements:**
  * **Chart A — MATLAB Lattice Heat-Spreading Verification** (`[MATLAB HEAT-SPREAD MODEL]` + drop-in slot notice for `fig5_matlab.png`): Interactive Recharts `ComposedChart` (`t = 0` to `58.0 s`) plotting PCM Melted (`%` rising to `99.7%`) and Peak Temperature (`°C` reaching `109.3°C`) across the `20 mm` periodic lattice, with explicit caption stating this validates rapid melting/heat-spreading kinetics while sub-zero `-60°C` solidification and TVAC cycling are next-phase milestones.
  * **Chart B — Dual-Zone Stratospheric Profile** (`[ILLUSTRATIVE TARGET FLIGHT PROFILE]`): Interactive Recharts `LineChart` (`0` to `240 min`) comparing unprotected External Boom Raw PCM plunging toward `-60°C` against Stratos Regulated Core holding within `+5°C` to `+25°C` during stratospheric float.
  * **Competitive Landscape Matrix:** Compares `Stratos Thermal (Al 3003 / TPMS + PCM)` vs `Active Kapton/PTC Heaters` vs `CNC/Brazed PCM Heat Sinks` vs `Bulk Raw PCM Pouches` vs `Passive EPS/Aerogel Blankets` across 5 technical axes (Active Power, Bulk Conductivity, Enthalpy Buffering, Depressurization/Vacuum Resilience, Single-Point Electrical Risk).
  * **2026-2028 IP & Grant Alignment Roadmap:**
    * *Sept 2026:* Draft Form 2 Provisional Specification (Pranay Rao Shirsat, Hyderabad).
    * *2027 (Within 12-Month Window):* Benchtop DMLS & TVAC testing + `35 km` Balloon Flight Data + DPIIT Startup Incorporation + Complete Specification + Form 9 (Early Publication) + Form 18A (Expedited Examination).
    * *2028 Target:* Targeted Patent Grant + Orbital CubeSat demonstration.
    * *Funding Ladder:* VJ-Hub & MSME VJTBI -> DST NIDHI-PRAYAS (`iTIC IIT-H`) -> IN-SPACe Seed Fund (`up to ₹1 Cr`) & TAF (`₹500 Cr` corpus) -> iDEX SPARK (`up to ₹1.5 Cr`) / iDEX Prime (`₹10 Cr`). Explicit disclosure: *Final commercial BOM and retail pricing depend on finalized DMLS vendor quotes and payload sizing.*

### FR-08: VNR VJIET Origin & Multi-Track Technical Dossier Console (`/contact`) (`MUST`)
* **User Story:** As a prospective defense partner, investor, or rideshare collaborator, I want to submit my mission envelope requirements and receive immediate confirmation with a tracking reference ID.
* **Requirements:**
  * **Institutional Origin Panel:** VNR VJIET campus credentials (est. `1995`, `21-acre` campus, `NAAC A++ 3.68/4.0`, `NIRF 151-200`, VJ-Hub `16` active / `18` graduated startups, `MSME VJTBI & ED Cell`, `AICTE IDEA Lab`, `Department of Mechanical Engineering` with `36` faculty, `>80%` PhDs, `36-workstation` Additive Manufacturing Lab, CNC Lab, Centre for Composite Materials, High Energy Absorption Structures facility).
  * **Interactive Inquiry & Technical Dossier Form:**
    * Track Selector (4 tracks): `Defense / UAV / HAPS`, `CubeSat / NewSpace`, `Balloon Flight Rideshare`, `Incubator / Grant / Investor`.
    * Inputs with explicit `<label>` above every field: Full Name, Organization / Agency, Work Email, Target Payload Temperature & Envelope Notes (optional preset helper).
    * Validated via Zod schema; accessible inline field errors; tactile submission state; renders inline **Tactical Confirmation Receipt** with unique Reference ID (`STT-XXXXXX`), track tag, and copyable summary (zero `alert()`, zero `localStorage`).
  * **Footer:** `© 2026 Stratos Thermal Technologies • Incubated at VNR VJIET, Hyderabad, Telangana • Founder & Inventor: Pranay Rao Shirsat • Patent Pending Roadmap (2028 Grant Target)`.

### FR-09: Research & Milestones Drawer (`SHOULD`)
* **Requirements:** Accessible slide-over drawer summarizing the Form 2 Provisional Specification disclosure scope, MATLAB `t = 58.0 s` (`99.7%` melted) heat-spreading verification, and Hyderabad stratospheric balloon test plan without cluttering main route layouts.

---

## 7. Non-Functional Requirements

| Category | Requirement & Target | Verification Method |
| :--- | :--- | :--- |
| **Performance (CWV)** | `LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`, Lighthouse Performance `>= 90` | `lighthouse_audit.py` on production build |
| **Accessibility** | WCAG 2.1 AA minimum (`4.5:1` body text contrast, `3:1` large text), full keyboard nav, focus trap on drawers/modals, `prefers-reduced-motion` honored | `accessibility_checker.py` + manual keyboard pass |
| **Responsiveness** | Zero horizontal overflow from `375px` mobile through `1440px+` ultrawide | Playwright viewport checks (`375px`, `768px`, `1440px`) |
| **SEO & AI Discovery** | Unique `<title>`, meta description, canonical URLs per route, OpenGraph image, `sitemap.xml`, `robots.txt`, JSON-LD (`Organization` & `ResearchProject`) | `seo_checker.py` + `next build` inspection |
| **Security & Privacy** | Zero client-exposed secrets, Zod server/client validation, HTML sanitization, HTTP security headers (`X-Frame-Options`, `CSP`, `Referrer-Policy`), no `localStorage` | `security_scan.py` |
| **Copy & Design Hygiene** | Zero em-dashes (`—`) or separator en-dashes (`–`), zero purple/violet hues, single primary CTA intent (`Request Technical Dossier`), Data Honesty pills on 100% of metrics | Automated grep/lint check + `ux_audit.py` |

---

## 8. Engineering Asset Slot Specification

| Asset ID | Target Path | Usage Location | Fallback Behavior (When Absent) |
| :--- | :--- | :--- | :--- |
| `fig1_isometric` | `/public/images/fig1_isometric.png` | `/technology` & Hero Cutaway Card | Interactive 4-Layer Precision Isometric Schematic SVG |
| `fig2_front` | `/public/images/fig2_front.png` | `/technology` CAD View Tab (`Front`) | Precision Dimensioned Front Elevation Vector (`100 × 150 mm`) |
| `fig3_top` | `/public/images/fig3_top.png` | `/technology` CAD View Tab (`Top`) | Precision Top Cutaway Bay Vector (`48 × 48 mm` bay + `12 mm` wall) |
| `fig4_side` | `/public/images/fig4_side.png` | `/technology` CAD View Tab (`Side`) | Precision Side Thermal Stack Vector (`12 mm` shell + bellows) |
| `fig5_matlab` | `/public/images/fig5_matlab.png` | `/validation` Chart A Side Panel / Toggle | Live Recharts ComposedChart (`t = 0-58.0 s`, `99.7%` melted) |

---

## 9. Success Metrics (Post-Launch KPIs)

1. **Technical Dossier Conversion Rate:** Qualified dossier submissions across Defense/HAPS, CubeSat, Rideshare, and Investor tracks.
2. **Interactive Engagement Depth:** Percentage of sessions interacting with the 4-Layer Cutaway Mode Switcher or Defense Heater Trade-Off Sandbox.
3. **Engineering Accuracy Audit:** `100%` of numeric specs paired with valid Data Honesty badges and `0` unverified TAM/BOM claims.
4. **Core Web Vitals & Audit Score:** `0` critical security/lint issues, `>= 90` Lighthouse scores across Performance, Accessibility, Best Practices, and SEO.
