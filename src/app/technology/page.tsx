import { AltitudeEnvelopeScrub } from "@/components/interactive/AltitudeEnvelopeScrub";
import { CutawayExplorer } from "@/components/interactive/CutawayExplorer";
import { SystemPillarSelector } from "@/components/interactive/SystemPillarSelector";
import { DualSpecMatrix } from "@/components/sections/DualSpecMatrix";
import { ActionButton } from "@/components/ui/ActionButton";
import { Badge } from "@/components/ui/badge";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata = buildRouteMetadata({
  title: "Technology & 4-Layer CAD Architecture",
  description:
    "Explore STRATOS-1.5U, TPMS-GYROID conductive lattices, STRATOS-DUAL validation rigs, and our unified 4-layer passive thermal enclosure architecture.",
  path: "/technology",
});

export default function TechnologyPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-grid bg-canvas py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="telemetry-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_30%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Badge variant="amber" className="font-mono text-[11px]">
            Hardware Architecture &middot; STRATOS-1.5U &amp; TPMS-GYROID
          </Badge>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            4-Layer Stratified Containment &amp; Dual Core Specs
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Synthesizing metallized IR shielding, aerogel/EPE impact shells, Al
            3003 / AlSi10Mg TPMS lattices, and 220 kJ/kg latent PCM inside a
            drop-in 100 x 100 x 150 mm envelope.
          </p>
          <div className="mt-6">
            <ActionButton href="/contact#dossier-console" variant="primary">
              Request Technical Dossier
            </ActionButton>
          </div>
        </div>
      </section>

      <section className="border-b border-grid bg-canvas py-16">
        <div className="mx-auto max-w-[1400px] space-y-10 px-4 sm:px-6 lg:px-8">
          <SystemPillarSelector />
          <div id="cutaway">
            <CutawayExplorer />
          </div>
        </div>
      </section>

      <DualSpecMatrix />
      <AltitudeEnvelopeScrub />
    </>
  );
}
