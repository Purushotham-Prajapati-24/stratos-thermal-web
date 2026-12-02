# Phased Execution Roadmap — Stratos Thermal Technologies Website

| Metadata | Value |
| :--- | :--- |
| **Document Status** | Approved Delivery Roadmap (v1.0) |
| **Total Phases** | 6 Sequential Phases (Phase 0 through Phase 5 / Phase X) |
| **Execution Plan Reference** | See root [stratos-thermal-website.md](../stratos-thermal-website.md) for atomic task breakdown |

---

## Phase Overview

```mermaid
flowchart LR
    P0["Phase 0: Git, DESIGN.md & Scaffold"] --> P1["Phase 1: Domain Data, Types & Shell"]
    P1 --> P2["Phase 2: Interactive Engineering Engines"]
    P2 --> P3["Phase 3: Multi-Route Pages, API & SEO"]
    P3 --> P4["Phase 4: Real Asset Slots, Motion & Copy Audit"]
    P4 --> P5["Phase 5 (Phase X): Tests, Security, CWV & Deploy"]
```

---

## Phase 0: Repository Governance, `DESIGN.md` Gate & Project Scaffold

* **Objective:** Establish version control discipline, lock visual tokens in root `DESIGN.md`, and initialize the Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 codebase without disturbing `.agents/`, `Docs/`, or reference PDFs.
* **Prerequisites:** Node.js `v22.17.1+`, `npm 10+`, Python `3.12+` (verified locally).
* **Key Deliverables:**
  1. Git repository initialized (`git init`) with dedicated branch `feature/stratos-thermal-website`.
  2. Root `DESIGN.md` and `Docs/Design.md` authored per `.agents/skills/design-spec` (YAML frontmatter tokens `#0B0C0E`, `#121417`, `#262A31`, `#F56A28`, `#78B7D0`, `#E5484D`, `#3FB984`, `Archivo`, `IBM Plex Sans`, `IBM Plex Mono`, `0px-2px` corners, GSAP + Motion separation).
  3. Next.js 16 App Router project scaffolded with `tsconfig.json` (`strict: true`, `noUncheckedIndexedAccess: true`), Tailwind v4 `@theme` in `src/app/globals.css`, `@phosphor-icons/react`, `motion`, `gsap`, `recharts`, `zod`, `clsx`, `tailwind-merge`, `vitest`, and `@playwright/test`.
  4. Verified React 19 peer compatibility for `recharts` and clean `npm run build` smoke pass on baseline template.
* **Exit Gate:** `DESIGN.md` exists at root, branch is `feature/stratos-thermal-website`, `npx tsc --noEmit` and `npm run build` pass on starter scaffold.
* **Rollback Strategy:** Reset scaffolded source folders while preserving `.agents/`, `Docs/`, and `DESIGN.md`.

---

## Phase 1: Core Domain Data, Type Contracts & Tactical Shell

* **Objective:** Encode 100% of verified Stratos Thermal engineering data, Data Honesty verification taxonomy, shared UI primitives, and the persistent navigation/footer shell.
* **Prerequisites:** Phase 0 complete.
* **Key Deliverables:**
  1. **Domain Types (`src/types/aerospace.ts`):** `VerificationLevel` union, `VerifiedMetric`, `SystemPillar`, `ThermalLayer`, `CutawayMode`, `DefenseUseCase`, `HeaterProfile`, `RoadmapStage`, `SimulationPoint`, `CompetitiveEntry`, `InquiryTrack`.
  2. **Single-Source Engineering Datasets (`src/data/*`):**
     * `metrics.ts` (Hero 4-metric HUD + environmental bounds `-50°C to -75°C`, `< 10 hPa`, `> 90%` convection drop)
     * `systems.ts` (`STRATOS-1.5U`, `TPMS-GYROID`, `STRATOS-DUAL`, `STRATOS-BREATHE`, 4-layer stack, Honeycomb vs TPMS CAD comparison)
     * `defense.ts` (Ladakh/Siachen UAV `35%`/`40%` limits, CSIR-NAL HAPS, CubeSat eclipses, Cold-Chain, iDEX/T-Hub grants)
     * `balloon.ts` (StartupWire comparison, TIFR NBF Hyderabad, Dhruva/Halo/Serendipity/Red Balloon Aerospace, 4-stage roadmap incl. Rockoon N₂O `0.7 MPa`)
     * `validation.ts` (MATLAB `t = 0..58.0 s` curve reaching `99.7%` / `109.3°C`, Dual-Zone `0..240 min` illustrative target profile, 5-way competitive matrix)
     * `institution.ts` (VNR VJIET `NAAC A++ 3.68/4.0`, `NIRF 151-200`, VJ-Hub, MSME VJTBI, IDEA Lab, `36`-workstation Additive Lab, `2026-2028` Form 2 -> 2028 Patent & Grant ladder)
  3. **Core UI Primitives (`src/components/ui/`):** `VerificationPill`, `TacticalPanel`, `TelemetryMetric`, `ActionButton`, `EngineeringAssetSlot`.
  4. **Layout Shell (`src/components/layout/`):** `TacticalHeader` (6 single-line nav links + `TRL 3-4 | VNR VJIET HYDERABAD` + single `Request Technical Dossier` CTA + mobile drawer), `TacticalFooter`, `ResearchDrawer`, `MotionReveal`, and `src/app/layout.tsx` (`Archivo` + `IBM Plex Sans` + `IBM Plex Mono` via `next/font/google`).
