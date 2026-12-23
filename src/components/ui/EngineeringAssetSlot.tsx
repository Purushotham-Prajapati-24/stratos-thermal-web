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
  const layerOpacity = (id: ThermalLayerId) => (activeLayer === id ? 1 : 0.65);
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
            strokeWidth="1.25"
          />
        </pattern>
        <pattern
          id="aerogel-dots"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.0" fill="var(--telemetry-cold)" opacity="0.55" />
          <circle cx="7" cy="7" r="1.0" fill="var(--telemetry-cold)" opacity="0.35" />
        </pattern>
      </defs>

      <rect
        x="16"
        y="16"
        width="608"
        height="368"
        rx="6"
        fill="var(--canvas)"
        stroke="var(--border-grid)"
      />

      <text
        x="32"
        y="40"
        fill="var(--telemetry-cold)"
        fontSize="11"
        fontWeight="600"
        fontFamily="monospace"
      >
        AMBIENT: -50C TO -75C (&lt; 10 hPa)
      </text>

      {/* Layer A */}
      <rect
        x="88"
        y="68"
        width="464"
        height="274"
        rx="4"
        fill="none"
        stroke={layerStroke("A", "var(--primary-ink)")}
        strokeWidth={activeLayer === "A" ? 3 : 1.5}
        opacity={layerOpacity("A")}
      />

      {/* Layer B */}
      <rect
        x="104"
        y="84"
        width="432"
        height="242"
        rx="3"
        fill="url(#aerogel-dots)"
        stroke={layerStroke("B", "var(--telemetry-cold)")}
        strokeWidth={activeLayer === "B" ? 2.5 : 1.3}
        opacity={layerOpacity("B")}
      />

      {/* Layer C */}
      <rect
        x="144"
        y="114"
        width="352"
        height="182"
        rx="2"
        fill="url(#tpms-gyroid-grid)"
        stroke={layerStroke("C", "var(--primary-ink)")}
        strokeWidth={activeLayer === "C" ? 2.5 : 1.5}
        opacity={layerOpacity("C")}
      />

      {/* Layer D */}
      <rect
        x="212"
        y="148"
        width="216"
        height="114"
        rx="2"
        fill="var(--surface)"
        stroke={layerStroke("D", "var(--telemetry-nominal)")}
        strokeWidth={activeLayer === "D" ? 2.5 : 1.6}
        opacity={layerOpacity("D")}
      />

      {/* Protected Avionics */}
      <rect
        x="228"
        y="162"
        width="84"
        height="38"
        rx="2"
        fill="var(--surface-elevated)"
        stroke="var(--border-strong)"
      />
      <text
        x="270"
        y="185"
        textAnchor="middle"
        fill="var(--ink-primary)"
        fontSize="10.5"
        fontWeight="600"
        fontFamily="monospace"
      >
        2S2P Li-ION
      </text>
      <rect
        x="324"
        y="162"
        width="88"
        height="38"
        rx="2"
        fill="var(--surface-elevated)"
        stroke="var(--border-strong)"
      />
      <text
        x="368"
        y="185"
        textAnchor="middle"
        fill="var(--ink-primary)"
        fontSize="10.5"
        fontWeight="600"
        fontFamily="monospace"
      >
        OBC + TT&amp;C
      </text>
      <rect
        x="228"
        y="210"
        width="184"
        height="36"
        rx="2"
        fill="var(--surface-elevated)"
        stroke="var(--border-strong)"
      />
      <text
        x="320"
        y="232"
        textAnchor="middle"
        fill="var(--ink-secondary)"
        fontSize="10.5"
        fontWeight="600"
        fontFamily="monospace"
      >
        OPTICS &amp; ADCs (0-35C)
      </text>

      {/* Cu Thermal Grounding Pads */}
      <rect x="206" y="172" width="8" height="24" fill="var(--primary)" />
      <rect x="426" y="172" width="8" height="24" fill="var(--primary)" />

      {/* Thermal Flux Vector Indicators */}
      {isCharging && (
        <g stroke="var(--primary-ink)" strokeWidth="2.2" fill="none">
          <path d="M 212 205 L 160 205" />
          <path d="M 168 199 L 160 205 L 168 211" />
          <path d="M 428 205 L 480 205" />
          <path d="M 472 199 L 480 205 L 472 211" />
          <text
            x="608"
            y="40"
            textAnchor="end"
            fill="var(--primary-ink)"
            stroke="none"
            fontSize="11"
            fontWeight="600"
            fontFamily="monospace"
          >
            BAY -&gt; PCM (+15C to +30C MELT)
          </text>
        </g>
      )}
      {!isCharging && !isBreathe && (
        <g stroke="var(--telemetry-nominal)" strokeWidth="2.2" fill="none">
          <path d="M 158 205 L 206 205" />
          <path d="M 198 199 L 206 205 L 198 211" />
          <path d="M 482 205 L 434 205" />
          <path d="M 442 199 L 434 205 L 442 211" />
          <text
            x="608"
            y="40"
            textAnchor="end"
            fill="var(--telemetry-nominal)"
            stroke="none"
            fontSize="11"
            fontWeight="600"
            fontFamily="monospace"
          >
            PCM -&gt; BAY (5-25C FLOAT, 0 W)
          </text>
        </g>
      )}
      {isBreathe && (
        <g stroke="var(--telemetry-critical)" strokeWidth="2.2" fill="none">
          <path d="M 104 126 L 66 102" />
          <path d="M 74 100 L 66 102 L 70 110" />
          <path d="M 536 126 L 574 102" />
          <path d="M 566 100 L 574 102 L 570 110" />
          <text
            x="608"
            y="40"
            textAnchor="end"
            fill="var(--telemetry-critical)"
            stroke="none"
            fontSize="11"
            fontWeight="600"
            fontFamily="monospace"
          >
            CONCEPTUAL VENT (-60C RE-FREEZE)
          </text>
        </g>
      )}

      {/* Opaque Label Chips so text never overlaps hatched geometry */}
      <g>
        <rect
          x="96"
          y="57"
          width="176"
          height="20"
          rx="3"
          fill="var(--surface)"
          stroke={activeLayer === "A" ? "var(--primary-ink)" : "var(--border-grid)"}
        />
        <text
          x="104"
          y="71"
          fill={activeLayer === "A" ? "var(--primary-ink)" : "var(--ink-primary)"}
          fontSize="10"
          fontWeight="600"
          fontFamily="monospace"
        >
          Layer A: IR Reflector (&lt;0.05)
        </text>
      </g>

      <g>
        <rect
          x="358"
          y="74"
          width="172"
          height="20"
          rx="3"
          fill="var(--surface)"
          stroke={activeLayer === "B" ? "var(--telemetry-cold)" : "var(--border-grid)"}
        />
        <text
          x="444"
          y="88"
          textAnchor="middle"
          fill={activeLayer === "B" ? "var(--telemetry-cold)" : "var(--ink-primary)"}
          fontSize="10"
          fontWeight="600"
          fontFamily="monospace"
        >
          Layer B: 12 mm Aerogel/EPE
        </text>
      </g>

      <g>
        <rect
          x="152"
          y="104"
          width="196"
          height="20"
          rx="3"
          fill="var(--surface)"
          stroke={activeLayer === "C" ? "var(--primary-ink)" : "var(--border-grid)"}
        />
        <text
          x="160"
          y="118"
          fill={activeLayer === "C" ? "var(--primary-ink)" : "var(--ink-primary)"}
          fontSize="10"
          fontWeight="600"
          fontFamily="monospace"
        >
          Layer C: TPMS + PCM (220 kJ/kg)
        </text>
      </g>

      <g>
        <rect
          x="236"
          y="270"
          width="168"
          height="20"
          rx="3"
          fill="var(--surface)"
          stroke={activeLayer === "D" ? "var(--telemetry-nominal)" : "var(--border-grid)"}
        />
        <text
          x="320"
          y="284"
          textAnchor="middle"
          fill={activeLayer === "D" ? "var(--telemetry-nominal)" : "var(--ink-primary)"}
          fontSize="10"
          fontWeight="600"
          fontFamily="monospace"
        >
          Layer D: 2.0 mm Al/Cu Plate
        </text>
      </g>

      <text
        x="320"
        y="372"
        textAnchor="middle"
        fill="var(--ink-secondary)"
        fontSize="11"
        fontFamily="monospace"
      >
        OUTER: 100 x 100 x 150 mm (1.5U) &middot; INNER BAY: 48 x 48 x 98 mm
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
        rx="6"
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
        rx="4"
        fill="var(--surface)"
        stroke="var(--telemetry-cold)"
        strokeWidth="1.75"
      />
      <rect
        x="208"
        y="90"
        width="224"
        height="172"
        rx="3"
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
        rx="2"
        fill="var(--canvas)"
        stroke="var(--telemetry-nominal)"
        strokeWidth="1.75"
      />
      <text
        x="320"
        y="174"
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
 * Renders verified CAD/MATLAB PNG figures when present, falling back to
 * theme-synchronized vector engineering schematics.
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
            alt={`Stratos Thermal ${asset.title} (${asset.aspectLabel})`}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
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

      <figcaption className="border-t border-grid bg-surface px-4 py-2.5 text-xs text-ink-secondary">
        {asset.caption}
      </figcaption>
    </figure>
  );
}
