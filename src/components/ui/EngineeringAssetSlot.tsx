"use client";

import Image from "next/image";
import { useState } from "react";
import { VerificationPill } from "@/components/ui/VerificationPill";
import { ENGINEERING_ASSETS } from "@/data/assets";
import { cn } from "@/lib/cn";
import type {
  AssetSlotId,
  CutawayModeId,
  ThermalLayerId,
} from "@/types/aerospace";

interface EngineeringAssetSlotProps {
  assetId: AssetSlotId;
  activeMode?: CutawayModeId;
  activeLayer?: ThermalLayerId;
  className?: string;
}

function IsometricCutawaySchematic({
  activeMode = "cold-soak",
  activeLayer = "C",
}: {
  activeMode?: CutawayModeId;
  activeLayer?: ThermalLayerId;
}) {
  const isCharging = activeMode === "ascent";
  const isBreathe = activeMode === "breathe";
  const layerOpacity = (id: ThermalLayerId) => (activeLayer === id ? 1 : 0.62);
  const layerStroke = (id: ThermalLayerId, activeCssVar: string) =>
    activeLayer === id ? activeCssVar : "var(--border-strong)";

  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label="STRATOS-1.5U 4-Layer Thermal Enclosure Cutaway Schematic"
      className="h-full w-full select-none"
    >
      <defs>
        <pattern
          id="tpms-gyroid-grid"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 0 10 Q 5 2 10 10 T 20 10 M 10 0 Q 18 5 10 10 T 10 20"
            fill="none"
            stroke={layerStroke("C", "var(--primary-ink)")}
            strokeWidth="1.35"
          />
        </pattern>
        <pattern
          id="aerogel-dots"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.0" fill="var(--telemetry-cold)" opacity="0.6" />
          <circle cx="7" cy="7" r="1.0" fill="var(--telemetry-cold)" opacity="0.4" />
        </pattern>
      </defs>

      <rect
        x="16"
        y="16"
        width="608"
        height="368"
        fill="var(--canvas)"
        stroke="var(--border-grid)"
      />
      <line
        x1="60"
        y1="358"
        x2="580"
        y2="358"
        stroke="var(--border-strong)"
        strokeDasharray="4 4"
      />
      <text
        x="320"
        y="376"
        textAnchor="middle"
        fill="var(--ink-secondary)"
        fontSize="11"
        fontFamily="monospace"
      >
        OUTER ENVELOPE: 100 x 100 x 150 mm (1.5U) | PROTECTED BAY: 48 x 48 x 98 mm
      </text>

      <text
        x="34"
        y="42"
        fill="var(--telemetry-cold)"
        fontSize="11"
        fontWeight="600"
        fontFamily="monospace"
      >
        AMBIENT: -50C TO -75C (-60C NOMINAL, &lt; 10 hPa)
      </text>

      {/* Layer A */}
      <rect
        x="96"
        y="64"
        width="448"
        height="270"
        fill="none"
        stroke={layerStroke("A", "var(--primary-ink)")}
        strokeWidth={activeLayer === "A" ? 3 : 1.5}
        opacity={layerOpacity("A")}
      />

      {/* Layer B */}
      <rect
        x="110"
        y="78"
        width="420"
        height="242"
        fill="url(#aerogel-dots)"
        stroke={layerStroke("B", "var(--telemetry-cold)")}
        strokeWidth={activeLayer === "B" ? 2.5 : 1.3}
        opacity={layerOpacity("B")}
      />

      {/* Layer C */}
      <rect
        x="146"
        y="108"
        width="348"
        height="182"
        fill="url(#tpms-gyroid-grid)"
        stroke={layerStroke("C", "var(--primary-ink)")}
        strokeWidth={activeLayer === "C" ? 2.5 : 1.5}
        opacity={layerOpacity("C")}
      />

      {/* Layer D */}
      <rect
        x="212"
        y="142"
        width="216"
        height="114"
        fill="var(--surface)"
        stroke={layerStroke("D", "var(--telemetry-nominal)")}
        strokeWidth={activeLayer === "D" ? 2.5 : 1.6}
        opacity={layerOpacity("D")}
      />

      {/* Protected Avionics */}
      <rect
        x="228"
        y="156"
        width="84"
        height="38"
        fill="var(--surface-elevated)"
        stroke="var(--border-strong)"
      />
      <text
        x="270"
        y="179"
        textAnchor="middle"
        fill="var(--ink-primary)"
        fontSize="10"
        fontWeight="600"
        fontFamily="monospace"
      >
        2S2P Li-ION
      </text>
      <rect
        x="324"
        y="156"
        width="88"
        height="38"
        fill="var(--surface-elevated)"
        stroke="var(--border-strong)"
      />
      <text
        x="368"
        y="179"
        textAnchor="middle"
        fill="var(--ink-primary)"
        fontSize="10"
        fontWeight="600"
        fontFamily="monospace"
      >
        OBC + TT&amp;C
      </text>
      <rect
        x="228"
        y="204"
        width="184"
        height="36"
        fill="var(--surface-elevated)"
        stroke="var(--border-strong)"
      />
      <text
        x="320"
        y="226"
        textAnchor="middle"
        fill="var(--ink-secondary)"
        fontSize="10"
        fontWeight="600"
        fontFamily="monospace"
      >
        NADIR OPTICS &amp; ADCs (0-35C)
      </text>

      {/* Cu Thermal Grounding Pads */}
      <rect x="206" y="166" width="8" height="24" fill="var(--primary)" />
      <rect x="426" y="166" width="8" height="24" fill="var(--primary)" />

      {/* Thermal Flux Vector Indicators */}
      {isCharging && (
        <g stroke="var(--primary-ink)" strokeWidth="2.2" fill="none">
          <path d="M 212 199 L 160 199" />
          <path d="M 168 193 L 160 199 L 168 205" />
          <path d="M 428 199 L 480 199" />
          <path d="M 472 193 L 480 199 L 472 205" />
          <text
            x="596"
            y="42"
            textAnchor="end"
            fill="var(--primary-ink)"
            stroke="none"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="monospace"
          >
            FLUX: BAY -&gt; PCM (+15C to +30C MELT)
          </text>
        </g>
      )}
      {!isCharging && !isBreathe && (
        <g stroke="var(--telemetry-nominal)" strokeWidth="2.2" fill="none">
          <path d="M 158 199 L 206 199" />
          <path d="M 198 193 L 206 199 L 198 205" />
          <path d="M 482 199 L 434 199" />
          <path d="M 442 193 L 434 199 L 442 205" />
          <text
            x="596"
            y="42"
            textAnchor="end"
            fill="var(--telemetry-nominal)"
            stroke="none"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="monospace"
          >
            FLUX: PCM -&gt; BAY (5-25C FLOAT, 0 W)
          </text>
        </g>
      )}
      {isBreathe && (
        <g stroke="var(--telemetry-critical)" strokeWidth="2.2" fill="none">
          <path d="M 104 120 L 66 96" />
          <path d="M 74 94 L 66 96 L 70 104" />
          <path d="M 536 120 L 574 96" />
          <path d="M 566 94 L 574 96 L 570 104" />
          <text
            x="596"
            y="42"
            textAnchor="end"
            fill="var(--telemetry-critical)"
            stroke="none"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="monospace"
          >
            CONCEPTUAL BIMETALLIC VENT (-60C RE-FREEZE)
          </text>
        </g>
      )}

      {/* Layer Callouts */}
      <text
        x="96"
        y="56"
        fill={activeLayer === "A" ? "var(--primary-ink)" : "var(--ink-secondary)"}
        fontSize="10"
        fontWeight="600"
        fontFamily="monospace"
      >
        [A] IR REFLECTOR (&lt; 0.05)
      </text>
      <text
        x="544"
        y="92"
        textAnchor="end"
        fill={activeLayer === "B" ? "var(--telemetry-cold)" : "var(--ink-secondary)"}
        fontSize="10"
        fontWeight="600"
        fontFamily="monospace"
      >
        [B] 12.0 mm AEROGEL/EPE
      </text>
      <text
        x="152"
        y="124"
        fill={activeLayer === "C" ? "var(--primary-ink)" : "var(--ink-secondary)"}
        fontSize="10"
        fontWeight="600"
        fontFamily="monospace"
      >
        [C] TPMS GYROID + PCM (220 kJ/kg)
      </text>
      <text
        x="424"
        y="136"
        textAnchor="end"
        fill={activeLayer === "D" ? "var(--telemetry-nominal)" : "var(--ink-secondary)"}
        fontSize="10"
        fontWeight="600"
        fontFamily="monospace"
      >
        [D] 2.0 mm Al/Cu PLATE
      </text>
    </svg>
  );
}

