import { ActionButton } from "@/components/ui/ActionButton";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function NotFound() {
  return (
    <section className="flex min-h-[70dvh] items-center justify-center bg-canvas px-4 py-20">
      <Card className="max-w-lg p-8 text-center">
        <div className="flex justify-center">
          <Badge variant="destructive" className="font-mono text-xs">
            Route Not Found &middot; 404
          </Badge>
        </div>
        <h1 className="font-display text-3xl font-bold text-ink-primary">
          Requested Coordinate Not Found
        </h1>
        <p className="text-sm leading-relaxed text-ink-secondary">
          The requested subsystem or documentation endpoint does not exist in
          this deployment. Return to the Stratos Thermal mission overview.
        </p>
        <div className="mt-2 flex justify-center">
          <ActionButton href="/" variant="primary">
            Return to Mission Overview
          </ActionButton>
        </div>
      </Card>
    </section>
  );
}
