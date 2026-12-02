# Implementation Plan: Stratos Thermal Technologies Website

> **Plan Slug:** `stratos-thermal-website` (Project Root Executable Plan)  
> **Project Type:** `WEB` (Multi-Route Next.js 16 + React 19 + TypeScript + Tailwind CSS v4)  
> **Governing Docs:** [PRD.md](./Docs/PRD.md) | [TechStack.md](./Docs/TechStack.md) | [Architecture.md](./Docs/Architecture.md) | [Rules.md](./Docs/Rules.md) | [Phases.md](./Docs/Phases.md)

---

## 1. Overview

Build the production web platform for **Stratos Thermal Technologies** (incubated at VNR VJIET, Hyderabad; Founder & Inventor: Pranay Rao Shirsat). The platform synthesizes **Red Balloon Security's** dark defense-hardware authority ("protect avionics from within" 4-layer cutaway storytelling and tactical surveillance verticals) with **Red Balloon Aerospace's** Indian near-space platform taxonomy (`STRATOS-1.5U`, `TPMS-GYROID`, `STRATOS-DUAL`, `STRATOS-BREATHE`) and Hyderabad TIFR balloon corridor roadmap.

Crucially, the site enforces **Defense UI/UX Data Honesty**: every engineering claim carries an explicit verification pill (`[PROVISIONAL SPEC]`, `[CAD ARCHITECTURE]`, `[MATLAB HEAT-SPREAD MODEL]`, `[DESIGN TARGET]`, `[CONCEPTUAL - UNVALIDATED]`), separating verified transient lattice simulations (`99.7%` PCM melted at `t = 58.0 s`) from upcoming `-60°C` cold-soak/TVAC milestones and unverified commercial TAM/BOM claims.

---

## 2. Success Criteria

1. **6 Clean Routes Deployed:** `/`, `/technology`, `/defense`, `/balloon-scope`, `/validation`, `/contact`, plus `sitemap.xml`, `robots.txt`, and `opengraph-image`.
2. **100% Data Honesty Compliance:** Automated unit test confirms every displayed engineering metric has a valid `VerificationLevel` pill, zero unverified `$5.8B TAM` / `+3 to +4 hr` / IPO fee tables exist, and zero unrelated robotics templates exist.
3. **Zero Anti-Slop Violations:** Root `DESIGN.md` exists before UI coding; zero purple/violet hues; zero em-dashes (`—`) or separator en-dashes (`–`) in visible UI strings; single primary CTA label (`Request Technical Dossier`); sharp `0px-2px` corners.
4. **Interactive Precision:** 4-Layer Cutaway Explorer (3 modes + 4 layers + CAD views), Defense Heater Trade-Off Sandbox, Chart A (`0-58.0 s` MATLAB), Chart B (`0-240 min` target profile), and Zod-validated Dossier Inquiry Console work without `localStorage` or runtime errors.
5. **Production Verification Gate (Phase X):** `npm run lint`, `npx tsc --noEmit`, `Vitest`, `Playwright` (`375px` & `1440px`), `npm run build`, and `.agents/scripts/verify_all.py` all pass cleanly.

---

## 3. Tech Stack Summary

* **Core:** Next.js 16 (App Router, RSC-first), React 19, TypeScript 5.7+ (`strict: true`)
* **Styling & Tokens:** Tailwind CSS v4 (`@theme` in `globals.css`), `clsx`, `tailwind-merge`, `DESIGN.md` at project root
* **Fonts (`next/font/google`):** `Archivo` (Display) + `IBM Plex Sans` (Body) + `IBM Plex Mono` (Telemetry & Dimensions)
* **Icons & Motion:** `@phosphor-icons/react` (exclusive icon family) + `motion/react` (UI state/drawers, `useReducedMotion()`) + `gsap` / `ScrollTrigger` (isolated scrolltelling islands, `gsap.context()` cleanup)
* **Charts & Validation:** `recharts` (isolated client islands) + `zod` (shared client/API validation) + optional `resend` email dispatch
* **Verification:** `vitest`, `@testing-library/react`, `@playwright/test`, AG Kit Python audit suite

---

## 4. Target File Structure

