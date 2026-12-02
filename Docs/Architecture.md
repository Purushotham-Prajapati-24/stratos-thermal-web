# System & Application Architecture — Stratos Thermal Technologies

| Metadata | Value |
| :--- | :--- |
| **Document Status** | Approved Architecture Baseline (v1.0) |
| **Architecture Style** | RSC-First Multi-Route Next.js Application with Isolated Client Engineering Islands |
| **Target Design Gate** | Root `DESIGN.md` (Required before UI coding) |

---

## 1. High-Level System Architecture

The Stratos Thermal Technologies platform separates static, SEO-indexed engineering documentation (rendered via **React Server Components**) from interactive hardware explorers, parametric calculators, live Recharts telemetry, and dossier submission workflows (rendered in isolated **`"use client"` leaf islands**).

```mermaid
flowchart TD
    User["Evaluator / Engineer / Investor Browser"] --> Edge["Vercel Edge / Static CDN"]
    Edge --> Router["Next.js 16 App Router (RSC Shell)"]

    subgraph ServerLayer["Server Components & Static Generation"]
        Router --> Routes["6 Routes: /, /technology, /defense, /balloon-scope, /validation, /contact"]
        Router --> SEO["Metadata API + JSON-LD + sitemap.ts + robots.ts"]
        Routes --> DataReg["Typed Domain Data Registry (src/data/*)"]
        DataReg --> HonestyTypes["VerificationLevel Type Contracts (src/types/*)"]
    end

    subgraph ClientIslands["Isolated Interactive Client Islands"]
        Routes --> Cutaway["4-Layer Cutaway Explorer + CAD Asset Slot"]
        Routes --> Sandbox["Passive vs Active Heater Trade-Off Sandbox"]
        Routes --> Charts["Recharts Telemetry (Chart A MATLAB + Chart B Flight)"]
        Routes --> Console["Dossier Request Console & Research Drawer"]
    end

    subgraph AssetsAndAPI["Assets & Lead Dispatch"]
        Cutaway --> AssetFiles["public/images/fig1..4.png or Vector CAD Fallback"]
        Charts --> MatlabAsset["fig5_matlab.png Toggle Slot"]
        Console --> Schema["Shared Zod Validation (src/schemas/inquiry.schema.ts)"]
        Schema --> API["POST /api/inquiries Route Handler"]
        API --> Resend["Resend Email Dispatch (when RESEND_API_KEY set)"]
        API --> Fallback["Graceful Preview Receipt (no secret dependency)"]
    end
```

---

## 2. Information Architecture & Route Map

The application translates the dual Red Balloon benchmark architecture into **six focused routes**, preserving an executive overview funnel on `/` while dedicating deep engineering space to each domain:

| Route | Nav Label | Primary Purpose | Key Interactive / Visual Components |
| :--- | :--- | :--- | :--- |
| `/` | `Overview` | Executive defense & near-space thesis funnel | Hero + 4-Metric HUD, Bifurcated Trust Strip, Sub-Zero Bottleneck, 4-System Pillar Switcher + Cutaway Preview, Defense & Balloon Highlights, Dossier CTA |
| `/technology` | `Technology` | Deep hardware architecture & 4-layer thermal stack | Full 4-Layer Cutaway Explorer (3 operating modes), Unified Honeycomb vs TPMS Gyroid Dual Spec Matrix, Orthographic CAD View Tabs (`fig1` to `fig4`) |
| `/defense` | `Defense & HAPS` | Operational defense mission vertical & trade-off calculator | Ladakh/Siachen UAV, CSIR-NAL HAPS, Defense CubeSat, Emergency Cold-Chain use cases + Interactive Heater Trade-Off Sandbox + iDEX/T-Hub Alignment |
| `/balloon-scope` | `Balloon & Rockoon` | Stratospheric expansion & Hyderabad TIFR corridor | HALE vs Stratos vs LEO Comparison, 4-Stage Near-Space Roadmap (TIFR NBF -> Payload Hosting -> Rockoon N₂O/Avionics -> Cold-Chain) |
| `/validation` | `Validation & IP` | Simulation proof, competitive landscape & 2026-2028 IP | Chart A (MATLAB `58.0 s` melt), Chart B (Dual-Zone target profile), 5-Solution Competitive Matrix, Form 2 -> 2028 Patent & Grant Ladder |
| `/contact` | `VNR VJIET & Contact` | Institutional R&D origin & conversion console | VNR VJIET Campus & Lab Capabilities Panel (VJ-Hub, MSME VJTBI, IDEA Lab, Additive Lab) + 4-Track Technical Dossier Request Console |

*(Plus system SEO routes: `/sitemap.xml` via `src/app/sitemap.ts`, `/robots.txt` via `src/app/robots.ts`, and dynamic social share card via `src/app/opengraph-image.tsx`.)*