* **Exit Gate:** `tests/unit/data-honesty.test.ts` passes (`100%` verified tags, `0` em-dashes, `0` banned claims), single-line desktop nav verified visually.

---

## Phase 2: Interactive Engineering Engines & Telemetry Visualizations

* **Objective:** Implement all client-side interactive hardware simulators, calculators, and Recharts visualizations with full unit test coverage and zero `375px` overflow.
* **Prerequisites:** Phase 1 complete.
* **Key Deliverables:**
  1. **4-Layer Cutaway Explorer & System Pillar Switcher (`CutawayExplorer.tsx`, `SystemPillarSelector.tsx`):**
     * Mode toggle (`Ascent Charging` / `Stratospheric Cold-Soak` / `Multi-Day Breathe [CONCEPTUAL - UNVALIDATED]`).
     * Layer A-D selector displaying exact material/thermal dimensions and heat-flow visualization.
     * Orthographic CAD View selector (`Schematic`, `fig1_isometric`, `fig2_front`, `fig3_top`, `fig4_side`).
  2. **Passive vs. Active Heater Trade-Off Sandbox (`src/lib/heater-calculator.ts` + `HeaterTradeoffSandbox.tsx`):**
     * Mission Profile selector (`1.5U CubeSat`, `High-Altitude Tactical UAV`, `Solar HAPS`), Duration slider (`2-8 hrs`), Heater Power slider (`10-60 W`).
     * Live calculation of Electrical Energy Saved (`Wh`), Target Mass Impact, and Single-Point Failure Elimination tagged `[PARAMETRIC ENGINEERING MODEL - NOT FLIGHT MEASURED]`.
  3. **Live Telemetry Charts (`MatlabHeatSpreadChart.tsx`, `DualZoneFlightChart.tsx`):**
     * Chart A (`ComposedChart`, `0-58.0 s`, `99.7%` melted, `109.3°C` peak, `[MATLAB HEAT-SPREAD MODEL]`, explicit non-cold-soak disclaimer + `fig5_matlab.png` slot).
     * Chart B (`LineChart`, `0-240 min`, Unprotected Boom Raw PCM vs Stratos Regulated Core `+5°C to +25°C`, `[ILLUSTRATIVE TARGET FLIGHT PROFILE]`).
  4. **Unit Tests:** `heater-calculator.test.ts` covering boundary clamping, precision, and output consistency.
* **Exit Gate:** All interactive islands mount cleanly in isolation, Recharts render at `375px` and `1440px` without console warnings or zero-height collapse, and unit tests pass.

---

## Phase 3: Multi-Route Pages, Dossier Inquiry API & Technical SEO

