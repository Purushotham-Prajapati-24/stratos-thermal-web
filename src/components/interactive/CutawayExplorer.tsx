"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Cube, Flame, Snowflake, Wind } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EngineeringAssetSlot } from "@/components/ui/EngineeringAssetSlot";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VerificationPill } from "@/components/ui/VerificationPill";
import { CUTAWAY_MODES, THERMAL_LAYERS } from "@/data/systems";
import { cn } from "@/lib/cn";
import type {
  AssetSlotId,
  CutawayModeId,
  ThermalLayerId,
} from "@/types/aerospace";

const VIEW_TABS: readonly { readonly id: AssetSlotId; readonly label: string }[] = [
  { id: "fig1_isometric", label: "3/4 Cutaway" },
  { id: "fig2_front", label: "Front View" },
  { id: "fig3_top", label: "Top Section" },
  { id: "fig4_side", label: "Side Stack" },
];

const MODE_ICON: Record<CutawayModeId, typeof Flame> = {
  ascent: Flame,
  "cold-soak": Snowflake,
  breathe: Wind,
};

/**
 * Interactive 4-Layer Cutaway Workbench powered by shadcn/ui Tabs, Card,
 * and Button primitives with Light/Dark theme coherence.
 */
export function CutawayExplorer() {
  const shouldReduceMotion = useReducedMotion();
  const [activeMode, setActiveMode] = useState<CutawayModeId>("cold-soak");
  const [activeLayer, setActiveLayer] = useState<ThermalLayerId>("C");
  const [activeView, setActiveView] = useState<AssetSlotId>("fig1_isometric");

  const currentMode =
    CUTAWAY_MODES.find((mode) => mode.id === activeMode) ?? CUTAWAY_MODES[0]!;
  const currentLayer =
    THERMAL_LAYERS.find((layer) => layer.id === activeLayer) ??
    THERMAL_LAYERS[0]!;

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <CardHeader className="flex flex-col justify-between gap-4 border-b border-grid bg-elevated p-5 lg:flex-row lg:items-center">
        <div>
          <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-primary-ink uppercase">
            Thermal Operating State
          </span>
          <CardTitle className="mt-1 font-display text-lg font-bold text-ink-primary sm:text-xl">
            4-Layer Cutaway &amp; CAD Inspection Workbench
          </CardTitle>
        </div>

        <Tabs
          value={activeMode}
          onValueChange={(value) => setActiveMode(value as CutawayModeId)}
        >
          <TabsList
            aria-label="Thermal operating mode selector"
            className="flex h-auto flex-wrap justify-start gap-1 bg-canvas p-1"
          >
            {CUTAWAY_MODES.map((mode) => {
              const Icon = MODE_ICON[mode.id];
              return (
                <TabsTrigger
                  key={mode.id}
                  value={mode.id}
                  className="px-3 py-1.5 font-mono text-xs data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-on-primary"
                >
                  <Icon size={15} weight="duotone" aria-hidden="true" />
                  <span>{mode.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>
      </CardHeader>

      <div className="border-b border-grid bg-canvas px-5 py-3.5 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMode.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
            className="flex flex-col justify-between gap-3 md:flex-row md:items-center"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-cold">
                  {currentMode.thermalWindow}
                </span>
                <VerificationPill level={currentMode.verification} />
              </div>
              <p className="max-w-3xl text-sm text-ink-secondary">
                {currentMode.description}
              </p>
            </div>
            <Badge variant="nominal" className="shrink-0 font-mono text-xs px-3 py-1">
              Active Power Draw: {currentMode.activePowerDraw}
            </Badge>
          </motion.div>
        </AnimatePresence>
      </div>

      <CardContent className="grid grid-cols-1 px-0 lg:grid-cols-12">
        <div className="border-b border-grid p-5 sm:p-6 lg:col-span-7 lg:border-r lg:border-b-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink-secondary">
              <Cube size={15} weight="duotone" aria-hidden="true" />
              CAD Orthographic Projection
            </span>
            <div className="flex flex-wrap gap-1.5">
              {VIEW_TABS.map((view) => (
                <Button
                  key={view.id}
                  type="button"
                  size="xs"
                  variant={activeView === view.id ? "secondary" : "ghost"}
                  onClick={() => setActiveView(view.id)}
                  className={cn(
                    "font-mono text-[11px]",
                    activeView === view.id && "border-cold text-ink-primary",
                  )}
                >
                  {view.label}
                </Button>
              ))}
            </div>
          </div>

          <EngineeringAssetSlot
            assetId={activeView}
            activeMode={activeMode}
            activeLayer={activeLayer}
          />
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
          <div>
            <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-ink-secondary uppercase">
              Select Stratified Shell Layer
            </span>
            <div className="mt-3 grid grid-cols-1 gap-2">
              {THERMAL_LAYERS.map((layer) => {
                const isSelected = layer.id === activeLayer;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayer(layer.id)}
                    className={cn(
                      "flex flex-col items-start gap-1 rounded-md border p-3 text-left transition-all cursor-pointer",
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
          </div>

          <div className="mt-5 rounded-md border border-grid bg-canvas p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-ink-primary">
                {currentLayer.code} Specification
              </span>
              <VerificationPill level={currentLayer.verification} />
            </div>

            <Separator className="my-3" />

            <dl className="space-y-3 text-xs">
              <div>
                <dt className="font-mono text-[10.5px] font-medium text-ink-muted uppercase">
                  Provisional Disclosure Spec
                </dt>
                <dd className="mt-0.5 leading-relaxed text-ink-primary">
                  {currentLayer.provisionalSpec}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10.5px] font-medium text-ink-muted uppercase">
                  Additive TPMS 1.5U CAD Spec
                </dt>
                <dd className="mt-0.5 leading-relaxed text-ink-secondary">
                  {currentLayer.cadSpec}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10.5px] font-medium text-ink-muted uppercase">
                  Thermodynamic Role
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