```text
d:\Pranay\
├── DESIGN.md                              # Root design token specification (Phase 0 gate)
├── Docs/
│   ├── PRD.md
│   ├── Phases.md
│   ├── TechStack.md
│   ├── Rules.md
│   └── Architecture.md
├── public/
│   └── images/                            # Optional real PNG drop-ins (fig1..5.png)
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── page.tsx
│   │   ├── technology/page.tsx
│   │   ├── defense/page.tsx
│   │   ├── balloon-scope/page.tsx
│   │   ├── validation/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── api/inquiries/route.ts
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── opengraph-image.tsx
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── layout/ (TacticalHeader, TacticalFooter, ResearchDrawer, MotionReveal)
│   │   ├── ui/ (VerificationPill, TacticalPanel, TelemetryMetric, EngineeringAssetSlot, ActionButton)
│   │   ├── interactive/ (CutawayExplorer, SystemPillarSelector, HeaterTradeoffSandbox, MatlabHeatSpreadChart, DualZoneFlightChart, DossierInquiryForm)
│   │   └── sections/ (HeroSection, EcosystemTrustStrip, SubZeroBottleneck, DualSpecMatrix, DefenseUseCases, IdexAlignmentStrip, BalloonComparisonSection, StratosphericRoadmap, CompetitiveMatrix, IpGrantRoadmap, CampusOriginPanel)
│   ├── data/ (metrics, systems, defense, balloon, validation, institution, assets)
│   ├── lib/ (cn, heater-calculator, reference-id, seo)
│   ├── schemas/ (inquiry.schema.ts)
│   └── types/ (aerospace.ts)
├── tests/
│   ├── unit/ (heater-calculator.test.ts, inquiry-schema.test.ts, data-honesty.test.ts)
│   └── e2e/ (stratos-flows.spec.ts)
├── next.config.ts
├── tsconfig.json
└── vitest.config.ts
```

---

## 5. Dependency Graph

```mermaid
flowchart TD
    T01["T-01: Git Init & Branch"] --> T02["T-02: Root DESIGN.md Gate"]
    T02 --> T03["T-03: Next.js 16 + Tailwind v4 Scaffold"]
    T03 --> T04["T-04: Types, Schemas & Pure Libs"]
    T04 --> T05["T-05: Verified Data Registry"]
    T05 --> T06["T-06: UI Primitives & Layout Shell"]
    T06 --> T07["T-07: 4-Layer Cutaway & Pillar Explorer"]
    T06 --> T08["T-08: Heater Trade-Off Sandbox"]
    T06 --> T09["T-09: Recharts Telemetry (Chart A & B)"]
    T06 --> T10["T-10: Inquiry API & Dossier Console"]
    T07 --> T11["T-11: Home (/) & /technology Pages"]
    T08 --> T12["T-12: /defense & /balloon-scope Pages"]
    T09 --> T13["T-13: /validation & /contact Pages"]
    T10 --> T13
    T11 --> T14["T-14: SEO, Sitemap, OG & Motion Polish"]
    T12 --> T14
    T13 --> T14
    T14 --> T15["T-15: Unit & Playwright E2E Suite"]
    T15 --> T16["T-16: Phase X Security, UX, SEO & Build Gate"]
```

---

## 6. Atomic Task Breakdown (`INPUT -> OUTPUT -> VERIFY`)

### Phase 0: Governance, Design Spec & Project Scaffold

* **`T-01` — Initialize Git & Dedicated Feature Branch**
  * **Agent:** `devops-engineer` | **Skills:** `clean-code`, `powershell-windows` | **Priority:** P0 | **Deps:** None
  * **INPUT:** Workspace root `d:\Pranay\` (`Docs/`, `.agents/`, reference PDF).
  * **OUTPUT:** `.gitignore` excluding `node_modules/`, `.next/`, `.env*`, `playwright-report/`; git repo initialized; active branch `feature/stratos-thermal-website`.
  * **VERIFY:** `git branch --show-current` outputs `feature/stratos-thermal-website`.

* **`T-02` — Author `Docs/Design.md` & Root `DESIGN.md` (Mandatory UI Gate)**
  * **Agent:** `frontend-specialist` | **Skills:** `design-spec`, `frontend-design` | **Priority:** P0 | **Deps:** `T-01`
  * **INPUT:** `Docs/Rules.md` Non-AI color tokens (`#0B0C0E`, `#121417`, `#F56A28`, `#78B7D0`, `#E5484D`, `#3FB984`), typography, chamfered geometry (`0px-2px`), and `.agents/skills/design-spec/SKILL.md`.
  * **OUTPUT:** `d:\Pranay\Docs\Design.md` and synced root `d:\Pranay\DESIGN.md` with YAML frontmatter and GSAP + Motion separation rules.
  * **VERIFY:** Frontmatter opens/closes with `---`, zero purple tokens, zero duplicate `##` headings.

