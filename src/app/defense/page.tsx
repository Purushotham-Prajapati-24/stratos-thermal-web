import { HeaterTradeoffSandbox } from "@/components/interactive/HeaterTradeoffSandbox";
import { DefenseUseCases } from "@/components/sections/DefenseUseCases";
import { IdexAlignmentStrip } from "@/components/sections/IdexAlignmentStrip";
import { ActionButton } from "@/components/ui/ActionButton";
import { Badge } from "@/components/ui/badge";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata = buildRouteMetadata({
  title: "Defense UAV, HAPS & CubeSat Thermal Vertical",
  description:
    "0 W passive thermal shielding for Ladakh/Siachen tactical UAVs, 17-23 km solar HAPS endurance, LEO defense CubeSats, and MoD iDEX procurement pathways.",
  path: "/defense",
});

export default function DefensePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-grid bg-canvas py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="telemetry-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_30%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Badge variant="amber" className="font-mono text-[11px]">
            Defense &amp; High-Altitude Surveillance
          </Badge>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            Zero-Power Protection for Himalayan UAVs, HAPS &amp; Defense Payloads
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Replacing battery-draining electric patch heaters with passive
            latent enthalpy containment across sub-zero frontier missions and
            orbital eclipses.
          </p>
          <div className="mt-6">
            <ActionButton href="/contact#dossier-console" variant="primary">
              Request Technical Dossier
            </ActionButton>
          </div>
        </div>
      </section>

      <DefenseUseCases />

      <section className="border-b border-grid bg-canvas py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <HeaterTradeoffSandbox />
        </div>
      </section>

      <IdexAlignmentStrip />
    </>
  );
}