function OrthographicViewSchematic({ assetId }: { assetId: AssetSlotId }) {
  const labels: Record<
    AssetSlotId,
    { dimA: string; dimB: string; notes: string }
  > = {
    fig1_isometric: {
      dimA: "100 x 100 x 150 mm",
      dimB: "3/4 Cutaway Assembly",
      notes: "1.5U Modular Drop-In Chassis",
    },
    fig2_front: {
      dimA: "WIDTH: 100.0 mm",
      dimB: "HEIGHT: 150.0 mm",
      notes: "Front Elevation | Inner Bay 48 x 98 mm | 6/8 mm Steps",
    },
    fig3_top: {
      dimA: "X: 100.0 mm",
      dimB: "Y: 100.0 mm",
      notes: "Top Section | 0.8 mm Skin + 8.2 mm EPE + 3.0 mm Aerogel",
    },
    fig4_side: {
      dimA: "DEPTH: 100.0 mm",
      dimB: "HEIGHT: 150.0 mm",
      notes: "Side Profile | Welded Al Canister + 8-12% Bellows",
    },
    fig5_matlab: {
      dimA: "CELL HEIGHT: 20.0 mm",
      dimB: "SIM WINDOW: 0 to 58.0 s",
      notes: "Periodic Al-PCM Cell | 99.7% Melted | T_peak = 109.3C",
    },
  };

  const info = labels[assetId];

  return (
    <svg
      viewBox="0 0 640 360"
      role="img"
      aria-label={`${info.notes} CAD schematic`}
      className="h-full w-full"
    >
      <rect
        x="16"
        y="16"
        width="608"
        height="328"
        fill="var(--canvas)"
        stroke="var(--border-grid)"
      />
      <line
        x1="320"
        y1="36"
        x2="320"
        y2="324"
        stroke="var(--border-grid)"
        strokeDasharray="5 5"
      />
      <line
        x1="48"
        y1="180"
        x2="592"
        y2="180"
        stroke="var(--border-grid)"
        strokeDasharray="5 5"
      />
      <rect
        x="180"
        y="64"
        width="280"
        height="224"
        fill="var(--surface)"
        stroke="var(--telemetry-cold)"
        strokeWidth="1.75"
      />
      <rect
        x="208"
        y="90"
        width="224"
        height="172"
        fill="var(--surface-elevated)"
        stroke="var(--primary-ink)"
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      <rect
        x="248"
        y="122"
        width="144"
        height="108"
        fill="var(--canvas)"
        stroke="var(--telemetry-nominal)"
        strokeWidth="1.75"
      />
      <text
        x="320"
        y="176"
        textAnchor="middle"
        fill="var(--ink-primary)"
        fontSize="12"
        fontWeight="600"
        fontFamily="monospace"
      >
        {info.dimA}
      </text>
      <text
        x="320"
        y="196"
        textAnchor="middle"
        fill="var(--ink-secondary)"
        fontSize="11"
        fontFamily="monospace"
      >
        {info.dimB}
      </text>
      <text
        x="320"
        y="328"
        textAnchor="middle"
        fill="var(--ink-secondary)"
        fontSize="10.5"
        fontFamily="monospace"
      >
        {info.notes}
      </text>
    </svg>
  );
}

