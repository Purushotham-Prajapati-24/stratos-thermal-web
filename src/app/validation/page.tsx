import { DualZoneFlightChart } from "@/components/interactive/DualZoneFlightChart";
import { MatlabHeatSpreadChart } from "@/components/interactive/MatlabHeatSpreadChart";
import { CompetitiveMatrix } from "@/components/sections/CompetitiveMatrix";
import { IpGrantRoadmap } from "@/components/sections/IpGrantRoadmap";
import { ActionButton } from "@/components/ui/ActionButton";
import { Badge } from "@/components/ui/badge";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata = buildRouteMetadata({
  title: "Simulation Validation, Competitive Matrix & IP Roadmap",
  description:
    "Live telemetry of MATLAB transient lattice heat-spreading (99.7% melted at 58.0 s), illustrative dual-zone stratospheric profile, competitive comparison, and 2026-2028 IP timeline.",
  path: "/validation",
});

export default function ValidationPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-grid bg-canvas py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="telemetry-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_30%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Badge variant="nominal" className="font-mono text-[11px]">
            Verification &amp; Data Honesty Telemetry
          </Badge>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            Simulation Evidence, Competitive Matrix &amp; IP Trajectory
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Every numerical figure separates verified transient lattice heat
            conduction runs from target stratospheric profiles and next-phase
            DMLS/TVAC milestones.
          </p>
          <div className="mt-6">
            <ActionButton href="/contact#dossier-console" variant="primary">
              Request Technical Dossier
            </ActionButton>
          </div>
        </div>
      </section>

      <section className="border-b border-grid bg-canvas py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <MatlabHeatSpreadChart />
            <DualZoneFlightChart />
          </div>
        </div>
      </section>

      <CompetitiveMatrix />
      <IpGrantRoadmap />
    </>
  );
}
