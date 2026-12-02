import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";

interface TacticalPanelProps {
  children: ReactNode;
  className?: string;
  elevated?: boolean;
}

/**
 * Hardware specification panel wrapping shadcn/ui Card with Light & Dark elevation.
 */
export function TacticalPanel({
  children,
  className,
  elevated = false,
}: TacticalPanelProps) {
  return (
    <Card
      className={cn(
        "gap-0 py-0 rounded-lg",
        elevated ? "bg-elevated" : "bg-surface",
        className,
      )}
    >
      {children}
    </Card>
  );
}