---

## 3. Target Directory & Module Layout

Following `.agents/skills/frontend-architecture` and `.agents/skills/app-builder/scaffolding.md`, code is strictly separated by responsibility (`app/` routes -> `components/` UI -> `lib/` pure logic -> `data/` typed facts -> `schemas/` Zod validation -> `types/` domain contracts):

```text
stratos-thermal-web/ (workspace root d:\Pranay\)
├── Docs/
│   ├── PRD.md
│   ├── Phases.md
│   ├── TechStack.md
│   ├── Rules.md
│   └── Architecture.md
├── DESIGN.md                              # Mandatory visual token source-of-truth (created Phase 0)
├── stratos-thermal-website.md             # Root executable implementation plan
├── public/
│   └── images/                            # Drop-in engineering assets (optional at boot, fallback active)
│       ├── fig1_isometric.png             # Isometric 1.5U CAD cutaway
│       ├── fig2_front.png                 # Orthographic front view
│       ├── fig3_top.png                   # Orthographic top view
│       ├── fig4_side.png                  # Orthographic side view
│       └── fig5_matlab.png                # 4-panel MATLAB lattice plot
├── src/
│   ├── app/
│   │   ├── layout.tsx                     # Root HTML, next/font, global metadata, JSON-LD, Header/Footer
│   │   ├── globals.css                    # Tailwind v4 @import + @theme tokens + reduced-motion guards
│   │   ├── page.tsx                       # / (Executive Overview)
│   │   ├── technology/page.tsx            # /technology
│   │   ├── defense/page.tsx               # /defense
│   │   ├── balloon-scope/page.tsx         # /balloon-scope
│   │   ├── validation/page.tsx            # /validation
│   │   ├── contact/page.tsx               # /contact
│   │   ├── api/inquiries/route.ts         # Zod-validated POST dossier inquiry handler
│   │   ├── sitemap.ts                     # Dynamic XML sitemap
│   │   ├── robots.ts                      # Crawler policy
│   │   ├── opengraph-image.tsx            # Dynamic 1200x630 aerospace OG card
│   │   └── not-found.tsx                  # Tactical 404 recovery route
│   ├── components/
│   │   ├── layout/
│   │   │   ├── TacticalHeader.tsx         # Sticky nav + mobile slide-over drawer + Dossier trigger
│   │   │   ├── TacticalFooter.tsx         # VNR VJIET attribution & patent roadmap footer
│   │   │   ├── ResearchDrawer.tsx         # Slide-over Form 2 / MATLAB / TIFR summary drawer
│   │   │   └── MotionReveal.tsx           # Isolated 'use client' wrapper honoring useReducedMotion
│   │   ├── ui/
│   │   │   ├── VerificationPill.tsx       # Data Honesty badge component (strict enum variants)
│   │   │   ├── TacticalPanel.tsx          # Zero/2px radius industrial panel surface
│   │   │   ├── TelemetryMetric.tsx        # Tabular-nums mono KPI readout + VerificationPill
│   │   │   ├── EngineeringAssetSlot.tsx   # Auto-switches PNG screenshot vs precision vector CAD schematic
│   │   │   └── ActionButton.tsx           # Contrast-locked primary amber / secondary outline CTAs
│   │   ├── interactive/
│   │   │   ├── CutawayExplorer.tsx        # 'use client' 4-Layer Cutaway + 3 Operating Modes + CAD tabs
│   │   │   ├── SystemPillarSelector.tsx   # 'use client' 4-pillar taxonomy selector
│   │   │   ├── HeaterTradeoffSandbox.tsx  # 'use client' Parametric Active vs Passive calculator
│   │   │   ├── MatlabHeatSpreadChart.tsx  # 'use client' Recharts ComposedChart (Chart A)
│   │   │   ├── DualZoneFlightChart.tsx    # 'use client' Recharts LineChart (Chart B)
│   │   │   └── DossierInquiryForm.tsx     # 'use client' 4-track Zod form + inline tactical receipt
│   │   └── sections/                      # Server-rendered domain sections composed by pages
│   │       ├── HeroSection.tsx
│   │       ├── EcosystemTrustStrip.tsx
│   │       ├── SubZeroBottleneck.tsx
│   │       ├── DualSpecMatrix.tsx
│   │       ├── DefenseUseCases.tsx
│   │       ├── IdexAlignmentStrip.tsx
│   │       ├── BalloonComparisonSection.tsx
│   │       ├── StratosphericRoadmap.tsx
│   │       ├── CompetitiveMatrix.tsx
│   │       ├── IpGrantRoadmap.tsx
│   │       └── CampusOriginPanel.tsx
│   ├── data/                              # Single-source verified domain constants
│   │   ├── metrics.ts                     # Hero HUD & environmental bounds
│   │   ├── systems.ts                     # 4 system pillars + 4-layer enclosure spec + CAD comparison
│   │   ├── defense.ts                     # 4 defense use cases, mission presets & iDEX programs
│   │   ├── balloon.ts                     # StartupWire comparison, TIFR NBF & 4-stage roadmap
│   │   ├── validation.ts                  # MATLAB t=0..58.0s dataset, Chart B curve & competitive matrix
│   │   └── institution.ts                 # VNR VJIET stats, labs & IP 2026-2028 milestones
│   ├── lib/                               # Pure deterministic business logic (unit tested)
│   │   ├── cn.ts                          # clsx + tailwind-merge
│   │   ├── heater-calculator.ts           # Pure parametric trade-off math
│   │   ├── reference-id.ts                # Deterministic tactical confirmation ID generator
│   │   └── seo.ts                         # JSON-LD Organization/ResearchProject & Metadata helpers
│   ├── schemas/
│   │   └── inquiry.schema.ts              # Shared Zod contract for client & POST /api/inquiries
│   └── types/
│       └── aerospace.ts                   # Strict TypeScript domain interfaces & VerificationLevel
├── tests/
│   ├── unit/
│   │   ├── heater-calculator.test.ts      # Parametric energy math & edge case verification
│   │   ├── inquiry-schema.test.ts         # Zod validation & sanitization assertions
│   │   └── data-honesty.test.ts           # Ensures 100% of metrics/datasets carry valid pills & zero em-dashes
│   └── e2e/
│       └── stratos-flows.spec.ts          # Playwright 375px overflow, cutaway, calculator, chart & form checks
├── next.config.ts
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

---

## 4. Type-Safe Data Honesty & Domain Modeling

To prevent accidental "unverified claim leakage" in code, `src/types/aerospace.ts` enforces compile-time Data Honesty tagging across every data structure:

```typescript
export type VerificationLevel =
  | "PROVISIONAL_SPEC"
  | "CAD_ARCHITECTURE"
  | "MATLAB_HEAT_SPREAD_MODEL"
  | "DESIGN_TARGET"
  | "CONCEPTUAL_UNVALIDATED"
  | "PARAMETRIC_ENGINEERING_MODEL"
  | "ILLUSTRATIVE_TARGET_PROFILE";