* **`T-03` — Scaffold Next.js 16 + React 19 + Tailwind v4 + Tooling**
  * **Agent:** `frontend-specialist` | **Skills:** `app-builder`, `tailwind-patterns`, `nextjs-react-expert` | **Priority:** P0 | **Deps:** `T-02`
  * **INPUT:** `Docs/TechStack.md` dependency blueprint; existing `Docs/` and `.agents/` preserved safely.
  * **OUTPUT:** `package.json`, `tsconfig.json` (`strict: true`, `noUncheckedIndexedAccess: true`), `next.config.ts` (security headers + static-export toggle), `src/app/globals.css` (`@theme` tokens matching `DESIGN.md`), `vitest.config.ts`, `.env.example`.
  * **VERIFY:** `npx tsc --noEmit` and `npm run build` succeed cleanly with zero React 19 / `recharts` peer conflicts.

### Phase 1: Domain Contracts, Verified Data & Shell

* **`T-04` — Author Types, Zod Schemas & Pure Calculation Modules**
  * **Agent:** `backend-specialist` | **Skills:** `clean-code`, `frontend-architecture`, `tdd-workflow` | **Priority:** P0 | **Deps:** `T-03`
  * **INPUT:** `Docs/Architecture.md` Section 4-5 & `Docs/PRD.md` FR-05/FR-08.
  * **OUTPUT:** `src/types/aerospace.ts`, `src/schemas/inquiry.schema.ts`, `src/lib/cn.ts`, `src/lib/heater-calculator.ts`, `src/lib/reference-id.ts`.
  * **VERIFY:** `npx tsc --noEmit` passes with zero `any`; pure functions have explicit return types.

* **`T-05` — Populate Verified Engineering Data Registry (`src/data/*`)**
  * **Agent:** `documentation-writer` + `product-manager` | **Skills:** `clean-code`, `seo-fundamentals` | **Priority:** P0 | **Deps:** `T-04`
  * **INPUT:** Consolidated verified data in `Docs/PRD.md` and `Aerospace Startup Website & Prompt.pdf`.
  * **OUTPUT:** `src/data/{metrics,systems,defense,balloon,validation,institution,assets}.ts` with mandatory `VerificationLevel` pills and ASCII-normalized hyphens (`-`).
  * **VERIFY:** `tests/unit/data-honesty.test.ts` passes (`100%` metrics badged, `0` em-dashes `—`, `0` banned TAM/rover strings).

* **`T-06` — Build Core UI Primitives & Tactical Layout Shell**
  * **Agent:** `frontend-specialist` | **Skills:** `frontend-design`, `frontend-architecture`, `tailwind-patterns` | **Priority:** P1 | **Deps:** `T-02`, `T-05`
  * **INPUT:** `DESIGN.md` tokens, `src/data/*`, `Docs/Rules.md`.
  * **OUTPUT:** `src/components/ui/{VerificationPill,TacticalPanel,TelemetryMetric,EngineeringAssetSlot,ActionButton}.tsx`, `src/components/layout/{TacticalHeader,TacticalFooter,ResearchDrawer,MotionReveal}.tsx`, `src/app/layout.tsx` (`Archivo`, `IBM Plex Sans`, `IBM Plex Mono`).
  * **VERIFY:** Header fits on a single desktop row (`<= 72px` height), drawer opens/closes with `Escape`, only `@phosphor-icons/react` icons used.

### Phase 2: Interactive Engineering Engines

* **`T-07` — Build 4-Layer Cutaway Explorer & System Pillar Switcher**
  * **Agent:** `frontend-specialist` | **Skills:** `frontend-design`, `frontend-architecture` | **Priority:** P1 | **Deps:** `T-06`
  * **INPUT:** `src/data/systems.ts`, `src/data/assets.ts`, `EngineeringAssetSlot`.
  * **OUTPUT:** `src/components/interactive/SystemPillarSelector.tsx` and `CutawayExplorer.tsx` (3 thermal modes, 4 interactive layers A-D, CAD view tabs `fig1` to `fig4` with precision vector schematic fallbacks).
  * **VERIFY:** Mode switching and layer selection update thermal states and Data Honesty pills without layout shift.

* **`T-08` — Build Passive vs. Active Heater Trade-Off Sandbox**
  * **Agent:** `frontend-specialist` | **Skills:** `frontend-architecture`, `clean-code` | **Priority:** P1 | **Deps:** `T-04`, `T-06`
  * **INPUT:** `src/lib/heater-calculator.ts`, `src/data/defense.ts`.
  * **OUTPUT:** `src/components/interactive/HeaterTradeoffSandbox.tsx` (Profile selector, Duration `2-8 h` slider, Heater `10-60 W` slider, explicit `[PARAMETRIC ENGINEERING MODEL - NOT FLIGHT MEASURED]` output panel).
  * **VERIFY:** Adjusting sliders updates `Wh` saved dynamically; accessible `<label>` elements bound to every control.

