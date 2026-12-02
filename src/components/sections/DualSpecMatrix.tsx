import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { VerificationPill } from "@/components/ui/VerificationPill";
import { DUAL_SPEC_COMPARISON } from "@/data/systems";

/**
 * Harmonized comparison across Provisional Honeycomb Spec and next-generation
 * Additive TPMS Sheet Gyroid CAD embodiments using official shadcn/ui Table.
 */
export function DualSpecMatrix() {
  return (
    <section className="border-b border-grid bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            Unified 4-Layer Enclosure &amp; Dual Hardware Matrix
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Transparent reconciliation between our Form 2 Provisional baseline
            honeycomb embodiment and next-generation DMLS TPMS Gyroid 1.5U CAD
            assemblies.
          </p>
        </div>

        <Card className="mt-8 overflow-hidden py-0">
          <Table className="min-w-[780px]">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="p-4">Subsystem / Parameter</TableHead>
                <TableHead className="p-4">Provisional Honeycomb Spec</TableHead>
                <TableHead className="p-4">Additive TPMS Gyroid CAD Spec</TableHead>
                <TableHead className="p-4">Engineering Role &amp; Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="text-sm">
              {DUAL_SPEC_COMPARISON.map((row) => (
                <TableRow key={row.subsystem} className="align-top">
                  <TableCell className="p-4 whitespace-normal">
                    <div className="font-display font-semibold text-ink-primary">
                      {row.subsystem}
                    </div>
                    <div className="mt-2">
                      <VerificationPill level={row.verification} />
                    </div>
                  </TableCell>
                  <TableCell className="p-4 whitespace-normal leading-relaxed text-ink-secondary">
                    {row.provisionalHoneycomb}
                  </TableCell>
                  <TableCell className="p-4 whitespace-normal font-mono text-xs font-medium leading-relaxed text-cold">
                    {row.additiveTpmsCad}
                  </TableCell>
                  <TableCell className="p-4 whitespace-normal leading-relaxed text-ink-secondary">
                    {row.engineeringRole}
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
