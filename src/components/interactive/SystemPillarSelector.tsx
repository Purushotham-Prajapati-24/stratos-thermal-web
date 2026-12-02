"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckSquare, Compass, Cpu, Hexagon, Wind } from "@phosphor-icons/react";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VerificationPill } from "@/components/ui/VerificationPill";
import { SYSTEM_PILLARS } from "@/data/systems";
import { cn } from "@/lib/cn";
import type { SystemPillarId } from "@/types/aerospace";

const PILLAR_ICON: Record<SystemPillarId, typeof Cpu> = {
  "STRATOS-1.5U": Cpu,
  "TPMS-GYROID": Hexagon,
  "STRATOS-DUAL": Compass,
  "STRATOS-BREATHE": Wind,
};

/**
 * Interactive 4-pillar architecture explorer backed by official shadcn/ui Tabs
 * and React Bits SpotlightCard.
 */
export function SystemPillarSelector() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<SystemPillarId>("STRATOS-1.5U");

  const activePillar =
    SYSTEM_PILLARS.find((pillar) => pillar.id === selectedId) ??
    SYSTEM_PILLARS[0]!;

  return (
    <Tabs
      value={selectedId}
      onValueChange={(value) => setSelectedId(value as SystemPillarId)}
      orientation="vertical"
      className="grid grid-cols-1 gap-5 lg:grid-cols-12"
    >
      <TabsList
        variant="line"
        aria-label="Stratos thermal system pillars"
        className="flex h-auto w-full flex-col items-stretch gap-2.5 lg:col-span-5"
      >
        {SYSTEM_PILLARS.map((pillar) => {
          const Icon = PILLAR_ICON[pillar.id];
          const isSelected = pillar.id === selectedId;

          return (
            <TabsTrigger
              key={pillar.id}
              value={pillar.id}
              className={cn(
                "flex h-auto w-full flex-col items-start gap-2 rounded-lg border p-4 text-left whitespace-normal transition-all",
                isSelected
                  ? "border-primary bg-surface shadow-xs"
                  : "border-grid bg-surface/60 hover:border-strong hover:bg-surface",
              )}
            >
              <div className="flex w-full flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-ink-primary">
                  <Icon
                    size={18}
                    weight="duotone"
                    className={isSelected ? "text-primary-ink" : "text-cold"}
                    aria-hidden="true"
                  />
                  <span>{pillar.id}</span>
                </span>
                <VerificationPill level={pillar.verification} />
              </div>
              <div className="font-display text-base font-bold text-ink-primary">
                {pillar.title}
              </div>
              <div className="font-mono text-[11px] text-ink-secondary">
                {pillar.subtitle}
              </div>
            </TabsTrigger>
          );
        })}
      </TabsList>

      <SpotlightCard className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-primary-ink">
                {activePillar.id}
              </span>
              <VerificationPill level={activePillar.verification} />
              {activePillar.secondaryVerification && (
                <VerificationPill level={activePillar.secondaryVerification} />
              )}
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              {activePillar.title}
            </h3>
            <p className="mt-1 font-mono text-xs font-medium text-cold">
              {activePillar.subtitle}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {activePillar.summary}
            </p>

            <Separator className="my-6" />

            <div>
              <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-ink-secondary uppercase">
                Subsystem Engineering Parameters
              </span>
              <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activePillar.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2.5 rounded-md border border-grid bg-canvas p-3 text-xs leading-relaxed text-ink-primary"
                  >
                    <CheckSquare
                      size={16}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-nominal"
                      aria-hidden="true"
                    />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </SpotlightCard>
    </Tabs>
  );
}
