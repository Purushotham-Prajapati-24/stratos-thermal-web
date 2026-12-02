"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { VerificationPill } from "@/components/ui/VerificationPill";
import { DUAL_ZONE_FLIGHT_PROFILE } from "@/data/validation";
import { useIsHydrated } from "@/lib/use-is-hydrated";

/**
 * Chart B: Target 0-240 minute dual-zone stratospheric thermal stability profile.
 */
export function DualZoneFlightChart() {
  const mounted = useIsHydrated();

  return (
    <div className="flex flex-col justify-between rounded-lg border border-grid bg-surface p-5 shadow-[var(--card-shadow)] sm:p-6">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-grid pb-4">
          <div>
            <span className="font-mono text-[11px] font-semibold text-cold">
              Chart B &middot; 0-240 min STRATOS-DUAL Target Envelope
            </span>
            <h3 className="mt-1 font-display text-lg font-bold text-ink-primary">
              Dual-Zone Stratospheric Thermal Profile
            </h3>
          </div>
          <VerificationPill level="ILLUSTRATIVE_TARGET_PROFILE" />
        </div>

        <div className="mt-3 flex flex-wrap gap-4 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5 text-nominal">
            <span className="size-2 rounded-full bg-nominal" aria-hidden="true" />
            Stratos Regulated Core (+5C to +25C)
          </span>
          <span className="inline-flex items-center gap-1.5 text-critical">
            <span className="size-2 rounded-full bg-critical" aria-hidden="true" />
            Uninsulated Raw PCM Boom (-60C)
          </span>
          <span className="inline-flex items-center gap-1.5 text-cold">
            <span className="size-2 rounded-full bg-cold" aria-hidden="true" />
            Ambient
          </span>
        </div>

        <div className="mt-4 h-[320px] w-full rounded-md border border-grid bg-canvas p-3">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={[...DUAL_ZONE_FLIGHT_PROFILE]}
                margin={{ top: 12, right: 16, left: -12, bottom: 8 }}
              >
                <CartesianGrid
                  stroke="var(--border-grid)"
                  strokeDasharray="3 3"
                />
                <ReferenceArea
                  y1={5}
                  y2={25}
                  fill="var(--telemetry-nominal)"
                  fillOpacity={0.12}
                />
                <XAxis
                  dataKey="timeMin"
                  stroke="var(--ink-secondary)"
                  tick={{ fill: "var(--ink-secondary)", fontSize: 11 }}
                  tickFormatter={(v: number) => `${v}m`}
                />
                <YAxis
                  domain={[-70, 35]}
                  stroke="var(--ink-secondary)"
                  tick={{ fill: "var(--ink-secondary)", fontSize: 11 }}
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
                <Line
                  type="monotone"
                  dataKey="stratosCoreC"
                  name="Stratos Core (C)"
                  stroke="var(--telemetry-nominal)"
                  strokeWidth={2.5}
                  dot={{ r: 2.5, fill: "var(--telemetry-nominal)" }}
                />
                <Line
                  type="monotone"
                  dataKey="uninsulatedBoomC"
                  name="External Boom Raw PCM (C)"
                  stroke="var(--telemetry-critical)"
                  strokeWidth={2.3}
                  dot={{ r: 2.5, fill: "var(--telemetry-critical)" }}
                />
                <Line
                  type="monotone"
                  dataKey="ambientC"
                  name="Stratospheric Ambient (C)"
                  stroke="var(--telemetry-cold)"
                  strokeWidth={1.6}
                  strokeDasharray="4 4"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-ink-muted">
              Loading flight profile...
            </div>
          )}
        </div>
      </div>

      <p className="mt-4 border-t border-grid pt-3 text-xs leading-relaxed text-ink-secondary">
        Illustrative 4-hour flight target comparing protected core against
        uninsulated control boom prior to empirical STRATOS-DUAL flights.
      </p>
    </div>
  );
}
