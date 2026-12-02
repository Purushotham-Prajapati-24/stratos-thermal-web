# Technology Stack & Rationale — Stratos Thermal Technologies

| Metadata | Value |
| :--- | :--- |
| **Document Status** | Recommended Production Baseline (v1.0) |
| **Target Runtime** | Node.js `v22.17.1` (local verified) / Node `22 LTS` or `24 LTS` (CI/Prod) |
| **Package Manager** | `npm` (`10.9.2` verified locally) |
| **Hosting Recommendation** | Vercel (Primary) or Cloudflare Pages (Static Export fallback) |

---

## 1. Strategic Stack Decision: Production Next.js vs. Claude Artifact Sandbox

The source blueprint (`Aerospace Startup Website & Prompt.pdf`) originally contained two stages: a sandboxed single-file Claude `.jsx` Artifact prompt followed by a recommended conversion to a multi-route Next.js App Router codebase. Because we are engineering directly in a local development workspace (`d:\Pranay`) for real deployment rather than inside an isolated chat preview pane:

**Recommendation:** Build directly in **Next.js 16 (App Router) + React 19 + TypeScript (Strict) + Tailwind CSS v4**, adopting the multi-route architecture (`/`, `/technology`, `/defense`, `/balloon-scope`, `/validation`, `/contact`) from Day 1 while preserving clean single-page executive flow on `/` and full compatibility with real local CAD/MATLAB PNG drop-ins (`/public/images/`).

---

## 2. Recommended Core Stack

| Layer | Selected Technology | Version Target | Primary Purpose & Role |
| :--- | :--- | :--- | :--- |
| **Framework** | **Next.js (App Router)** | `16.x` (Latest Stable) | Multi-route SSG/SSR, React Server Components, Metadata API, `sitemap.ts`, `robots.ts`, Route Handlers |
| **UI Runtime** | **React** | `19.x` | Server Components for zero-JS static aerospace copy + isolated `'use client'` islands for telemetry and calculators |
| **Language** | **TypeScript** | `5.7+` (`strict: true`) | Compile-time enforcement of engineering units, `VerificationStatus` badges, and form contracts |
| **Styling** | **Tailwind CSS** | `v4` (`@tailwindcss/postcss`) | CSS-first `@theme` design tokens, sharp aerospace grid geometry, zero runtime CSS-in-JS overhead |
| **Class Utilities** | `clsx` + `tailwind-merge` | Latest | Deterministic `cn()` utility for variant styling without class collisions |
| **Animation (UI & State)** | **Motion (`motion/react`)** | `12.x` | GPU-composited state switches, cutaway tabs, drawers, and `useReducedMotion()` support |
| **Animation (Scrolltelling)** | **GSAP + ScrollTrigger (`gsap`)** | `3.x` | Dedicated isolated altitude-scrub and stratospheric sequence choreography with `gsap.context()` cleanup |
| **Icons** | **`@phosphor-icons/react`** | `2.x` | Precision industrial/aerospace duotone & regular iconography (`strokeWidth` standardized; avoids overused Lucide defaults) |
| **Data Visualization** | **`recharts`** | `2.15+` / `3.x` | Interactive Chart A (MATLAB heat-spread `ComposedChart`) and Chart B (Dual-zone profile `LineChart`) |
| **Validation** | **`zod`** | `3.x` / `4.x` | Shared client/server validation for Technical Dossier Inquiry tracks and telemetry schema guards |
| **Lead Delivery** | **Resend (`resend`)** *(optional env-gated)* | Latest | Server-side notification + applicant dossier receipt via `/api/inquiries` (with offline mock/fallback) |
| **Unit Testing** | **Node Test Runner (`node:test`) + `tsc`** | Built-in (`Node 22`) | Zero-native-binary unit tests for Heater Trade-Off math, Verification Pill invariants, and Zod schemas |
| **E2E & Visual QA** | **Playwright** | Latest | Cross-viewport (`375px`, `768px`, `1440px`) overflow verification, interactive state tests |
| **Lint & Formatting** | **ESLint 9 (`eslint-config-next`) + Prettier** | Latest | Strict React/Next/TypeScript rules and zero unused imports |
| **Code Intelligence** | **AG Kit Scripts + `code-review-graph`** | Installed (`Python 3.12`) | `security_scan.py`, `ux_audit.py`, `accessibility_checker.py`, `seo_checker.py`, `lighthouse_audit.py` |

