---
version: 1.1.0
name: Stratos Orbital Instrumentation
description: Dual-mode (Dark Carbon Obsidian + Rich Light Technical Blueprint) aerospace hardware and tactical telemetry design system for Stratos Thermal Technologies. (Canonical copy synced with Docs/Design.md)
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
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  telemetry-md:
    fontFamily: IBM Plex Mono
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.02em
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
    rounded: "{rounded.md}"
    padding: 14px
  tactical-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: 24px
---

# Stratos Orbital Instrumentation

> Canonical project-root `DESIGN.md` synced with [Docs/Design.md](./Docs/Design.md). Built over `shadcn/ui` (Radix + CVA), React Bits (`SpotlightCard`, `CountUp`, `BlurText`, `Magnet`), and 21st.dev-caliber interactive telemetry patterns in both Dark Carbon Obsidian and Rich Light Technical Blueprint color modes.
