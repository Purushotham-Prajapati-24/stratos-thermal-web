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
    readonly badgeVariant: "secondary" | "outline" | "cold" | "nominal" | "amber" | "destructive";
    readonly tooltip: string;
  }
> = {
  PROVISIONAL_SPEC: {
    label: "Provisional Spec",
    badgeVariant: "outline",
    tooltip: "Form 2 Provisional Patent Specification (9 Sept 2026).",
  },
  CAD_ARCHITECTURE: {
    label: "CAD Architecture",
    badgeVariant: "outline",
    tooltip: "1.5U TPMS Sheet Gyroid CAD assembly geometry.",
  },
  MATLAB_HEAT_SPREAD_MODEL: {
    label: "MATLAB Model",
    badgeVariant: "nominal",
    tooltip: "MATLAB 20 mm 4-panel transient heat-spread run.",
  },
  DESIGN_TARGET: {
    label: "Design Target",
    badgeVariant: "amber",
    tooltip: "Target specification awaiting physical chamber qualification.",
  },
  CONCEPTUAL_UNVALIDATED: {
    label: "Conceptual",
    badgeVariant: "destructive",
    tooltip: "Conceptual mechanism pending simulation and bench prototype.",
  },
  PARAMETRIC_ENGINEERING_MODEL: {
    label: "Parametric Model",
    badgeVariant: "secondary",
    tooltip: "Deterministic first-order calculation, not flight telemetry.",
  },
  ILLUSTRATIVE_TARGET_PROFILE: {
    label: "Flight Target",
    badgeVariant: "cold",
    tooltip: "Illustrative sounding balloon thermal target curve.",
  },
};

interface VerificationPillProps {
  level: VerificationLevel;
  className?: string;
}

/**
 * Quiet provenance badge with Radix tooltip note for Data Honesty attribution.
 */
export function VerificationPill({ level, className }: VerificationPillProps) {
  const meta = VERIFICATION_META[level];
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Badge
          variant={meta.badgeVariant}
          className={cn(
            "text-[11px] font-medium tracking-normal px-2.5 py-0.5 cursor-help",
            className,
          )}
        >
          {meta.label}
        </Badge>
      </TooltipTrigger>
      <TooltipContent>{meta.tooltip}</TooltipContent>
    </Tooltip>
  );
}