---

## 3. Detailed Technology Rationale & Trade-Offs

### 3.1 Framework: Next.js 16 (App Router) vs. Vite SPA vs. Astro
* **Why Next.js 16 App Router:**
  * **SEO & Defense Discoverability:** Defense evaluators (iDEX, DRDO, IN-SPACe) and aerospace investors search for specific capabilities (`"zero power passive thermal enclosure"`, `"TPMS gyroid PCM stratospheric"`, `"VNR VJIET aerospace"`). Server-rendered HTML per route (`/technology`, `/defense`, `/balloon-scope`, `/validation`) ensures instant indexing, rich OpenGraph social previews (`opengraph-image.tsx`), and structured JSON-LD metadata without client hydration delays.
  * **RSC Island Isolation:** Roughly `75%` of the website consists of technical specifications, comparison tables, roadmaps, and institutional context—rendered as **zero-JavaScript Server Components**. Client bundle JS is shipped only for the 4-Layer Cutaway Explorer, Heater Sandbox, Recharts Charts, and Inquiry Console.
  * **Dual Deployment Flexibility:** Supports full Vercel dynamic deployment (including `POST /api/inquiries`) OR static export (`output: 'export'` with optional `NEXT_PUBLIC_STATIC_EXPORT=true`) for Cloudflare Pages / S3 if a static-only host is chosen.
* **Rejected Alternatives:**
  * *Single-file Vite/React JSX:* Poor multi-route SEO, high initial JS payload, and violates separation of concerns (`frontend-architecture`).
  * *Astro:* Great for static blogs, but requires extra bridging when sharing interactive React state/drawers and dynamic API routes across highly interactive engineering tools.

### 3.2 Styling: Tailwind CSS v4 (Pure Custom Aerospace Components) vs. shadcn/ui / Material / Radix Themes
* **Why Pure Tailwind v4 (`@theme`):**
  * Tailwind v4 compiles tokens (`#070B12`, `#0E1522`, `#38BDF8`, `#F59E0B`, `#EF4444`) directly into native CSS variables inside `src/app/globals.css`, eliminating legacy `tailwind.config.js` indirection.
  * Building custom zero-radius (`0px - 2px`) aerospace primitives (`TacticalPanel`, `VerificationPill`, `TelemetryMetric`, `InquiryConsole`) avoids generic rounded SaaS defaults (`shadcn/ui` default look) while keeping bundle size minimal.
  * **Accessibility Note:** For complex interactive dialogs (like the Research & Milestones Drawer or Mobile Nav Drawer), implement strict keyboard Escape handling, ARIA roles (`role="dialog"`, `aria-modal="true"`), and focus management—or optionally use `@radix-ui/react-dialog` primitives unstyled (never importing pre-styled themes).

### 3.3 Icons: `@phosphor-icons/react` vs. `lucide-react`
* **Decision:** Use **`@phosphor-icons/react`** exclusively across the entire codebase.
* **Rationale:** Aligns with workspace `frontend-design` standards (Section 3.C prioritizes Phosphor over overused Lucide icons) and offers `regular`, `bold`, and `duotone` weights suited to aerospace avionics instrumentation. One icon family only—no mixing.

### 3.4 Data Visualization: `recharts` (Client Islands)
* **Decision:** Use **`recharts`** wrapped in isolated `'use client'` chart components (`MatlabHeatSpreadChart.tsx`, `DualZoneFlightChart.tsx`) with explicit aspect/height containers (`min-h-[320px]`) and custom monospace dark tooltips (`#0E1522` background, `#1E293B` border).
* **React 19 Compatibility Note:** During Phase 0 dependency installation (`npm install`), verify whether `recharts` resolves cleanly under React 19 without peer conflicts (`recharts@2.15+` or `recharts@3.x`). If `recharts` `ResponsiveContainer` exhibits SSR width `0` warnings during hydration, gate rendering with a mounted/ResizeObserver wrapper or explicit container height (`h-[340px] w-full`) so `CLS = 0`.

