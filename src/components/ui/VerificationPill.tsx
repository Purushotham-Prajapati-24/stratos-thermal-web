"use client";

import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/cn";
import type { VerificationLevel } from "@/types/aerospace";

const VERIFICATION_META: Record<
  VerificationLevel,
  {
    readonly label: string;
    readonly dotClass: string;
    readonly badgeVariant: "secondary" | "cold" | "nominal" | "amber" | "destructive";
    readonly tooltip: string;
  }
> = {
  PROVISIONAL_SPEC: {
    label: "Provisional Spec",
    dotClass: "bg-ink-secondary",
    badgeVariant: "secondary",
    tooltip: "Backed by Form 2 Provisional Patent Specification (9 Sept 2026).",
  },
  CAD_ARCHITECTURE: {
    label: "CAD Architecture",
    dotClass: "bg-cold",
    badgeVariant: "cold",
    tooltip: "Defined in parametric 1.5U TPMS Sheet Gyroid CAD assembly.",
  },
  MATLAB_HEAT_SPREAD_MODEL: {
    label: "MATLAB Model",
    dotClass: "bg-nominal",
    badgeVariant: "nominal",
    tooltip: "Verified in MATLAB 20 mm 4-panel transient heat-spread conduction run.",
  },
  DESIGN_TARGET: {
    label: "Design Target",
    dotClass: "bg-primary-ink",
    badgeVariant: "amber",
    tooltip: "Target system specification awaiting physical chamber qualification.",
  },
  CONCEPTUAL_UNVALIDATED: {
    label: "Conceptual",
    dotClass: "bg-critical",
    badgeVariant: "destructive",
    tooltip: "Concept-stage thermal architecture pending simulation and bench build.",
  },
  PARAMETRIC_ENGINEERING_MODEL: {
    label: "Parametric Model",
    dotClass: "bg-primary-ink",
    badgeVariant: "amber",
    tooltip: "Calculated from deterministic parametric engineering bounds, not flight telemetry.",
  },
  ILLUSTRATIVE_TARGET_PROFILE: {
    label: "Flight Target",
    dotClass: "bg-cold",
    badgeVariant: "cold",
    tooltip: "Illustrative target flight envelope based on near-space sounding corridors.",
  },
};

interface VerificationPillProps {
  level: VerificationLevel;
  className?: string;
}

/**
 * Clean shadcn/ui provenance badge with Radix tooltip explanation,
 * removing raw bracket-tag clutter while enforcing strict Data Honesty labeling.
 */
export function VerificationPill({ level, className }: VerificationPillProps) {
  const meta = VERIFICATION_META[level];
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Badge
          variant={meta.badgeVariant}
          className={cn(
            "font-mono text-[10.5px] font-medium tracking-[0.02em] px-2.5 py-0.5 cursor-help",
            className,
          )}
        >
          <span
            aria-hidden="true"
            className={cn("size-1.5 shrink-0 rounded-full", meta.dotClass)}
          />
          <span>{meta.label}</span>
        </Badge>
      </TooltipTrigger>
      <TooltipContent>{meta.tooltip}</TooltipContent>
    </Tooltip>
  );
}
