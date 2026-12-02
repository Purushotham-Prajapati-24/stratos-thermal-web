"use client";

import { useState } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { EngineeringAssetSlot } from "@/components/ui/EngineeringAssetSlot";
import { VerificationPill } from "@/components/ui/VerificationPill";
import {
  MATLAB_CAPTION_DISCLOSURE,
  MATLAB_HEAT_SPREAD_SERIES,
} from "@/data/validation";
import { cn } from "@/lib/cn";
import { useIsHydrated } from "@/lib/use-is-hydrated";

/**
 * Chart A: MATLAB 20 mm periodic aluminum-PCM lattice transient melt-spread plot.
 */
export function MatlabHeatSpreadChart() {
  const mounted = useIsHydrated();
  const [viewMode, setViewMode] = useState<"interactive" | "asset">(
    "interactive",
  );

  return (
    <div className="flex flex-col justify-between rounded-lg border border-grid bg-surface p-5 shadow-[var(--card-shadow)] sm:p-6">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-grid pb-4">
          <div>
            <span className="font-mono text-[11px] font-semibold text-nominal">
              Chart A &middot; 20 mm Periodic Al-PCM Cell
            </span>
            <h3 className="mt-1 font-display text-lg font-bold text-ink-primary">
              MATLAB Lattice Heat-Spreading Verification
            </h3>
          </div>
          <VerificationPill level="MATLAB_HEAT_SPREAD_MODEL" />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium text-ink-secondary">
            t = 58.0 s &middot; 99.7% Melted &middot; T_peak = 109.3C
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode("interactive")}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer",
                viewMode === "interactive"
                  ? "border-primary bg-primary/10 text-primary-ink"
                  : "border-grid bg-canvas text-ink-secondary hover:border-strong",
              )}
            >
              Live Telemetry
            </button>
            <button
              type="button"
              onClick={() => setViewMode("asset")}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer",
                viewMode === "asset"
                  ? "border-primary bg-primary/10 text-primary-ink"
                  : "border-grid bg-canvas text-ink-secondary hover:border-strong",
              )}
            >
              Figure Asset
            </button>
          </div>
        </div>

        <div className="mt-4">
          {viewMode === "asset" ? (
            <EngineeringAssetSlot assetId="fig5_matlab" />
          ) : (
            <div className="h-[320px] w-full rounded-md border border-grid bg-canvas p-3">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    data={[...MATLAB_HEAT_SPREAD_SERIES]}
                    margin={{ top: 12, right: 16, left: -12, bottom: 8 }}
                  >
                    <CartesianGrid
                      stroke="var(--border-grid)"
                      strokeDasharray="3 3"
                    />
                    <XAxis
                      dataKey="timeSec"
                      stroke="var(--ink-secondary)"
                      tick={{ fill: "var(--ink-secondary)", fontSize: 11 }}
                      tickFormatter={(v: number) => `${v}s`}
                    />
                    <YAxis
                      yAxisId="left"
                      domain={[0, 100]}
                      stroke="var(--primary-ink)"
                      tick={{ fill: "var(--primary-ink)", fontSize: 11 }}
                      tickFormatter={(v: number) => `${v}%`}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      domain={[0, 120]}
                      stroke="var(--telemetry-cold)"
                      tick={{ fill: "var(--telemetry-cold)", fontSize: 11 }}
                      tickFormatter={(v: number) => `${v}C`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--surface)",
                        border: "1px solid var(--border-strong)",
                        borderRadius: "0px",
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        color: "var(--ink-primary)",
                      }}
                    />
                    <Area
                      yAxisId="left"
                      type="monotone"
                      dataKey="meltFractionPct"
                      name="PCM Melted (%)"
                      stroke="var(--primary-ink)"
                      fill="var(--primary-ink)"
                      fillOpacity={0.18}
                      strokeWidth={2.2}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="peakTempC"
                      name="T_peak (C)"
                      stroke="var(--telemetry-cold)"
                      strokeWidth={2.2}
                      dot={false}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="midPlaneTempC"
                      name="Mid-Plane y=L/2 (C)"
                      stroke="var(--telemetry-nominal)"
                      strokeWidth={2.2}
                      dot={false}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center font-mono text-xs text-ink-muted">
                  INITIALIZING TELEMETRY PLOT...
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <p className="mt-4 border-t border-grid pt-3 font-mono text-[11px] leading-relaxed text-ink-secondary">
        {MATLAB_CAPTION_DISCLOSURE}
      </p>
    </div>
  );
}
