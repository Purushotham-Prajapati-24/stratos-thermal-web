# Engineering, Design & Governance Rules — Stratos Thermal Technologies

This document is the binding rulebook for all development, copywriting, styling, and verification work on the Stratos Thermal Technologies web platform. Rules are ordered by priority (`P0` Non-Negotiable -> `P3` Operational).

---

## P0: Data Honesty & Technical Truthfulness (Non-Negotiable)

1. **Mandatory Verification Pill on Every Metric:**
   Every quantitative parameter, simulation value, dimension, or roadmap milestone displayed in the UI MUST render an explicit verification badge from the locked enum:
   * `[PROVISIONAL SPEC]` — Disclosed in Sept 2026 draft Form 2 Provisional Specification.
   * `[CAD ARCHITECTURE]` — Derived from STRATOS-1.5U / TPMS Gyroid CAD assemblies.
   * `[MATLAB HEAT-SPREAD MODEL]` — Observed in 20 mm periodic lattice transient plot (`99.7%` melted at `t = 58.0 s`, `T_peak = 109.3°C`).
   * `[DESIGN TARGET]` — Unverified engineering target (`Up to 60%` mass cut, `35 km` balloon test, `STRATOS-DUAL`).
   * `[CONCEPTUAL - UNVALIDATED]` — Unbuilt future concept (`STRATOS-BREATHE` bimetallic louvers).
   * `[PARAMETRIC ENGINEERING MODEL - NOT FLIGHT MEASURED]` — Dynamic outputs of the Heater Trade-Off Sandbox.
   * `[ILLUSTRATIVE TARGET FLIGHT PROFILE]` — Chart B (`0-240 min`) target thermal stability envelope.

2. **Simulation Honesty Boundary:**
   * NEVER present the `58.0 s` MATLAB melting/heat-spreading plot (`fig5_matlab.png` / Chart A) as a `4-hour` `-60°C` cold-soak test.
   * ALWAYS accompany Chart A with the explicit disclosure caption: *"Models rapid baseplate heating/melting kinetics; sub-zero -60°C cold-soak solidification simulation and physical TVAC testing are next-phase milestones."*

3. **Financial, Market & Legal Accuracy Bans:**
   * **BANNED:** Unverified TAM/SAM/SOM claims (`$5.8B TAM`), unverified endurance promises (`+3 to +4 hours`), fabricated BOM unit costs, or retail pricing.
   * **BANNED:** Hard-coded Indian Patent Office government fee schedules on public marketing pages. State statutory milestones only (Form 2 Sept 2026 -> 12-month Complete Spec + Form 9 + Form 18A -> 2028 target).
   * **BANNED:** Unrelated VNR VJIET robotics templates (no agricultural rovers, spraybots, or pneumatic arms).
   * **REQUIRED DISCLOSURE:** Note plainly alongside commercial/grant roadmaps that *"Final commercial BOM and retail pricing depend on finalized DMLS vendor quotes and payload sizing."*

---

## P0: Visual Design System & Anti-Slop Enforcement

4. **Mandatory `Design.md` Gate:**
   * Before creating ANY component, CSS file, or page route under `src/`, `Docs/Design.md` and root `DESIGN.md` MUST exist with complete YAML frontmatter tokens following `.agents/skills/design-spec/SKILL.md`.