* **`T-09` — Build Live Recharts Telemetry Modules (Chart A & Chart B)**
  * **Agent:** `frontend-specialist` | **Skills:** `nextjs-react-expert`, `frontend-design` | **Priority:** P1 | **Deps:** `T-05`, `T-06`
  * **INPUT:** `src/data/validation.ts` (`t = 0..58.0 s` melt curve & `0..240 min` target flight profile).
  * **OUTPUT:** `src/components/interactive/MatlabHeatSpreadChart.tsx` (Chart A `ComposedChart` + `fig5_matlab.png` view toggle + non-cold-soak caption) and `DualZoneFlightChart.tsx` (Chart B `LineChart`).
  * **VERIFY:** Charts render smoothly inside fixed-height containers (`h-[320px] md:h-[360px]`) at `375px` and `1440px` with zero hydration warnings.

* **`T-10` — Build Dossier Inquiry API (`POST /api/inquiries`) & Console Form**
  * **Agent:** `backend-specialist` + `frontend-specialist` | **Skills:** `api-patterns`, `frontend-architecture` | **Priority:** P1 | **Deps:** `T-04`, `T-06`
  * **INPUT:** `src/schemas/inquiry.schema.ts`, `src/lib/reference-id.ts`.
  * **OUTPUT:** `src/app/api/inquiries/route.ts` (Zod validation + honeypot + env-gated `Resend` + graceful fallback) and `src/components/interactive/DossierInquiryForm.tsx` (4 tracks, inline validation errors, tactical reference receipt).
  * **VERIFY:** Valid POST returns `200` with `STT-` Reference ID; invalid POST returns `400` with structured Zod field errors; zero `localStorage` or `alert()`.

### Phase 3: Multi-Route Assembly & Technical SEO

* **`T-11` — Assemble Executive Home (`/`) and `/technology` Routes**
  * **Agent:** `frontend-specialist` | **Skills:** `frontend-design`, `nextjs-react-expert` | **Priority:** P1 | **Deps:** `T-07`, `T-08`, `T-09`
  * **INPUT:** `src/components/sections/{HeroSection,EcosystemTrustStrip,SubZeroBottleneck,DualSpecMatrix}.tsx`.
  * **OUTPUT:** Complete RSC page assemblies in `src/app/page.tsx` and `src/app/technology/page.tsx`, breaking layout monotony across sections and capping eyebrows per `Rules.md`.
  * **VERIFY:** Hero fits `1440×900` without scroll; dual-ecosystem strip renders cleanly below fold.

* **`T-12` — Assemble `/defense` and `/balloon-scope` Routes**
  * **Agent:** `frontend-specialist` | **Skills:** `frontend-design`, `nextjs-react-expert` | **Priority:** P1 | **Deps:** `T-08`
  * **INPUT:** `src/components/sections/{DefenseUseCases,IdexAlignmentStrip,BalloonComparisonSection,StratosphericRoadmap}.tsx`.
  * **OUTPUT:** Complete `src/app/defense/page.tsx` and `src/app/balloon-scope/page.tsx`.
  * **VERIFY:** All Indian defense context (Ladakh `35%/40%`, CSIR-NAL HAPS, iDEX/T-Hub) and TIFR/Rockoon (`0.7 MPa` N₂O) details render accurately.

* **`T-13` — Assemble `/validation`, `/contact`, and `/not-found` Routes**
  * **Agent:** `frontend-specialist` | **Skills:** `frontend-design`, `nextjs-react-expert` | **Priority:** P1 | **Deps:** `T-09`, `T-10`
  * **INPUT:** `src/components/sections/{CompetitiveMatrix,IpGrantRoadmap,CampusOriginPanel}.tsx`.
  * **OUTPUT:** `src/app/validation/page.tsx`, `src/app/contact/page.tsx`, `src/app/not-found.tsx`.
  * **VERIFY:** 5-way competitive table scrolls cleanly inside wrapper on mobile (`375px`); VNR VJIET labs and 2026-2028 milestones match `Docs/PRD.md`.

* **`T-14` — Wire Technical SEO, JSON-LD, OpenGraph & Motion Polish**
  * **Agent:** `seo-specialist` + `frontend-specialist` | **Skills:** `seo-fundamentals`, `frontend-design` | **Priority:** P2 | **Deps:** `T-11`, `T-12`, `T-13`
  * **INPUT:** Per-route metadata requirements from `Docs/PRD.md`.
  * **OUTPUT:** `src/lib/seo.ts` (`Organization` + `ResearchProject` JSON-LD), `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/opengraph-image.tsx`, plus staggered `MotionReveal` wrappers.
  * **VERIFY:** `curl http://localhost:3000/sitemap.xml` and `/robots.txt` return valid responses; `seo_checker.py` passes.

