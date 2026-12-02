import { VerificationPill } from "@/components/ui/VerificationPill";
import { cn } from "@/lib/cn";
import type { VerifiedMetric } from "@/types/aerospace";

interface TelemetryMetricProps {
  metric: VerifiedMetric;
  className?: string;
}

/**
 * Compact quantitative metric row paired with an interactive shadcn Data Honesty badge.
 */
export function TelemetryMetric({ metric, className }: TelemetryMetricProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-2 bg-surface px-5 py-4 border-b border-grid last:border-b-0",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-ink-secondary uppercase">
          {metric.code} · {metric.label}
        </span>
        <VerificationPill level={metric.verification} />
      </div>
      <div className="font-mono text-2xl sm:text-[26px] font-semibold tracking-tight text-ink-primary tabular-nums">
        {metric.value}
      </div>
      <p className="text-[13px] leading-snug text-ink-secondary">
        {metric.detail}
      </p>
    </div>
  );
}
