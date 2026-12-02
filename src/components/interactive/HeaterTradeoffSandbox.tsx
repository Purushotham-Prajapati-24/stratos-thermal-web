"use client";

import { useState } from "react";
import { SlidersHorizontal } from "@phosphor-icons/react";
import { CountUp } from "@/components/react-bits/CountUp";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";
import { ActionButton } from "@/components/ui/ActionButton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { VerificationPill } from "@/components/ui/VerificationPill";
import { MISSION_PROFILE_PRESETS } from "@/data/defense";
import {
  calculateHeaterTradeoff,
  HEATER_BOUNDS,
} from "@/lib/heater-calculator";
import { cn } from "@/lib/cn";
import type { MissionProfileId } from "@/types/aerospace";

/**
 * Interactive parametric calculator built with shadcn/ui Card and React Bits
 * CountUp + SpotlightCard readouts contrasting 0 W passive containment against
 * resistive heater battery drain.
 */
export function HeaterTradeoffSandbox() {
  const [profileId, setProfileId] = useState<MissionProfileId>("tactical-uav");
  const [durationHours, setDurationHours] = useState<number>(3.5);
  const [heaterWatts, setHeaterWatts] = useState<number>(30);

  const selectedPreset =
    MISSION_PROFILE_PRESETS.find((preset) => preset.id === profileId) ??
    MISSION_PROFILE_PRESETS[0]!;

  const result = calculateHeaterTradeoff({
    profileId,
    durationHours,
    heaterWatts,
  });

  const handleSelectProfile = (id: MissionProfileId) => {
    const preset = MISSION_PROFILE_PRESETS.find((item) => item.id === id);
    setProfileId(id);
    if (preset) {
      setDurationHours(preset.defaultDurationHours);
      setHeaterWatts(preset.defaultHeaterWatts);
    }
  };

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <CardHeader className="flex flex-wrap flex-row items-center justify-between gap-3 border-b border-grid bg-elevated px-5 py-4">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal
            size={18}
            weight="duotone"
            className="text-primary-ink"
            aria-hidden="true"
          />
          <CardTitle className="font-display text-base font-bold text-ink-primary sm:text-lg">
            Passive vs. Active Heater Trade-Off Sandbox
          </CardTitle>
        </div>
        <VerificationPill level={result.verification} />
      </CardHeader>

      <CardContent className="grid grid-cols-1 px-0 lg:grid-cols-12">
        <div className="flex flex-col gap-6 border-b border-grid p-5 sm:p-6 lg:col-span-6 lg:border-r lg:border-b-0">
          <div>
            <span className="block font-mono text-[11px] font-medium tracking-[0.06em] text-ink-secondary uppercase">
              1. Mission Profile Preset
            </span>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {MISSION_PROFILE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectProfile(preset.id)}
                  className={cn(
                    "rounded-md border p-3 text-left transition-all cursor-pointer",
                    preset.id === profileId
                      ? "border-primary bg-elevated shadow-xs"
                      : "border-grid bg-canvas hover:border-strong",
                  )}
                >
                  <span className="block font-mono text-xs font-semibold text-ink-primary">
                    {preset.label}
                  </span>
                  <span className="mt-1 block font-mono text-[10.5px] font-medium text-cold">
                    {preset.altitudeBand}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
              {selectedPreset.operationalNote}
            </p>
          </div>

          <Separator />

          <div>
            <div className="flex items-center justify-between gap-2">
              <Label
                htmlFor="cold-soak-duration"
                className="font-mono text-xs text-ink-primary"
              >
                2. External Cold-Soak Duration
              </Label>
              <Badge variant="amber" className="font-mono text-xs tabular-nums">
                {result.durationHours} hrs
              </Badge>
            </div>
            <input
              id="cold-soak-duration"
              type="range"
              min={HEATER_BOUNDS.MIN_DURATION_HOURS}
              max={HEATER_BOUNDS.MAX_DURATION_HOURS}
              step={0.5}
              value={durationHours}
              onChange={(event) => setDurationHours(Number(event.target.value))}
              className="stratos-slider mt-3 w-full"
            />
            <div className="mt-1.5 flex justify-between font-mono text-[10.5px] text-ink-muted">
              <span>2.0 hrs</span>
              <span>5.0 hrs</span>
              <span>8.0 hrs</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <Label
                htmlFor="legacy-heater-watts"
                className="font-mono text-xs text-ink-primary"
              >
                3. Legacy Active Heater Power
              </Label>
              <Badge variant="cold" className="font-mono text-xs tabular-nums">
                {result.heaterWatts} W
              </Badge>
            </div>
            <input
              id="legacy-heater-watts"
              type="range"
              min={HEATER_BOUNDS.MIN_HEATER_WATTS}
              max={HEATER_BOUNDS.MAX_HEATER_WATTS}
              step={5}
              value={heaterWatts}
              onChange={(event) => setHeaterWatts(Number(event.target.value))}
              className="stratos-slider mt-3 w-full"
            />
            <div className="mt-1.5 flex justify-between font-mono text-[10.5px] text-ink-muted">
              <span>10 W</span>
              <span>35 W</span>
              <span>60 W</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-canvas p-5 sm:p-6 lg:col-span-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SpotlightCard className="p-4">
              <span className="font-mono text-[11px] font-medium text-ink-secondary">
                Electrical Energy Saved
              </span>
              <div
                data-testid="energy-saved-wh"
                className="mt-2 font-mono text-3xl font-bold text-primary-ink tabular-nums"
              >
                <CountUp
                  to={result.energySavedWh}
                  decimals={result.energySavedWh % 1 !== 0 ? 1 : 0}
                  suffix=" Wh"
                  duration={0.45}
                />
              </div>
              <p className="mt-1 font-mono text-[11px] text-ink-secondary">
                {result.heaterWatts} W &times; {result.durationHours} h (
                {result.energySavedKwh} kWh)
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-4">
              <span className="font-mono text-[11px] font-medium text-ink-secondary">
                Single-Point Electrical Risk
              </span>
              <div className="mt-2 font-mono text-base font-semibold text-nominal">
                {result.singlePointFailureRisk}
              </div>
              <p className="mt-1.5 font-mono text-[11px] font-medium text-critical">
                vs. {result.legacyFailureMode}
              </p>
            </SpotlightCard>
          </div>

          <div className="mt-4 rounded-lg border border-grid bg-surface p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium text-ink-secondary">
                Qualitative Auxiliary Mass Impact
              </span>
              <VerificationPill level="DESIGN_TARGET" />
            </div>
            <p className="mt-2 text-sm text-ink-primary">
              {result.auxiliaryMassImpact}
            </p>
            <p className="mt-2 font-mono text-[11px] text-ink-muted">
              Note: Parametric first-order energy conservation estimate only;
              actual mass reduction depends on mission DMLS geometry and payload
              heat dissipation.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <ActionButton href="/contact#dossier-console" variant="primary">
              Request Technical Dossier
            </ActionButton>
            <Badge variant="nominal" className="font-mono text-xs px-3 py-1">
              0 W Active Draw
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