export interface VerifiedMetric {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly detail: string;
  readonly verification: VerificationLevel;
}
```

Any metric passed into `TelemetryMetric` or `HeroSection` **requires** a valid `VerificationLevel`. Unit tests in `tests/unit/data-honesty.test.ts` further assert at CI time that:
1. Every dataset entry in `src/data/` carries a valid `verification` tag.
2. Zero prohibited strings (`$5.8B`, `+3 to +4 hours`, `spraybot`, `rover`, `pneumatic arm`, or raw em-dashes `—`) exist in visible copy arrays.

---

## 5. Interactive Subsystem Designs

### 5.1 4-Layer Cutaway Explorer & Asset Slot Engine
* **State Machine (`CutawayExplorer.tsx`):**
  * `activeMode`: `'ascent'` (`+15°C to +30°C` Endothermic Melt) | `'cold-soak'` (`-60°C` Exothermic Release, `0 W`) | `'breathe'` (`STRATOS-BREATHE` Bimetallic Louvers `[CONCEPTUAL - UNVALIDATED]`).
  * `activeLayer`: `'A' | 'B' | 'C' | 'D'` (defaults to `'C'` TPMS Gyroid + PCM core).
  * `activeView`: `'schematic' | 'fig1_isometric' | 'fig2_front' | 'fig3_top' | 'fig4_side'`.
* **EngineeringAssetSlot (`EngineeringAssetSlot.tsx`):**
  * Attempts to render real CAD PNGs (`fig1_isometric.png` .. `fig5_matlab.png`) when `assetExists` is enabled or image loads cleanly.
  * When PNGs are not yet dropped into `public/images/`, cleanly handles `onError` / pre-configured manifest (`src/data/assets.ts`) to display a **high-precision dimensioned SVG vector schematic** (showing exact `100 × 100 × 150 mm`, `12.0 mm` shell, `48 × 48 × 98 mm` bay, and thermal flow vectors matching `activeMode`) with an explicit unobtrusive engineering slot caption (`ASSET SLOT: public/images/fig1_isometric.png`).

### 5.2 Passive vs. Active Heater Trade-Off Sandbox
* **Pure Logic (`src/lib/heater-calculator.ts`):**
  * Inputs:
    * `profileId`: `'cubesat-1.5u' | 'tactical-uav' | 'solar-haps'` (sets realistic baseline defaults and contextual operational notes).
    * `durationHours`: clamped `2` to `8` hours (step `0.5`).
    * `heaterWatts`: clamped `10` to `60` W (step `5`).
  * Outputs:
    * `energySavedWh = heaterWatts * durationHours` (e.g., `30 W * 4 h = 120 Wh`).
    * `activeCircuitRisk`: `'Eliminated (0 W Passive)'` vs `'Active Heater Dependency'`.
    * `massImpactLabel`: `'Target up to ~60% auxiliary thermal battery mass reduction'` (explicitly qualitative target, never fabricated gram-exact BOM claims).
    * `tag`: `'PARAMETRIC_ENGINEERING_MODEL'` -> renders `[PARAMETRIC ENGINEERING MODEL - NOT FLIGHT MEASURED]`.

### 5.3 Dossier Inquiry Console & API Flow

```mermaid
sequenceDiagram
    actor Evaluator
    participant Form as DossierInquiryForm (Client)
    participant Schema as inquiry.schema.ts (Zod)
    participant API as POST /api/inquiries
    participant Mail as Resend / Fallback

    Evaluator->>Form: Selects Track + enters Name, Org, Email, Envelope Notes
    Form->>Schema: Client-side validation
    alt Validation fails
        Schema-->>Form: Field-level WCAG AA inline error messages
    else Valid payload
        Form->>API: fetch('/api/inquiries', POST JSON)
        API->>Schema: Server-side re-validation + honeypot check
        API->>Mail: Dispatch if RESEND_API_KEY configured, else preview mode
        Mail-->>API: Delivery status + Reference ID (STT-YYYYMMDD-XXXX)
        API-->>Form: 200 OK JSON { ok: true, referenceId, timestamp, mode }
        Form-->>Evaluator: Renders inline Tactical Confirmation Receipt
    end