5. **Locked Dual-Mode Color Tokens (Dark Obsidian & Rich Light Blueprint):**
   * Use semantic CSS variables (`bg-canvas`, `bg-surface`, `bg-surface-elevated`, `border-grid`, `border-strong`, `text-ink-primary`, `text-ink-secondary`, `text-ink-muted`, `bg-primary`, `text-on-primary`, `text-primary-ink`, `text-telemetry-cold`, `text-telemetry-critical`, `text-telemetry-nominal`) swapped cleanly under `[data-theme="dark"]` and `[data-theme="light"]`.
   * **Dark Mode Tokens:** `#0B0C0E` canvas, `#121417` surface, `#181B20` elevated, `#262A31` border, `#F56A28` primary CTA (`#0B0C0E` ink), `#FF8243` accent text, `#8B93A1` muted ink, `#78B7D0` cold, `#F06469` critical, `#3FB984` nominal.
   * **Rich Light Mode Tokens (WCAG AA+ >= 4.5:1 everywhere):** `#F2F1EC` canvas, `#FAF9F5` surface, `#E6E5DE` elevated, `#C9CBD3` / `#8D93A0` borders, `#C03C06` primary CTA (`#FAF9F5` ink), `#A63304` accent text, `#2F3640` / `#474F5B` secondary/muted ink, `#09577A` deep cobalt cold telemetry, `#AD171D` aviation crimson critical, `#0B663C` instrument emerald nominal.
   * **PURPLE BAN:** ZERO purple, violet, indigo, or magenta hex codes, Tailwind `purple-*`/`violet-*`/`indigo-*` utilities, or purple gradients anywhere.
   * **Theme Coherence:** A user-controlled Light/Dark toggler switches the entire application cleanly at the root (`html[data-theme]`). Never hardcode light-only or dark-only hexes inside components, SVGs, or charts.

6. **Typography Rules:**
   * Font family stack via `next/font/google` only (never `<link>` tags):
     * Display headers: `Archivo` (bold uppercase, tight tracking)
     * Body prose: `IBM Plex Sans` (NEVER `Inter` as default)
     * Physical telemetry, coordinates, units, pills: `IBM Plex Mono` (`tabular-nums`)
   * **ZERO Em-Dashes (`—`) or Separator En-Dashes (`–`) in Visible UI Copy:**
     * All visible UI strings (headings, pills, buttons, chart captions, tooltips, footer, metadata) MUST use standard ASCII hyphens (`-`), commas, colons, or periods. Example: `TRL 3-4`, `151-200`, `2026-2028`, `-50°C to -75°C`. Enforced by automated unit test.

7. **Geometry, Component Stack & Anti-Template Rules:**
   * **Authentic Precision Component Stack:** UI primitives built on official `shadcn/ui` (`Radix` + `class-variance-authority`), React Bits (`SpotlightCard`, `CountUp`, `BlurText`, `Magnet`), and 21st.dev-grade interactive telemetry patterns with calibrated radii (`4px - 8px` `rounded-md` / `rounded-lg`, zero SaaS `rounded-3xl` blobs, zero sci-fi HUD corner chamfers or bracketed `[TAG]` clutter).
   * **Natural Typographic Hierarchy:** Set `h1`/`h2`/`h3` headlines and interactive tabs/buttons in confident Title or Sentence case (`Archivo` display, `IBM Plex Sans` prose); reserve uppercase `IBM Plex Mono` strictly for subtle `10px - 11px` telemetry metadata codes.
   * **Hero Viewport & Stack Discipline:** Hero fits cleanly inside initial desktop viewport (`pt-20` to `pt-24` max, `min-h-[100dvh]` or natural fold fit, NEVER `h-screen`). Max 4 hero text elements (Eyebrow, Headline `<= 2` lines, Subheadline, Dual CTAs). Bifurcated ecosystem trust strip lives immediately BELOW the hero fold.
   * **Navigation Single-Line Cap:** Desktop header (`>= 1024px`) fits on ONE horizontal line, height `<= 72px`.
   * **Single Primary CTA Intent:** Use ONE canonical primary CTA label (`Request Technical Dossier`) across Header, Hero, and Footer. Do not mix "Contact Us", "Get in Touch", or "Schedule Call".
   * **Eyebrow Restraint:** At most `ceil(sectionCount / 3)` uppercase tracking micro-eyebrows per page (never place an eyebrow above every single section).
   * **Layout Variety:** Do not stack three equal horizontal cards across every section or repeat the exact same section layout consecutively; alternate asymmetric splits, stepped technical breakdowns, interactive explorers, and dense 1px-bordered specification tables.
   * **No AI Cliché Copy:** Ban words like *"Elevate"*, *"Seamless"*, *"Unleash"*, *"Revolutionize"*, *"Next-Gen"*, or *"Quietly trusted by"*. Use concrete aerospace engineering verbs (`Conducts`, `Stabilizes`, `Eliminates`, `Prevents`, `Validates`).

---

