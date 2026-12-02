import { VerificationPill } from "@/components/ui/VerificationPill";
import { cn } from "@/lib/cn";
import type { VerifiedMetric } from "@/types/aerospace";

interface TelemetryMetricProps {
  metric: VerifiedMetric;
  className?: string;
}

/**
 * Clean quantitative telemetry cell paired with concise Data Honesty attribution.
 */
export function TelemetryMetric({ metric, className }: TelemetryMetricProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-1.5 bg-surface px-5 py-4 border-b border-grid last:border-b-0",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-ink-secondary">
          {metric.code}
        </span>
        <VerificationPill level={metric.verification} />
      </div>
      <div className="font-mono text-2xl font-semibold tracking-tight text-ink-primary tabular-nums">
        {metric.value}
      </div>
      <p className="text-xs leading-snug text-ink-secondary">
        {metric.detail}
      </p>
    </div>
  );
}