```

---

## 6. Architecture Decision Records (ADRs)

### ADR-001: Multi-Route Next.js 16 App Router Over Single-File React Artifact
* **Status:** Accepted
* **Context:** The research PDF proposed a single-file `.jsx` Claude Artifact followed by Next.js App Router conversion for public deployment.
* **Decision:** Build the multi-route Next.js 16 App Router application directly with RSC + isolated client islands.
* **Trade-offs:** Slightly higher initial scaffold setup compared to one `.jsx` file, in exchange for full per-route SEO, `sitemap.ts`, server-side API inquiry handling, strict TypeScript domain safety, and zero refactoring later.

### ADR-002: Pure Tailwind v4 Custom Aerospace Primitives Over shadcn/ui or Material
* **Status:** Accepted
* **Context:** Defense-tech credibility requires sharp `0px-2px` geometry, dark `#070B12` operational surfaces, and freedom from recognizable SaaS card templates.
* **Decision:** Author custom primitives in Tailwind v4 `@theme` anchored by root `DESIGN.md`, using `@phosphor-icons/react` exclusively.
* **Trade-offs:** Modal/drawer focus traps must be explicitly implemented and verified in E2E tests, gaining complete visual distinction and minimal CSS bundle footprint.

### ADR-003: Compile-Time Verification Badges & Hybrid PNG/Vector Asset Slots
* **Status:** Accepted
* **Context:** Defense reviewers disqualify startups that blur simulated metrics with flight tests or ship broken placeholder screenshots.
* **Decision:** Bake `VerificationLevel` into TypeScript data types and route all `fig1`..`fig5` slots through `EngineeringAssetSlot` with real vector schematics until PNGs are dropped into `public/images/`.
* **Trade-offs:** Slightly stricter data schema maintenance in `src/data/`, completely eliminating accidental unbadged claims or broken image icons.

### ADR-004: Zero-Database Env-Gated Lead Capture (`POST /api/inquiries`)
* **Status:** Accepted
* **Context:** MVP requires instant deployment without managing PostgreSQL servers, while supporting real email alerts when credentials are provided.
* **Decision:** Implement a stateless Zod-validated Next.js Route Handler calling Resend when `RESEND_API_KEY` is present and returning a deterministic preview confirmation receipt otherwise.
* **Trade-offs:** Leads are emailed rather than stored in a SQL table in v1.0; adding Supabase/PostgreSQL persistence in a future phase requires touching only `src/app/api/inquiries/route.ts`.

### ADR-005: ASCII Hyphen Normalization in Visible UI Copy
* **Status:** Accepted
* **Context:** Workspace `frontend-design` pre-flight enforcement strictly prohibits em-dashes (`—`) and separator en-dashes (`–`) in visible UI strings.
* **Decision:** Standardize all visible UI copy, labels, pills, and numeric ranges (`TRL 3-4`, `151-200`, `-50°C to -75°C`, `2026-2028`) to use ASCII hyphens (`-`), commas, colons, or periods, enforced by automated unit tests (`data-honesty.test.ts`).
* **Trade-offs:** Minor editorial adjustment compared to raw PDF prose, guaranteeing zero Pre-Flight Check rejections.