## P1: Software Architecture & Clean Code Rules

8. **Separation of Concerns:**
   * `src/app/` contains thin route shells and metadata exports only.
   * `src/data/` owns all verified numbers, specs, and copy constants.
   * `src/lib/` owns pure calculations (`heater-calculator.ts`, `reference-id.ts`).
   * `src/schemas/` owns shared Zod schemas (`inquiry.schema.ts`).
   * `src/components/interactive/` isolates `'use client'` boundaries as leaf nodes; parent routes remain React Server Components.

9. **Strict TypeScript & Clean Code:**
   * `tsconfig.json` must enable `"strict": true` and `"noUncheckedIndexedAccess": true`.
   * Zero `any`, zero `@ts-ignore`, zero `console.log` in production code.
   * Keep components concise and single-purpose (`< 200` lines per component where practical; extract subcomponents cleanly).

10. **Iconography & Dual-Engine Animation Discipline:**
    * Import icons ONLY from `@phosphor-icons/react` (no `lucide-react`, no mixed icon families, no hand-drawn UI icon paths). Standardize `weight="regular"` (or `"duotone"` for large subsystem cards).
    * Import UI state/reveal animations from `motion/react` (wrap with `useReducedMotion()`), and import scroll-choreographed scrubbing (`ScrollTrigger`) from `gsap` inside isolated leaf components with `gsap.context()` cleanup and `prefers-reduced-motion` bypass.
    * **NEVER mix GSAP and Motion inside the same component subtree** so they never compete over the same frame/transform target.
    * Animate ONLY `transform` and `opacity`.
    * **BANNED:** `window.addEventListener("scroll", ...)`, `localStorage`, `sessionStorage`, `window.alert()`, and inline `fetch()` scattered inside presentational components.

11. **Drop-In Engineering Asset Discipline:**
    * All 5 engineering figure slots (`fig1_isometric.png` through `fig5_matlab.png`) resolve through `EngineeringAssetSlot` mapped to `/public/images/`.
    * Never render broken `<img>` tags or `<div>`-rectangle "fake UI screenshots"; provide precision-dimensioned vector CAD schematics when PNG assets are absent.

---

## P2: Accessibility, Mobile & SEO Rules

12. **Accessibility (WCAG 2.1 AA):**
    * Every form input has an explicit `<label>` above it (no placeholder-as-label) and clear inline error text below it.
    * All interactive controls use semantic `<button>` or `<Link>` elements (no `<div onClick>`).
    * Drawers and modals trap keyboard focus and close on `Escape`.
    * Contrast ratios `>= 4.5:1` for normal text and `>= 3:1` for large headers/UI boundaries.

13. **Responsive Integrity:**
    * Zero horizontal overflow from `375px` mobile up to `1440px+` desktop.
    * Recharts `ResponsiveContainer` always sits inside a fixed-height parent (`h-[320px] md:h-[360px]`) so charts never collapse to `0px` or overflow `375px` viewports.

14. **SEO & Discoverability:**
    * Every route exports unique `metadata` (`title`, `description`, `openGraph`, `alternates.canonical`).
    * Root layout injects valid JSON-LD (`Organization` referencing VNR VJIET Hyderabad + `ResearchProject`).

---

## P3: Git Workflow, Testing & Phase X Exit Gate

15. **Git Branching Convention:**
    * Initialize git repository if absent and execute all implementation work on dedicated feature branch `feature/stratos-thermal-website` (never commit directly to `main` for major changes).

16. **Mandatory Automated Verification Before Launch:**
    A phase or project build is NOT complete until ALL checks pass with real execution output:
    * `npm run lint` & `npx tsc --noEmit` -> 0 errors
    * `npm run test` (Vitest) -> 100% pass (Heater math, Zod schema, Data Honesty + Zero Em-Dash assertions)
    * `npm run build` -> clean production Next.js build
    * `npx playwright test` -> 0 console errors, 0 `375px` horizontal overflow, interactive state transitions verified
    * AG Kit audit scripts: `security_scan.py`, `ux_audit.py`, `accessibility_checker.py`, `seo_checker.py`, and `lighthouse_audit.py`
