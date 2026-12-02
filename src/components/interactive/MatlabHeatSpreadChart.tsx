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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { VerificationPill } from "@/components/ui/VerificationPill";
import {
  MATLAB_CAPTION_DISCLOSURE,
  MATLAB_HEAT_SPREAD_SERIES,
} from "@/data/validation";
import { cn } from "@/lib/cn";
import { useIsHydrated } from "@/lib/use-is-hydrated";

const KEY_STEP_INDICES = new Set([0, 2, 4, 6, 8, 10, 12]);

/**
 * Chart A: MATLAB 20 mm periodic aluminum-PCM lattice transient melt-spread plot
 * with presentation-ready series legend and inspectable step table view.
 */
export function MatlabHeatSpreadChart() {
  const mounted = useIsHydrated();
  const [viewMode, setViewMode] = useState<"chart" | "table">("chart");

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

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 text-primary-ink">
              <span className="size-2 rounded-full bg-primary-ink" aria-hidden="true" />
              Melt Fraction (%)
            </span>
            <span className="inline-flex items-center gap-1.5 text-cold">
              <span className="size-2 rounded-full bg-cold" aria-hidden="true" />
              Peak Temp (C)
            </span>
            <span className="inline-flex items-center gap-1.5 text-nominal">
              <span className="size-2 rounded-full bg-nominal" aria-hidden="true" />
              Mid-Plane (C)
            </span>
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode("chart")}
              className={cn(
                "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                viewMode === "chart"
                  ? "border-primary bg-primary/10 text-primary-ink"
                  : "border-grid bg-canvas text-ink-secondary hover:border-strong",
              )}
            >
              Plot View
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={cn(
                "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                viewMode === "table"
                  ? "border-primary bg-primary/10 text-primary-ink"
                  : "border-grid bg-canvas text-ink-secondary hover:border-strong",
              )}
            >
              Data Table
            </button>
          </div>
        </div>

        <div className="mt-4">
          {viewMode === "table" ? (
            <div className="h-[320px] overflow-auto rounded-md border border-grid bg-canvas">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="px-3.5">Time (s)</TableHead>
                    <TableHead className="px-3.5">Melted (%)</TableHead>
                    <TableHead className="px-3.5">Peak Temp (C)</TableHead>
                    <TableHead className="px-3.5">Mid-Plane (C)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="font-mono text-xs">
                  {MATLAB_HEAT_SPREAD_SERIES.filter((_, i) =>
                    KEY_STEP_INDICES.has(i),
                  ).map((row) => (
                    <TableRow key={row.timeSec}>
                      <TableCell className="px-3.5 py-2.5 font-medium text-ink-primary">
                        {row.timeSec.toFixed(1)} s
                      </TableCell>
                      <TableCell className="px-3.5 py-2.5 text-primary-ink font-semibold">
                        {row.meltFractionPct.toFixed(1)}%
                      </TableCell>
                      <TableCell className="px-3.5 py-2.5 text-cold">
                        {row.peakTempC.toFixed(1)} C
                      </TableCell>
                      <TableCell className="px-3.5 py-2.5 text-nominal">
                        {row.midPlaneTempC.toFixed(1)} C
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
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
                        borderRadius: "8px",
                        boxShadow: "var(--card-shadow)",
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
                <div className="flex h-full items-center justify-center text-xs text-ink-muted">
                  Loading telemetry plot...
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <p className="mt-4 border-t border-grid pt-3 text-xs leading-relaxed text-ink-secondary">
        {MATLAB_CAPTION_DISCLOSURE}
      </p>
    </div>
  );
}