* **Objective:** Assemble all six production routes, implement the Zod-validated Dossier Inquiry Console (`POST /api/inquiries`), and wire complete SEO/GEO metadata.
* **Prerequisites:** Phase 2 complete.
* **Key Deliverables:**
  1. **Executive Landing Page (`/`):** Cohesive vertical narrative integrating Hero + 4-Metric HUD -> Bifurcated Trust Strip -> Sub-Zero Bottleneck -> 4 System Pillars + Interactive Cutaway Preview -> Defense & Balloon Horizon Highlights -> Simulation & IP Snapshot -> Technical Dossier CTA.
  2. **Deep-Dive Routes:**
     * `/technology`: Complete Dual-Embodiment (`Honeycomb` vs `TPMS Gyroid`) Spec Matrix + Full Cutaway Explorer & CAD Views.
     * `/defense`: 4 Defense Use Cases + Full Heater Trade-Off Sandbox + iDEX/T-Hub/DISC/ADITI/Seva First Pathway Panel.
     * `/balloon-scope`: StartupWire Cost Matrix (`HALE` vs `Stratos Balloon` vs `LEO`) + 4-Stage Hyderabad TIFR & Rockoon Roadmap.
     * `/validation`: Side-by-side Chart A & Chart B + 5-Way Competitive Matrix + 2026-2028 IP & Grant Ladder + Research & Milestones Drawer trigger.
     * `/contact`: Full VNR VJIET Campus & Lab Capabilities Panel + 4-Track `DossierInquiryForm`.
  3. **Lead Capture API (`src/schemas/inquiry.schema.ts` + `src/app/api/inquiries/route.ts`):**
     * Shared Zod validation (`track`, `name`, `organization`, `email`, `targetTempEnvelope`, `honeypot`).
     * Optional `Resend` dispatch when env vars present; deterministic `STT-YYYYMMDD-XXXX` tactical receipt in preview/local mode.
  4. **SEO & Metadata (`src/lib/seo.ts`, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`):**
     * Per-route canonical metadata + JSON-LD (`Organization` + `ResearchProject`).
* **Exit Gate:** Every route renders `200 OK`, inquiry submission works end-to-end (client error states + valid submission receipt), `sitemap.xml` and `robots.txt` build cleanly.

---

## Phase 4: Asset Drop-In Verification, Motion Choreography & Copy Audit

* **Objective:** Polish visual depth, motion restraint, and drop-in engineering asset support (`fig1`..`fig5`), and run an exhaustive copy/a11y self-audit.
* **Prerequisites:** Phase 3 complete.
* **Key Deliverables:**
  1. **Drop-In CAD & MATLAB Asset Readiness:** Verify `EngineeringAssetSlot` renders crisp `next/image` frames when `fig1_isometric.png` through `fig5_matlab.png` are present in `public/images/`, and renders dimensioned vector engineering schematics when absent.
  2. **Motion Choreography:** Apply staggered `MotionReveal` entrances (`transform` + `opacity` only) guarded by `useReducedMotion()`. Verify zero `window.addEventListener('scroll')`.
  3. **Strict Anti-Slop & Copy Audit (`Rules.md` Compliance):**
     * Zero em-dashes (`—`) or separator en-dashes (`–`) across every route.
     * Zero purple/violet/indigo utilities.
     * Eyebrow count `<= ceil(sectionCount / 3)` on every route.
     * Single primary CTA label (`Request Technical Dossier`).
     * Accessible `<label>` above every input, contrast audit `>= 4.5:1`.
* **Exit Gate:** Manual and scripted audit passes with zero rule violations across all 6 routes.

---

## Phase 5 (Phase X): Automated Testing, Security, Performance & Deployment

* **Objective:** Execute full automated verification suite (`Vitest`, `Playwright`, AG Kit Python audits, Lighthouse, Production build) and prepare deployment to Vercel / Cloudflare Pages.
* **Prerequisites:** Phase 4 complete.
* **Key Deliverables:**
  1. **Unit & Schema Tests:** `npm run test` (`Vitest`) — `100%` pass.
  2. **E2E Cross-Viewport Tests (`Playwright`):** Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`375×812`) — verify zero horizontal scroll, cutaway state changes, calculator math updates, chart SVG rendering, drawer Escape handling, and dossier submission receipt.
  3. **AG Kit Verification Scripts:**
     * `npm run lint && npx tsc --noEmit`
     * `python .agents/scripts/verify_all.py . --url http://localhost:3000` (Security scan, UX audit, Accessibility checker, SEO checker, Lighthouse audit, Playwright checks).
  4. **Production Build & Deployment Guide:** Verify `npm run build` (`next build`) exits `0`, configure `vercel.json` / security headers in `next.config.ts`, and verify `.env.example` documentation.
* **Exit Gate:** `verify_all.py` and `npm run build` pass with zero critical blockers; Phase X completion marker recorded in [stratos-thermal-website.md](../stratos-thermal-website.md).