### Phase 4 & Phase 5 (Phase X): Automated Testing & Full Verification

* **`T-15` — Write & Execute Vitest Unit Suite + Playwright E2E Suite**
  * **Agent:** `test-engineer` | **Skills:** `testing-patterns`, `webapp-testing`, `tdd-workflow` | **Priority:** P0 | **Deps:** `T-14`
  * **INPUT:** Pure modules, schemas, datasets, and running production server.
  * **OUTPUT:** `tests/unit/{heater-calculator,inquiry-schema,data-honesty}.test.ts` and `tests/e2e/stratos-flows.spec.ts` (testing `375px` & `1440px` zero overflow, cutaway modes, calculator, chart SVGs, drawer Escape, inquiry receipt).
  * **VERIFY:** `npm run test` and `npx playwright test` pass `100%`.

* **`T-16` — Execute Full AG Kit Phase X Verification Gate**
  * **Agent:** `security-auditor` + `performance-optimizer` + `qa-automation-engineer` | **Skills:** `vulnerability-scanner`, `performance-profiling`, `lint-and-validate`, `verify-changes` | **Priority:** P0 | **Deps:** `T-15`
  * **INPUT:** Complete codebase on `feature/stratos-thermal-website`.
  * **OUTPUT:** Passing run logs for lint, TypeScript, production build, security scan, UX audit, accessibility audit, SEO audit, and Lighthouse (`>= 90` targets).
  * **VERIFY:** All Phase X checks below execute cleanly and exit `0`.

---

## 7. Risk Register & Mitigations

| Risk | Likelihood | Impact | Mitigation Strategy |
| :--- | :--- | :--- | :--- |
| **`recharts` + React 19 peer mismatch or SSR 0-width warning** | Medium | Medium | Verify peer resolution during `T-03`; wrap `ResponsiveContainer` in explicit `h-[340px]` mounted client islands. |
| **Missing `fig1`..`fig5.png` files during initial launch** | High | Low | `EngineeringAssetSlot` renders dimensioned CAD/telemetry vector fallbacks cleanly until team places PNGs in `public/images/`. |
| **Accidental unbadged claim or em-dash leakage (`—`)** | Medium | High | Automate enforcement inside `tests/unit/data-honesty.test.ts` failing CI if any UI string omits a pill or contains `—`. |
| **Mobile table or SVG horizontal overflow at `375px`** | Medium | Medium | Use `overflow-x-auto` table containers, `viewBox` responsive SVGs, and Playwright viewport width assertion (`scrollWidth <= clientWidth`). |

---

## 8. Phase X: Final Verification Checklist

> **Rule:** Leave every box unchecked (`[ ]`) until its corresponding command has been executed after the final edit and observed passing.

* [x] **Lint & Type Check:** `npm run lint && npm run typecheck` -> 0 errors, 0 warnings
* [x] **Unit & Data Honesty Tests:** `npm run test` (`node:test` + `tsc`) -> 9/9 pass (0 em-dashes, 100% VerificationLevel pills, heater math & Zod schemas)
* [x] **Production Build:** `npm run build` -> exits `0` (all 13 routes generated cleanly)
* [x] **E2E Cross-Viewport Tests:** `npm run test:e2e` -> 14/14 pass across `375x812` mobile and `1440x900` desktop (`0` console errors, `0` 4xx/5xx responses, `0` horizontal overflow)
* [x] **Security Scan:** `python .agents/skills/vulnerability-scanner/scripts/security_scan.py . --output summary` -> `[OK] SECURE` (0 critical/high/medium/low)
* [x] **UX & Accessibility Audit:** `python .agents/skills/frontend-design/scripts/ux_audit.py .` (`STATUS: PASS`) & `python .agents/skills/frontend-design/scripts/accessibility_checker.py .` (`passed: true`, 0 issues)
* [x] **SEO Audit:** `python .agents/skills/seo-fundamentals/scripts/seo_checker.py .` (`passed: true`, 0 issues)
* [ ] **Lighthouse Runtime Audit:** Not executed (`lighthouse` CLI not installed globally on host; `verify_all.py --url` requires global `lighthouse` CLI and `test_runner.py` invokes bare `npm` on Windows)
* [x] **Manual Rule Compliance:** Zero purple/violet hex codes, zero template SaaS layouts, zero unverified market/BOM/fee figures, root `DESIGN.md` & `Docs/Design.md` synchronized.