### 3.5 Typography: `Archivo` + `IBM Plex Sans` + `IBM Plex Mono` (`next/font/google`)
* **Decision:** Self-hosted via `next/font/google` at build time (zero runtime requests to `fonts.googleapis.com`, zero FOUT/CLS).
  * `--font-display`: **Archivo** (600, 700, 800) — industrial neo-grotesque uppercase headers with crisp geometric authority.
  * `--font-sans`: **IBM Plex Sans** (400, 500, 600) — engineered technical prose legibility, distinctly non-`Inter`.
  * `--font-mono`: **IBM Plex Mono** (400, 500, 600) — physical dimensions (`100 × 100 × 150 mm`), coordinates, temperatures (`-60°C`), and `VerificationPill` labels with `font-variant-numeric: tabular-nums`.

### 3.6 Animation: Dual-Engine `motion/react` + `gsap` (`ScrollTrigger`)
* **Decision:** Isolate **`motion/react`** for UI state/layout springs (Cutaway tabs, ResearchDrawer, mobile nav, hover/tap tactile push) and **`gsap` + `ScrollTrigger`** for dedicated scroll-scrubbed altitude/mission storytelling islands (`AltitudeEnvelopeScrub.tsx`, `StratosphericScrubTimeline.tsx`).
* **Constraints:**
  * **Strict Subtree Isolation:** Never apply GSAP and Motion to the same DOM tree/elements (zero frame conflict).
  * Animate **only** GPU-composited properties (`transform`, `opacity`).
  * Wrap Motion islands with `useReducedMotion()`, and guard GSAP `ScrollTrigger` setup inside `gsap.context()` + `window.matchMedia('(prefers-reduced-motion: reduce)')` check with deterministic `ctx.revert()` cleanup.
  * **Ban** `window.addEventListener("scroll")`.

### 3.7 Inquiry Form & Lead Persistence Strategy
* **Decision:** Hybrid **Server-Capable Route Handler + Env-Gated Email Delivery (`Resend`)**:
  * Form inputs validated on client AND server using a single shared **Zod** schema (`src/schemas/inquiry.schema.ts`).
  * `POST /api/inquiries` validates payload, generates a deterministic tactical tracking reference (`STT-YYYYMMDD-XXXX`), strips any unsafe HTML/control chars, and:
    * **If `RESEND_API_KEY` and `DOSSIER_RECIPIENT_EMAIL` are configured:** dispatches formatted inquiry email to founder/team and returns `{ ok: true, referenceId, mode: 'dispatched' }`.
    * **If env vars are unconfigured (local dev / static preview):** validates cleanly and returns `{ ok: true, referenceId, mode: 'preview-receipt' }` so the interactive receipt and copyable technical brief still function flawlessly without crashing or requiring database provisioning.
  * **Security Guardrail:** Never store PII in `localStorage` or `sessionStorage`. Add simple origin/honeypot spam protection on the form without using CAPTCHA challenges that fail usability or testing unless deployed behind edge WAF rate-limiting.

---

## 4. Environment & Tooling Matrix

| Tool / Variable | Scope | Required in Dev? | Purpose |
| :--- | :--- | :--- | :--- |
| `Node.js` (`>= 22.x`) | Local / CI | Yes | Next.js 16 + Turbopack runtime |
| `Python` (`>= 3.10`) | Local / CI | Yes (for QA) | AG Kit `verify_all.py`, `ux_audit.py`, `security_scan.py`, `seo_checker.py` |
| `NEXT_PUBLIC_SITE_URL` | Public Env | Optional (`http://localhost:3000` default) | Canonical URLs, OG image URLs, `sitemap.xml` |
| `RESEND_API_KEY` | Server Secret | No (Preview fallback active) | Live email dispatch for Technical Dossier requests |
| `DOSSIER_RECIPIENT_EMAIL` | Server Secret | No | Founder / VNR VJIET team inbox for incoming leads |
| `NEXT_PUBLIC_STATIC_EXPORT` | Build Flag | No (`false` default) | Enables `output: 'export'` if deploying purely to static CDN |

---

## 5. Dependency Installation Blueprint (Phase 0 Target)

```bash
# Core Application
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

# UI, Icons, Animation, Charts & Validation
npm install motion gsap @phosphor-icons/react recharts zod clsx tailwind-merge

# Optional Live Lead Email Dispatch
npm install resend

# Testing & QA DevDependencies
npm install -D vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom jsdom @playwright/test
```

*(Note: Because `d:\Pranay` currently contains `.agents/`, `Docs/`, `Aerospace Startup Website & Prompt.pdf`, and `stratos-thermal-website.md`, Phase 0 scaffold commands should preserve existing files or scaffold cleanly into a clean staging check without overwriting `.agents/` or `Docs/`.)*