function isAssetPresentInPublic(assetId: AssetSlotId): boolean {
  try {
    const raw = process.env.NEXT_PUBLIC_AVAILABLE_FIGURES;
    if (!raw) return false;
    const list = JSON.parse(raw) as string[];
    return Array.isArray(list) && list.includes(assetId);
  } catch {
    return false;
  }
}

/**
 * Renders real CAD/MATLAB PNG assets from public/images/ when present,
 * falling back cleanly to theme-aware vector engineering schematics.
 */
export function EngineeringAssetSlot({
  assetId,
  activeMode = "cold-soak",
  activeLayer = "C",
  className,
}: EngineeringAssetSlotProps) {
  const asset = ENGINEERING_ASSETS[assetId];
  const [imageMissing, setImageMissing] = useState(
    () => !isAssetPresentInPublic(assetId),
  );
  const showImage = isAssetPresentInPublic(assetId) && !imageMissing;

  return (
    <figure className={cn("overflow-hidden rounded-lg border border-grid bg-canvas", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-grid bg-surface px-4 py-2.5">
        <span className="font-mono text-xs font-medium text-ink-primary">
          {asset.title}
        </span>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10.5px] text-ink-secondary">
            {asset.aspectLabel}
          </span>
          <VerificationPill level={asset.verification} />
        </div>
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-canvas">
        {showImage ? (
          <Image
            src={asset.publicPath}
            alt={asset.title}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-contain p-2"
            onError={() => setImageMissing(true)}
          />
        ) : assetId === "fig1_isometric" ? (
          <IsometricCutawaySchematic
            activeMode={activeMode}
            activeLayer={activeLayer}
          />
        ) : (
          <OrthographicViewSchematic assetId={assetId} />
        )}
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-grid bg-surface px-4 py-2 font-mono text-[11px] text-ink-secondary">
        <span>{asset.caption}</span>
        <span className="text-ink-muted">{asset.publicPath}</span>
      </figcaption>
    </figure>
  );
}
