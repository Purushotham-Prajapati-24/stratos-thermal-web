import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { COMPETITIVE_LANDSCAPE_MATRIX } from "@/data/validation";
import { cn } from "@/lib/cn";

export function CompetitiveMatrix() {
  return (
    <section className="border-b border-grid bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            Competitive Thermal Architecture Matrix
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Direct engineering trade-offs comparing zero-power Al 3003 / TPMS +
            PCM containment against legacy active heaters, rigid billets, and
            passive-only blankets.
          </p>
        </div>

        <Card className="mt-8 overflow-hidden py-0">
          <Table className="min-w-[780px]">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="p-4">Architecture</TableHead>
                <TableHead className="p-4">Active Power</TableHead>
                <TableHead className="p-4">Bulk Conductivity</TableHead>
                <TableHead className="p-4">Enthalpy Buffering</TableHead>
                <TableHead className="p-4">Vacuum Resilience</TableHead>
                <TableHead className="p-4">Single-Point Risk</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="text-xs sm:text-sm">
              {COMPETITIVE_LANDSCAPE_MATRIX.map((row) => (
                <TableRow
                  key={row.architecture}
                  className={cn(
                    row.isStratos
                      ? "bg-[var(--row-highlight)] text-ink-primary hover:bg-[var(--row-highlight)]"
                      : "bg-surface text-ink-secondary",
                  )}
                >
                  <TableCell className="p-4 whitespace-normal font-display font-bold text-ink-primary">
                    {row.architecture}
                  </TableCell>
                  <TableCell className="p-4 whitespace-normal font-mono">
                    {row.activePower}
                  </TableCell>
                  <TableCell className="p-4 whitespace-normal font-mono">
                    {row.bulkConductivity}
                  </TableCell>
                  <TableCell className="p-4 whitespace-normal">
                    {row.enthalpyBuffer}
                  </TableCell>
                  <TableCell className="p-4 whitespace-normal">
                    {row.vacuumResilience}
                  </TableCell>
                  <TableCell
                    className={cn(
                      "p-4 whitespace-normal font-mono font-medium",
                      row.isStratos ? "text-nominal" : "text-critical",
                    )}
                  >
                    {row.singlePointRisk}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </section>
  );
}
