---
version: 1.1.0
name: Stratos Orbital Instrumentation
description: Dual-mode (Dark Carbon Obsidian + Rich Light Technical Blueprint) aerospace hardware and tactical telemetry design system for Stratos Thermal Technologies, built on machined surfaces, Kapton Signal Orange CTAs, sharp chamfered geometry, and dual-engine GSAP + Motion choreography.
colors:
  canvas: "#0B0C0E"
  surface: "#121417"
  surface-elevated: "#181B20"
  border-grid: "#262A31"
  border-strong: "#3A404B"
  ink-primary: "#F0EFEA"
  ink-secondary: "#9CA1AA"
  ink-muted: "#8B93A1"
  primary: "#F56A28"
  primary-hover: "#FF7E3F"
  primary-ink: "#FF8243"
  on-primary: "#0B0C0E"
  telemetry-cold: "#78B7D0"
  telemetry-critical: "#F06469"
  telemetry-nominal: "#3FB984"
  light-canvas: "#F2F1EC"
  light-surface: "#FAF9F5"
  light-surface-elevated: "#E6E5DE"
  light-border-grid: "#C9CBD3"
  light-border-strong: "#8D93A0"
  light-ink-primary: "#101318"
  light-ink-secondary: "#2F3640"
  light-ink-muted: "#474F5B"
  light-primary: "#C03C06"
  light-primary-hover: "#9E2F03"
  light-primary-ink: "#A63304"
  light-on-primary: "#FAF9F5"
  light-telemetry-cold: "#09577A"
  light-telemetry-critical: "#AD171D"
  light-telemetry-nominal: "#0B663C"
typography:
  display-xl:
    fontFamily: Archivo
    fontSize: 56px
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: -0.03em
  display-lg:
    fontFamily: Archivo
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Archivo
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Archivo
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.015em
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  body-sm:
    fontFamily: IBM Plex Sans
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.01em
  telemetry-lg:
    fontFamily: IBM Plex Mono
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  telemetry-md:
    fontFamily: IBM Plex Mono
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.02em
  label-sm:
    fontFamily: IBM Plex Mono
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.12em
rounded:
  sm: 4px
  md: 6px
  lg: 8px
  pill-badge: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 96px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.md}"
    padding: 14px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 14px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.md}"
    padding: 14px
  tactical-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: 24px
  verification-pill:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.pill-badge}"
    padding: 6px
  form-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px
---

# Stratos Orbital Instrumentation

## Overview

Stratos Orbital Instrumentation is the visual and interaction system for **Stratos Thermal Technologies** (VNR VJIET, Hyderabad). Composed on `shadcn/ui` (Radix + CVA), React Bits (`SpotlightCard`, `CountUp`, `BlurText`, `Magnet`), and 21st.dev-caliber interactive telemetry patterns, it supports a **dual-mode theme architecture** via a persistent header toggle (`Dark Obsidian` and `Rich Light Blueprint`) with zero AI HUD clichés.

- **Design Read:** Technical defense-aerospace hardware and near-space infrastructure platform for DRDO/iDEX evaluators, CubeSat/Rockoon payload engineers, and deep-tech grant/VC panels.
- **Dial Settings:** `DESIGN_VARIANCE: 8`, `MOTION_INTENSITY: 7`, `VISUAL_DENSITY: 6`.
- **Primary Visual Metaphor:** *Defend from within*: stratified outer shielding protecting an internal conductive metallic lattice (`Al 3003` / `AlSi10Mg` TPMS Gyroid) and latent Phase Change Material core.

## Colors

All colors resolve through semantic CSS custom properties (`--canvas`, `--surface`, `--surface-elevated`, `--border-grid`, `--border-strong`, `--ink-primary`, `--ink-secondary`, `--ink-muted`, `--primary`, `--primary-hover`, `--primary-ink`, `--on-primary`, `--telemetry-cold`, `--telemetry-critical`, `--telemetry-nominal`) swapped cleanly under `[data-theme="dark"]` and `[data-theme="light"]`. Zero purple/violet hues, zero pure `#000000`, and zero pure `#FFFFFF` page backgrounds.

