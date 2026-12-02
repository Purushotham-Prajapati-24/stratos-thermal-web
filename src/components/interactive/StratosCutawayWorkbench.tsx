"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowsOutSimple,
  BoundingBox,
  Cube,
  Eye,
  EyeSlash,
  List,
  Perspective,
  Square,
  SquareHalfBottom,
} from "@phosphor-icons/react";
import { VerificationPill } from "@/components/ui/VerificationPill";
import { CAD_CALLOUTS } from "@/lib/cutaway/callout-layout";
import { CutawaySceneController } from "@/lib/cutaway/scene-controller";
import type {
  CadLayerId,
  CadLiveStats,
  CadProjection,
  CadViewName,
  DisplayOptionsState,
  HoverPartInfo,
  LayerVisibilityState,
  PcmPhase,
} from "@/lib/cutaway/types";
import { cn } from "@/lib/cn";
import type { CutawayModeId, ThermalLayerId } from "@/types/aerospace";

interface StratosCutawayWorkbenchProps {
  variant?: "embedded" | "workstation";
  activeMode?: CutawayModeId;
  focusedLayer?: ThermalLayerId | null;
  onLayerFocus?: (layer: ThermalLayerId) => void;
}

const LAYER_ORDER: readonly {
  readonly id: CadLayerId;
  readonly name: string;
  readonly detail: string;
  readonly mono: string;
  readonly swatchClass: string;
  readonly thermalMap: ThermalLayerId;
}[] = [
  {
    id: "ins",
    name: "Outer insulation shell",
    detail: "Skin · EPE foam · aerogel",
    mono: "12.0 mm",
    swatchClass: "cad-sw-ins",
    thermalMap: "B",
  },
  {
    id: "core",
    name: "TPMS gyroid core",
    detail: "Al 3003 sheet gyroid",
    mono: "12 mm cell",
    swatchClass: "cad-sw-core",
    thermalMap: "C",
  },
  {
    id: "pcm",
    name: "Macro-PCM fill",
    detail: "Paraffin in open pores",
    mono: "220 kJ/kg",
    swatchClass: "cad-sw-pcm",
    thermalMap: "C",
  },
  {
    id: "plate",
    name: "Inner distribution plate",
    detail: "Al wall · grounding pads",
    mono: "2.0 mm",
    swatchClass: "cad-sw-plate",
    thermalMap: "D",
  },
  {
    id: "bay",
    name: "Avionics bay",
    detail: "Li-ion pack · OBC stack · optics",
    mono: "48x48x98",
    swatchClass: "cad-sw-bay",
    thermalMap: "D",
  },
] as const;

const THERMAL_TO_CAD: Record<ThermalLayerId, CadLayerId> = {
  A: "ins",
  B: "ins",
  C: "core",
  D: "plate",
};

declare global {
  interface Window {
    __stratos?: {
      flyTo: (name: CadViewName) => void;
      setProjection: (proj: CadProjection) => void;
      render: () => void;
    };
  }
}

