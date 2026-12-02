import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IDEX_DEFENSE_PROGRAMS } from "@/data/defense";

export function IdexAlignmentStrip() {
  return (
    <section className="border-b border-grid bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
          Indian Defense Procurement &amp; iDEX Alignment Pathways
        </h2>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          Structured for Ministry of Defence innovation vehicles hosted through
          Hyderabad&apos;s T-Hub partner incubator and armed forces cold-weather trials.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IDEX_DEFENSE_PROGRAMS.map((item) => (
            <Card key={item.program} className="bg-canvas py-5">
              <CardHeader className="px-5">
                <Badge variant="amber" className="font-mono text-[11px]">
                  {item.ceiling}
                </Badge>
                <CardTitle className="mt-2 font-display text-base font-bold text-ink-primary">
                  {item.program}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-5">
                <p className="text-xs leading-relaxed text-ink-secondary">
                  {item.partnerContext}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