### Dark Mode (Carbon Obsidian)
- **Canvas (`#0B0C0E`) & Surface (`#121417`) / Elevated (`#181B20`):** Machined carbon substrates separated by `#262A31` seams.
- **Inks:** Titanium `#F0EFEA`, Anodized Aluminum `#9CA1AA`, Muted Stencil `#8B93A1` (`>= 4.65:1` contrast).
- **Primary Signal CTA (`#F56A28`, ink `#0B0C0E`):** Kapton Signal Orange (`6.50:1` contrast).
- **Telemetry Channels:** Stratospheric Ice `#78B7D0`, Flight-Limit Vermilion `#F06469`, Equilibrium Phosphor `#3FB984`.

### Rich Light Mode (Swiss Aerospace Technical Blueprint)
- **Canvas (`#F2F1EC`) & Surface (`#FAF9F5`) / Elevated (`#E6E5DE`):** Warm archival blueprint paper with crisp elevated cards and `#C9CBD3` / `#8D93A0` structural borders so panels never merge into the background.
- **Inks:** Deep Carbon Ink `#101318` (`16.46:1`), Gunmetal Slate `#2F3640` (`10.78:1`), Muted Technical Grey `#474F5B` (`>= 5.54:1` on tinted surfaces).
- **Primary Signal CTA (`#C03C06`, hover `#9E2F03`, ink `#FAF9F5`, label accent `#A63304`):** Rich burnt Kapton copper-orange (`5.12:1` button contrast, `6.44:1` accent text contrast on `#FAF9F5`).
- **Telemetry Channels (Deep Rich Pigments, Zero Washout):** Deep Stratospheric Cobalt-Teal `#09577A` (`6.99:1`), Deep Aviation Crimson `#AD171D` (`6.37:1`), Deep Instrument Emerald `#0B663C` (`6.23:1`).

## Typography

Three self-hosted Google Fonts loaded via `next/font/google` (`Archivo`, `IBM Plex Sans`, `IBM Plex Mono`) with `tabular-nums` across physical dimensions and telemetry pills. Zero `Inter`.

## Layout

- Asymmetric 7/5 Hero Split, stepped GSAP ScrollTrigger failure breakdown, split-screen 4-Layer CAD Cutaway Workbench, `overflow-x-auto` precision tables, and `< 1024px` mobile slide-over drawer.
- Header (`<= 72px`) includes an always-accessible **Theme Toggle** (`Sun` / `Moon` Phosphor duotone icons) alongside `Request Technical Dossier`.

## Elevation & Depth

Tonal layering (`canvas` -> `surface` -> `surface-elevated`) plus crisp `1px` grid seams (`border-grid`) and chamfered CAD frames (`clip-path`). No soft SaaS drop shadows or translucent blur traps.

## Shapes

Sharp `0px` corners (`2px` for verification pills) plus subtle `6px` diagonal `clip-path` chamfers on primary CTAs and key telemetry containers.

## Motion & Choreography Architecture

- **GSAP + ScrollTrigger:** Isolated in `AltitudeEnvelopeScrub` and `StratosphericScrubTimeline` with `gsap.context()` cleanup and `prefers-reduced-motion` guard.
- **Motion (`motion/react`):** Isolated for UI tabs, cutaway modes, mobile/research drawers, and `MotionReveal` staggers. Never mixed inside the same DOM subtree as GSAP.

## Components

Every component, SVG schematic (`EngineeringAssetSlot`, logo emblem), and Recharts visualization reads CSS variables (`var(--...)`) rather than hardcoded hex values so theme switches update the entire DOM instantaneously with full contrast parity.

## Do's and Don'ts

- **Do** use semantic Tailwind theme utilities (`bg-canvas`, `bg-surface`, `text-ink-primary`, `text-primary-ink`, `text-telemetry-cold`, etc.) and `var(--...)` inside SVGs/charts.
- **Don't** hardcode dark-only or light-only hex colors in components or let light-mode telemetry tints drop below WCAG `4.5:1`.
- **Don't** use em-dashes (`—`), separator en-dashes (`–`), purple hues, `Inter`, or unbadged engineering metrics.