export function StratosCutawayWorkbench({
  variant = "workstation",
  activeMode,
  focusedLayer,
  onLayerFocus,
}: StratosCutawayWorkbenchProps) {
  const sidebarId = useId();
  const shellRef = useRef<HTMLDivElement | null>(null);
  const sideRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const leadersRef = useRef<SVGSVGElement | null>(null);
  const calloutBoxRef = useRef<HTMLDivElement | null>(null);
  const hudRef = useRef<HTMLElement | null>(null);
  const toolbarRef = useRef<HTMLElement | null>(null);
  const legendRef = useRef<HTMLElement | null>(null);

  const calloutElsRef = useRef<Map<number, HTMLElement>>(new Map());
  const haloElsRef = useRef<Map<number, SVGPathElement>>(new Map());
  const lineElsRef = useRef<Map<number, SVGPathElement>>(new Map());
  const ringElsRef = useRef<Map<number, SVGCircleElement>>(new Map());
  const dotElsRef = useRef<Map<number, SVGCircleElement>>(new Map());

  const controllerRef = useRef<CutawaySceneController | null>(null);

  const [visibility, setVisibility] = useState<LayerVisibilityState>({
    ins: true,
    core: true,
    pcm: true,
    plate: true,
    bay: true,
  });
  const [prevMode, setPrevMode] = useState<CutawayModeId | undefined>(activeMode);
  const [pcmPhase, setPcmPhase] = useState<PcmPhase>(
    activeMode === "ascent" ? "liquid" : "solid",
  );
  if (activeMode !== prevMode) {
    setPrevMode(activeMode);
    setPcmPhase(activeMode === "ascent" ? "liquid" : "solid");
  }

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>({
    edges: true,
    callouts: true,
    shadows: true,
    grid: true,
  });
  const [projection, setProjection] = useState<CadProjection>("ortho");
  const [highlightedLayer, setHighlightedLayer] = useState<CadLayerId | null>(
    null,
  );
  const [hoverTip, setHoverTip] = useState<HoverPartInfo | null>(null);
  const [compactLegend, setCompactLegend] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hudMinimizedOverride, setHudMinimizedOverride] = useState<
    boolean | null
  >(null);
  const [stats, setStats] = useState<CadLiveStats>({
    solidFracPct: "--",
    porosityPct: "--",
    trisLabel: "meshing...",
    latticeNote: "sheet gyroid · Al 3003",
    statusTitle: "Model",
    statusMessage: "Initializing 3D assembly...",
    meshing: true,
    webglUnavailable: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const controller = new CutawaySceneController(
      canvas,
      {
        viewport: viewportRef.current,
        leadersSvg: leadersRef.current,
        calloutBox: calloutBoxRef.current,
        hud: hudRef.current,
        toolbar: toolbarRef.current,
        legend: legendRef.current,
        calloutEls: calloutElsRef.current,
        haloEls: haloElsRef.current,
        lineEls: lineElsRef.current,
        ringEls: ringElsRef.current,
        dotEls: dotElsRef.current,
      },
      {
        onStatsChange: setStats,
        onProjectionChange: setProjection,
        onCompactLegendChange: (compact) => setCompactLegend(compact),
        onHoverChange: setHoverTip,
        createGyroidWorker: () =>
          new Worker(new URL("../../workers/gyroid.worker.ts", import.meta.url)),
      },
    );

    controllerRef.current = controller;
    let initRafId: number | null = window.requestAnimationFrame(() => {
      initRafId = null;
      controller.init();
    });

    window.__stratos = {
      flyTo: (name) => controller.flyTo(name),
      setProjection: (proj) => controller.setProjection(proj),
      render: () => controller.requestRender(),
    };

    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        controller.measureCallouts();
      });
    }

    return () => {
      if (initRafId !== null) {
        window.cancelAnimationFrame(initRafId);
      }
      if (window.__stratos) {
        delete window.__stratos;
      }
      controller.dispose();
      controllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    controllerRef.current?.setLayerVisibility(visibility);
  }, [visibility]);

  useEffect(() => {
    controllerRef.current?.setPcmPhase(pcmPhase);
  }, [pcmPhase]);

  useEffect(() => {
    controllerRef.current?.setDisplayOptions(displayOptions);
  }, [displayOptions]);

  useEffect(() => {
    if (!focusedLayer) return;
    const target = THERMAL_TO_CAD[focusedLayer];
    controllerRef.current?.highlightLayer(target, true);
    const timer = setTimeout(() => {
      controllerRef.current?.highlightLayer(target, false);
    }, 900);
    return () => {
      clearTimeout(timer);
      controllerRef.current?.highlightLayer(target, false);
    };
  }, [focusedLayer]);

  const activeHighlight =
    highlightedLayer ?? (focusedLayer ? THERMAL_TO_CAD[focusedLayer] : null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (
        targetEl?.closest("input, textarea, select") ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }
      if (e.key === "Escape" && drawerOpen) {
        setDrawerOpen(false);
        return;
      }
      const key = e.key.toLowerCase();
      const viewMap: Record<string, CadViewName> = {
        i: "iso",
        f: "front",
        t: "top",
        r: "right",
      };
      const targetView = viewMap[key];
      if (targetView) {
        controllerRef.current?.flyTo(targetView);
      } else if (key === "p") {
        controllerRef.current?.setProjection(
          projection === "ortho" ? "persp" : "ortho",
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, projection]);

  const toggleLayerVisibility = (layerId: CadLayerId) => {
    setVisibility((prev) => ({ ...prev, [layerId]: !prev[layerId] }));
  };

  const setLayerHover = (layerId: CadLayerId, on: boolean) => {
    setHighlightedLayer(on ? layerId : null);
    controllerRef.current?.highlightLayer(layerId, on);
  };

  return (
    <div
      ref={shellRef}
      data-testid="stratos-3d-workbench"
      className={cn(
        "cad-shell",
        variant === "embedded"
          ? "cad-shell-embedded"
          : "cad-shell-workstation",
        drawerOpen && "drawer-open",
      )}
    >
      <aside
        ref={sideRef}
        id={sidebarId}
        className="cad-side"
        aria-label="Assembly tree and display options"
      >
        <div className="cad-brand">
          <svg width="32" height="32" viewBox="0 0 34 34" aria-hidden="true">
            <rect
              x="1"
              y="1"
              width="32"
              height="32"
              rx="7"
              fill="none"
              stroke="var(--cad-accent)"
              strokeWidth="1.5"
            />
            <path
              d="M7 22.5h20M7 17h20M7 11.5h20"
              stroke="var(--cad-accent)"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.45"
            />
            <path
              d="M7 22.5c4-6 6-6 10-11.5s6-4 10 0"
              fill="none"
              stroke="var(--cad-heat)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <div>
            <p className="cad-brand-title">Stratos Thermal Technologies</p>
            <p>
              Passive zero-power aerospace enclosure · stepped quarter-section
            </p>
          </div>
        </div>

        <section aria-label="Assembly layers">
          <p className="cad-sect-title">Assembly</p>
          <ul className="cad-tree">
            <li className="cad-root">
              <Cube size={14} weight="duotone" aria-hidden="true" />
              <span>Passive Zero-Power Enclosure</span>
            </li>

            {LAYER_ORDER.map((layer) => {
              const isVisible = visibility[layer.id];
              const isHighlighted = activeHighlight === layer.id;

              return (
                <li
                  key={layer.id}
                  data-layer={layer.id}
                  onPointerEnter={() => setLayerHover(layer.id, true)}
                  onPointerLeave={() => setLayerHover(layer.id, false)}
                  className={cn(
                    "cad-node",
                    !isVisible && "off",
                    isHighlighted && "hl",
                  )}
                >
                  <button
                    type="button"
                    className="cad-eye"
                    aria-pressed={isVisible}
                    aria-label={`${isVisible ? "Hide" : "Show"} ${layer.name.toLowerCase()}`}
                    onClick={() => toggleLayerVisibility(layer.id)}
                  >
                    {isVisible ? (
                      <Eye size={15} weight="regular" aria-hidden="true" />
                    ) : (
                      <EyeSlash size={15} weight="regular" aria-hidden="true" />
                    )}
                  </button>

                  <span className={cn("cad-sw", layer.swatchClass)} />

                  <div className="cad-nm">
                    <button
                      type="button"
                      className="cad-nm-btn"
                      onClick={() => onLayerFocus?.(layer.thermalMap)}
                    >
                      <b>{layer.name}</b>
                      <small>
                        {layer.detail}{" "}
                        <span className="cad-mono">{layer.mono}</span>
                      </small>
                    </button>

                    {layer.id === "core" && stats.meshing && (
                      <span className="cad-badge">
                        <i aria-hidden="true" />
                        meshing lattice...
                      </span>
                    )}

                    {layer.id === "pcm" && (
                      <div
                        className="cad-seg"
                        role="group"
                        aria-label="PCM phase"
                      >
                        <button
                          type="button"
                          data-phase="solid"
                          aria-pressed={pcmPhase === "solid"}
                          onClick={() => setPcmPhase("solid")}
                        >
                          Solid
                        </button>
                        <button
                          type="button"
                          data-phase="liquid"
                          aria-pressed={pcmPhase === "liquid"}
                          onClick={() => setPcmPhase("liquid")}
                        >
                          Liquid
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-label="Display options">
          <p className="cad-sect-title">Display</p>
          <div className="cad-opts">
            <label htmlFor={`${sidebarId}-edges`} className="cad-chk">
              <input
                id={`${sidebarId}-edges`}
                name="edges"
                aria-label="Edges"
                type="checkbox"
                checked={displayOptions.edges}
                onChange={(e) =>
                  setDisplayOptions((prev) => ({
                    ...prev,
                    edges: e.target.checked,
                  }))
                }
              />
              <span aria-hidden="true" />
              Edges
            </label>

            <label htmlFor={`${sidebarId}-callouts`} className="cad-chk">
              <input
                id={`${sidebarId}-callouts`}
                name="callouts"
                aria-label="Callouts"
                type="checkbox"
                checked={displayOptions.callouts}
                onChange={(e) =>
                  setDisplayOptions((prev) => ({
                    ...prev,
                    callouts: e.target.checked,
                  }))
                }
              />
              <span aria-hidden="true" />
              Callouts
            </label>

            <label htmlFor={`${sidebarId}-shadows`} className="cad-chk">
              <input
                id={`${sidebarId}-shadows`}
                name="shadows"
                aria-label="Shadows"
                type="checkbox"
                checked={displayOptions.shadows}
                onChange={(e) =>
                  setDisplayOptions((prev) => ({
                    ...prev,
                    shadows: e.target.checked,
                  }))
                }
              />
              <span aria-hidden="true" />
              Shadows
            </label>

            <label htmlFor={`${sidebarId}-grid`} className="cad-chk">
              <input
                id={`${sidebarId}-grid`}
                name="grid"
                aria-label="Grid"
                type="checkbox"
                checked={displayOptions.grid}
                onChange={(e) =>
                  setDisplayOptions((prev) => ({
                    ...prev,
                    grid: e.target.checked,
                  }))
                }
              />
              <span aria-hidden="true" />
              Grid
            </label>
          </div>
        </section>

        <dl className="cad-tblock" aria-label="Drawing title block">
          <div>
            <dt>Envelope</dt>
            <dd>100 x 100 x 150 mm</dd>
          </div>
          <div>
            <dt>Avionics bay</dt>
            <dd>48 x 48 x 98 mm</dd>
          </div>
          <div>
            <dt>Section</dt>
            <dd>1/4 cut · 6/8 mm steps</dd>
          </div>
          <div>
            <dt>Lattice</dt>
            <dd>{stats.latticeNote}</dd>
          </div>
          <div>
            <dt>Units</dt>
            <dd>MMGS · 1:1</dd>
          </div>
        </dl>
      </aside>

      <div ref={viewportRef} className="cad-viewport">
        <canvas
          ref={canvasRef}
          className="cad-canvas"
          aria-label="3D cutaway model. Drag to orbit, right-drag to pan, scroll to zoom."
        />

        <svg ref={leadersRef} className="cad-leaders" aria-hidden="true">
          {CAD_CALLOUTS.map((c) => (
            <g key={c.id}>
              <path
                ref={(el) => {
                  if (el) haloElsRef.current.set(c.id, el);
                  else haloElsRef.current.delete(c.id);
                }}
                fill="none"
                stroke="rgba(5, 8, 12, 0.72)"
                strokeWidth="3.6"
                strokeLinejoin="round"
              />
              <path
                ref={(el) => {
                  if (el) lineElsRef.current.set(c.id, el);
                  else lineElsRef.current.delete(c.id);
                }}
                fill="none"
                stroke="var(--cad-vp-accent)"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <circle
                ref={(el) => {
                  if (el) ringElsRef.current.set(c.id, el);
                  else ringElsRef.current.delete(c.id);
                }}
                r="7"
                fill="none"
                stroke="rgba(142, 203, 246, 0.45)"
                strokeWidth="1"
              />
              <circle
                ref={(el) => {
                  if (el) dotElsRef.current.set(c.id, el);
                  else dotElsRef.current.delete(c.id);
                }}
                r="3.2"
                fill="var(--cad-vp-accent)"
                stroke="var(--cad-vp-bg)"
                strokeWidth="1.5"
              />
            </g>
          ))}
        </svg>

        <div ref={calloutBoxRef} className="cad-callouts">
          {CAD_CALLOUTS.map((c) => (
            <div
              key={c.id}
              ref={(el) => {
                if (el) calloutElsRef.current.set(c.id, el);
                else calloutElsRef.current.delete(c.id);
              }}
              onPointerEnter={() => setLayerHover(c.layer, true)}
              onPointerLeave={() => setLayerHover(c.layer, false)}
              className={cn("cad-callout", c.side)}
            >
              <span className="cad-bl">{c.id}</span>
              <span className="cad-ct">
                <b>{c.title}</b>
                <small>{c.subtitle}</small>
              </span>
            </div>
          ))}
        </div>

        <nav
          ref={toolbarRef}
          className="cad-vb cad-glass"
          aria-label="View orientation"
        >
          <button
            type="button"
            className="cad-drawer-btn"
            aria-expanded={drawerOpen}
            aria-controls={sidebarId}
            title="Assembly tree"
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <List size={15} weight="bold" aria-hidden="true" />
            <span className="cad-lbl">Tree</span>
          </button>

          <button
            type="button"
            className="primary"
            data-view="iso"
            title="Isometric reset (I)"
            onClick={() => controllerRef.current?.flyTo("iso")}
          >
            <Cube size={15} weight="bold" aria-hidden="true" />
            <span className="cad-lbl">Isometric Reset</span>
          </button>

          <span className="cad-sep" aria-hidden="true" />

          <button
            type="button"
            data-view="front"
            title="Front view (F)"
            onClick={() => controllerRef.current?.flyTo("front")}
          >
            <Square size={14} weight="duotone" aria-hidden="true" />
            <span className="cad-lbl">Front</span>
          </button>

          <button
            type="button"
            data-view="top"
            title="Top view (T)"
            onClick={() => controllerRef.current?.flyTo("top")}
          >
            <BoundingBox size={14} weight="duotone" aria-hidden="true" />
            <span className="cad-lbl">Top</span>
          </button>

          <button
            type="button"
            data-view="right"
            title="Right view (R)"
            onClick={() => controllerRef.current?.flyTo("right")}
          >
            <SquareHalfBottom size={14} weight="duotone" aria-hidden="true" />
            <span className="cad-lbl">Right</span>
          </button>

          <span className="cad-sep" aria-hidden="true" />

          <button
            type="button"
            aria-pressed={projection === "persp"}
            title="Toggle perspective (P)"
            onClick={() =>
              controllerRef.current?.setProjection(
                projection === "ortho" ? "persp" : "ortho",
              )
            }
          >
            <Perspective size={15} weight="duotone" aria-hidden="true" />
            <span className="cad-lbl">
              {projection === "persp" ? "Perspective" : "Orthographic"}
            </span>
          </button>

          {variant === "embedded" && (
            <>
              <span className="cad-sep" aria-hidden="true" />
              <Link
                href="/cutaway"
                title="Open dedicated 3D cutaway workstation"
              >
                <ArrowsOutSimple size={14} weight="bold" aria-hidden="true" />
                <span className="cad-lbl">Full Workstation</span>
              </Link>
            </>
          )}
        </nav>

        <aside
          ref={hudRef}
          className={cn(
            "cad-hud cad-glass",
            hudMinimizedOverride === true && "min",
            hudMinimizedOverride === false && "force-open",
          )}
          aria-label="Engineering HUD"
        >
          <header className="cad-hud-header">
            <p className="cad-hud-title">Engineering HUD</p>
            <span className="cad-pill">
              <i aria-hidden="true" />
              PASSIVE
            </span>
            <button
              type="button"
              className="cad-tgl"
              aria-expanded={hudMinimizedOverride !== true}
              onClick={() => {
                setHudMinimizedOverride((prev) =>
                  prev === null
                    ? window.innerWidth < 640
                      ? false
                      : true
                    : !prev,
                );
                controllerRef.current?.requestRender();
              }}
            >
              {hudMinimizedOverride === true ? "Show" : "Toggle"}
            </button>
          </header>

          <dl>
            <div>
              <dt>Material</dt>
              <dd>
                Al 3003 lattice <span className="cad-k">(k &gt; 150 W/m·K)</span>{" "}
                + paraffin PCM
              </dd>
            </div>
            <div>
              <dt>Ambient cold-soak boundary</dt>
              <dd className="big cold">-60 °C</dd>
            </div>
            <div>
              <dt>Core heat power</dt>
              <dd className="big heat">
                0 W<small>autonomous</small>
              </dd>
              <dd className="note">Latent heat of fusion, no heater draw</dd>
            </div>
            <div>
              <dt>Mass reduction vs active heaters</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-2">
                <span className="big cad-mono text-[21px] font-semibold leading-none text-[var(--cad-text)]">
                  ~ 60 %
                </span>
                <VerificationPill level="DESIGN_TARGET" />
              </dd>
            </div>
          </dl>

          <footer className="cad-hud-footer">
            <span>Lattice solid fraction</span>
            <span>{stats.solidFracPct}</span>
            <span>PCM-fillable porosity</span>
            <span>{stats.porosityPct}</span>
            <span>Gyroid mesh</span>
            <span>{stats.trisLabel}</span>
          </footer>
        </aside>

        {compactLegend && displayOptions.callouts && (
          <aside
            ref={legendRef}
            className="cad-legend cad-glass"
            aria-label="Callout legend"
          >
            <ol>
              {CAD_CALLOUTS.filter(
                (c) =>
                  visibility[c.layer] ||
                  Boolean(c.altLayer && visibility[c.altLayer]),
              ).map((c) => (
                <li key={c.id}>
                  <span>{c.id}</span>
                  {c.title}
                </li>
              ))}
            </ol>
          </aside>
        )}

        {hoverTip && (
          <div
            className="cad-tip cad-glass"
            style={{
              transform: `translate(${hoverTip.x}px, ${hoverTip.y}px)`,
            }}
          >
            <b>{hoverTip.title}</b>
            <span>{hoverTip.subtitle}</span>
          </div>
        )}

        {stats.webglUnavailable && (
          <div className="cad-nogl">
            <p>
              WebGL is unavailable in this browser, so the 3D cutaway cannot
              render. Open the page in a desktop browser with hardware
              acceleration enabled.
            </p>
          </div>
        )}
      </div>

      <footer className="cad-status">
        <span>
          <b>{stats.statusTitle}</b> · <span>{stats.statusMessage}</span>
        </span>
        <span className="cad-sp" />
        <span className="cad-hint">
          Orbit <kbd>Left-drag</kbd> · Pan <kbd>Right-drag</kbd> · Zoom{" "}
          <kbd>Scroll</kbd>
        </span>
        <span className="cad-units cad-mono">MMGS (mm, g, s)</span>
        <span className="cad-status-proj cad-mono">
          {projection === "persp" ? "Persp 26 deg" : "Ortho"}
        </span>
      </footer>
    </div>
  );
}
