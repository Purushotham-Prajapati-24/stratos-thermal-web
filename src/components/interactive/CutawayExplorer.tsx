"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowsOutSimple,
  Flame,
  Snowflake,
  Wind,
} from "@phosphor-icons/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EngineeringAssetSlot } from "@/components/ui/EngineeringAssetSlot";
import { Separator } from "@/components/ui/separator";
import { VerificationPill } from "@/components/ui/VerificationPill";
import { CUTAWAY_MODES, THERMAL_LAYERS } from "@/data/systems";
import { cn } from "@/lib/cn";
import type { CutawayModeId, ThermalLayerId } from "@/types/aerospace";

const DeferredCutawayWorkbench = dynamic(
  () =>
    import("@/components/interactive/StratosCutawayWorkbench").then(
      ({ StratosCutawayWorkbench }) => StratosCutawayWorkbench,
    ),
  { ssr: false },
);

const MODE_ICON: Record<CutawayModeId, typeof Flame> = {
  ascent: Flame,
  "cold-soak": Snowflake,
  breathe: Wind,
};

/**
 * Interactive 4-Layer Cutaway Workbench pairing Stratos operating modes
 * with the real-time Three.js CAD assembly and layer specification deck.
 */
export function CutawayExplorer() {
  const shouldReduceMotion = useReducedMotion();
  const [workbenchRequested, setWorkbenchRequested] = useState(false);
  const [activeMode, setActiveMode] = useState<CutawayModeId>("cold-soak");
  const [activeLayer, setActiveLayer] = useState<ThermalLayerId>("C");

  const currentMode =
    CUTAWAY_MODES.find((mode) => mode.id === activeMode) ?? CUTAWAY_MODES[0]!;
  const currentLayer =
    THERMAL_LAYERS.find((layer) => layer.id === activeLayer) ??
    THERMAL_LAYERS[0]!;

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <CardHeader className="flex flex-col justify-between gap-4 border-b border-grid bg-elevated p-5 lg:flex-row lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <CardTitle className="font-display text-lg font-bold text-ink-primary sm:text-xl">
              4-Layer 3D Cutaway &amp; Operating State Explorer
            </CardTitle>
            <Link
              href="/cutaway"
              className="inline-flex items-center gap-1 rounded-sm border border-grid bg-canvas px-2.5 py-1 text-xs font-medium text-primary-ink transition-colors hover:border-primary"
            >
              <ArrowsOutSimple size={13} weight="bold" aria-hidden="true" />
              <span>Dedicated 3D Workstation</span>
            </Link>
          </div>
          <p className="mt-1 text-xs text-ink-secondary">
            Switch flight operating mode, inspect layers A through D, and orbit or toggle the live 3D enclosure CAD model.
          </p>
        </div>

        <div
          role="group"
          aria-label="Thermal operating mode selector"
          className="flex h-auto flex-wrap justify-start gap-1 bg-canvas p-1"
        >
          {CUTAWAY_MODES.map((mode) => {
            const Icon = MODE_ICON[mode.id];
            const isActive = mode.id === activeMode;
            return (
              <button
                key={mode.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveMode(mode.id);
                  setWorkbenchRequested(true);
                }}
                className={cn(
                  "inline-flex items-center justify-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40",
                  isActive
                    ? "border-primary bg-primary text-on-primary"
                    : "border-transparent text-ink-secondary hover:text-ink-primary",
                )}
              >
                <Icon size={15} weight="duotone" aria-hidden="true" />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      </CardHeader>

      <div className="border-b border-grid bg-canvas px-5 py-3.5 sm:px-6">
        <motion.div
          key={currentMode.id}
          initial={shouldReduceMotion ? false : { opacity: 0.4, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.14 }}
          className="flex flex-col justify-between gap-2 md:flex-row md:items-center"
        >
          <p className="max-w-3xl text-sm text-ink-secondary">
            <span className="mr-2 font-mono font-semibold text-cold">
              {currentMode.thermalWindow}
            </span>
            {currentMode.description}
          </p>
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-nominal">
              Active Draw: {currentMode.activePowerDraw}
            </span>
            <VerificationPill level={currentMode.verification} />
          </div>
        </motion.div>
      </div>

      <CardContent className="px-0">
        <div id="cutaway-workbench-slot">
          <div className="space-y-5 border-b border-grid bg-canvas p-5 sm:p-6">
            <div>
              <p className="font-display text-sm font-bold text-ink-primary">
                Interactive 3D model · STRATOS-1.5U
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                Load the 3D viewer when you want to explore it. Its layer
                specifications are available below without WebGL.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {!workbenchRequested && (
                  <button
                    type="button"
                    onClick={() => setWorkbenchRequested(true)}
                    className="rounded-sm border border-primary bg-primary px-3 py-2 text-xs font-semibold text-on-primary hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Load interactive 3D model
                  </button>
                )}
                <Link
                  href="/cutaway"
                  className="inline-flex items-center gap-1 rounded-sm border border-grid bg-surface px-3 py-2 text-xs font-medium text-primary-ink hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Open full CAD workstation
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              {!workbenchRequested && (
                <div className="lg:col-span-7">
                  <EngineeringAssetSlot
                    assetId="fig1_isometric"
                    activeMode={activeMode}
                    activeLayer={activeLayer}
                  />
                </div>
              )}
              <dl
                className={cn(
                  "grid grid-cols-1 gap-3 sm:grid-cols-2",
                  workbenchRequested
                    ? "lg:col-span-12 lg:grid-cols-4"
                    : "lg:col-span-5",
                )}
              >
              {THERMAL_LAYERS.map((layer) => (
                <div
                  key={layer.id}
                  className="rounded-md border border-grid bg-surface p-3"
                >
                  <dt className="font-display text-sm font-semibold text-ink-primary">
                    {layer.code} · {layer.name}
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {layer.role}
                  </dd>
                </div>
              ))}
            </dl>
            </div>
          </div>

          {workbenchRequested && (
            <DeferredCutawayWorkbench
              variant="embedded"
              activeMode={activeMode}
              focusedLayer={activeLayer}
              onLayerFocus={setActiveLayer}
            />
          )}
        </div>

        <div className="border-t border-grid bg-surface p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {THERMAL_LAYERS.map((layer) => {
              const isSelected = layer.id === activeLayer;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayer(layer.id)}
                  className={cn(
                    "flex cursor-pointer flex-col items-start gap-1 rounded-md border p-3 text-left transition-all",
                    isSelected
                      ? "border-primary bg-elevated shadow-xs"
                      : "border-grid bg-canvas hover:border-strong",
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-primary-ink">
                      {layer.code}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-cold">
                      {layer.telemetryHighlight}
                    </span>
                  </div>
                  <span className="font-display text-sm font-bold text-ink-primary">
                    {layer.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-md border border-grid bg-canvas p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold text-ink-primary">
                {currentLayer.code} &middot; {currentLayer.name}
              </div>
              <VerificationPill level={currentLayer.verification} />
            </div>
            <Separator className="my-2.5" />
            <dl className="grid grid-cols-1 gap-4 text-xs md:grid-cols-3">
              <div>
                <dt className="text-[11px] font-medium text-ink-muted">
                  Provisional Spec
                </dt>
                <dd className="mt-0.5 leading-relaxed text-ink-primary">
                  {currentLayer.provisionalSpec}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-ink-muted">
                  1.5U CAD Assembly
                </dt>
                <dd className="mt-0.5 leading-relaxed text-ink-secondary">
                  {currentLayer.cadSpec}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-ink-muted">
                  Thermal Function
                </dt>
                <dd className="mt-0.5 leading-relaxed text-ink-secondary">
                  {currentLayer.role}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
