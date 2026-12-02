import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PLATFORM_COMPARISON_ROWS, TIFR_CORRIDOR_FACTS } from "@/data/balloon";
import { cn } from "@/lib/cn";

export function BalloonComparisonSection() {
  return (
    <section className="border-b border-grid bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary">
              TIFR Hyderabad Near-Space Test Corridor
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Anchored near India&apos;s TIFR National Balloon Facility in Hyderabad,
              Stratos Thermal leverages equatorial stratospheric recovery zones
              proven by Dhruva Space, Halo Space (800 kg capsule), Serendipity
              Space, and Red Balloon Aerospace.
            </p>

            <Card className="mt-6 overflow-hidden py-0">
              <dl className="divide-y divide-grid">
                {TIFR_CORRIDOR_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between gap-4 px-4 py-3 text-xs"
                  >
                    <dt className="font-mono text-ink-secondary">
                      {fact.label}
                    </dt>
                    <dd className="font-mono font-semibold text-ink-primary text-right">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-ink-primary">
              Why Stratospheric Balloons Beat Satellites for Rapid Qualification
            </h3>
            <p className="mt-2 font-mono text-[11px] text-ink-secondary">
              Benchmarks attributed to StartupWire near-space industry reporting
              and project target flight profiles.
            </p>

            <Card className="mt-5 overflow-hidden py-0">
              <Table className="min-w-[600px]">
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="p-3.5">Platform Class</TableHead>
                    <TableHead className="p-3.5">Altitude</TableHead>
                    <TableHead className="p-3.5">Duration</TableHead>
                    <TableHead className="p-3.5">Payload</TableHead>
                    <TableHead className="p-3.5">Cost Benchmark</TableHead>
                    <TableHead className="p-3.5">Recovery</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="text-xs">
                  {PLATFORM_COMPARISON_ROWS.map((row) => (
                    <TableRow
                      key={row.platform}
                      className={cn(
                        row.highlight
                          ? "bg-[var(--row-highlight)] text-ink-primary hover:bg-[var(--row-highlight)]"
                          : "bg-surface text-ink-secondary",
                      )}
                    >
                      <TableCell className="p-3.5 whitespace-normal font-display font-bold text-ink-primary">
                        {row.platform}
                      </TableCell>
                      <TableCell className="p-3.5 whitespace-normal font-mono">
                        {row.altitude}
                      </TableCell>
                      <TableCell className="p-3.5 whitespace-normal font-mono">
                        {row.duration}
                      </TableCell>
                      <TableCell className="p-3.5 whitespace-normal font-mono">
                        {row.payloadClass}
                      </TableCell>
                      <TableCell className="p-3.5 whitespace-normal font-mono font-medium text-cold">
                        {row.costBenchmark}
                      </TableCell>
                      <TableCell className="p-3.5 whitespace-normal">
                        {row.recovery}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
