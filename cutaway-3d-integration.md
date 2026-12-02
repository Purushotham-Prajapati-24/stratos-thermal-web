# Plan: Stratos 3D Enclosure Cutaway Integration

## Goal
Integrate every feature of `Stratos-Enclosure-Cutaway (1).html` into the Next.js platform via a dedicated `/cutaway` workstation page and by replacing the static 2D SVG cutaway inside `CutawayExplorer` (on `/` and `/technology`) with the real Three.js interactive 3D CAD viewer.

## Scope & Architecture
- **Install & Engine:** `npm install three @types/three`, porting Three.js r128 scene, PMREM studio lighting, PBR/Clearcoat/PCM shaders, procedural Canvas2D textures, axis triad, and `OrbitControls` to strict TypeScript modules under `src/lib/cutaway/` + Web Worker `src/workers/gyroid.worker.ts`.
- **Styling & Governance:** Place workstation CSS variables and layout rules in `src/styles/cutaway-cad.css` (zero `#xxxxxx` strings or em/en-dashes inside `.ts`/`.tsx`; full Dark Obsidian & Light Blueprint WCAG AA+ palette support; `[Design Target]` pill on ~60% mass metric).
- **CSP Safety:** Add `worker-src 'self' blob:` if needed in `next.config.ts` and provide an async main-thread fallback without `new Function()` / `'unsafe-eval'`.
- **Dual Integration:**
  1. Embed interactive 3D `StratosCutawayWorkbench` inside `src/components/interactive/CutawayExplorer.tsx` replacing the flat SVG cutaway `EngineeringAssetSlot` (`fig1_isometric`..`fig4_side`), syncing Mode 1/2/3 (`ascent` -> liquid PCM, `cold-soak` -> solid PCM) and Layers A-D with `"Open Fullscreen Workbench"` -> `/cutaway`.
  2. Create dedicated full-viewport CAD route `src/app/cutaway/page.tsx` + `opengraph-image.tsx` + SEO/AEO/GEO metadata, sitemap, `llms.txt`, and navigation links.

## Execution Order
1. Install `three` & `@types/three`; update `next.config.ts` CSP if required.
2. Extract Marching-Cubes lattice generator to `src/lib/cutaway/gyroid-builder.ts` + `src/workers/gyroid.worker.ts` (strict TS, unit-testable).
3. Extract Three.js procedural textures, materials, shell/gyroid/PCM/plate/bay builders, grid, axis triad, raycaster, camera tweening, and SVG leader callout projector to `src/lib/cutaway/`.
4. Author `src/styles/cutaway-cad.css` + accessible React workbench UI (`src/components/interactive/StratosCutawayWorkbench.tsx`) preserving all checkboxes, tree eyes, PCM Solid/Liquid toggle, title block, HUD, legend, view toolbar, keyboard shortcuts (`I/F/T/R/P`), status bar, mobile drawer, and `#nogl` fallback.
5. Replace static cutaway SVG in `CutawayExplorer.tsx` cleanly (keep `fig5_matlab` asset types intact); create `/cutaway` route + SEO/AEO/sitemap/`llms.txt`/navigation wiring.
6. Verify with `npm run test`, `typecheck`, `lint`, `build`, `npm run test:e2e`, `geo_checker.py`, `seo_checker.py`, `security_scan.py`, `ux_audit.py`, and `accessibility_checker.py`, then commit by category and push.
