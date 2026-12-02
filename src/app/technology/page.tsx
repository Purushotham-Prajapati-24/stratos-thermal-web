import { AltitudeEnvelopeScrub } from "../../components/interactive/AltitudeEnvelopeScrub";
import { CutawayExplorer } from "../../components/interactive/CutawayExplorer";
import { SystemPillarSelector } from "../../components/interactive/SystemPillarSelector";
import { AeoAnswerBrief } from "../../components/sections/AeoAnswerBrief";
import { DualSpecMatrix } from "../../components/sections/DualSpecMatrix";
import { TechnicalFaqSection } from "../../components/sections/TechnicalFaqSection";
import { RelatedSpecsNav } from "../../components/seo/RelatedSpecsNav";
import { RouteBreadcrumbs } from "../../components/seo/RouteBreadcrumbs";
import { ActionButton } from "../../components/ui/ActionButton";
import { ROUTE_AEO_SPECS } from "../../data/aeo";
import { TECHNOLOGY_FAQS } from "../../data/faq";
import { buildRouteMetadata } from "../../lib/seo";

export const metadata = buildRouteMetadata("/technology");

export default function TechnologyPage() {
  const spec = ROUTE_AEO_SPECS["/technology"];

  return (
    <>
      <section className="relative overflow-hidden border-b border-grid bg-canvas py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="telemetry-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_25%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <RouteBreadcrumbs pageName={spec.pageName} />
          <p className="text-xs font-semibold text-primary-ink">
            Hardware Architecture &middot; STRATOS-1.5U &amp; TPMS-GYROID
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            4-Layer Stratified Containment &amp; TPMS Gyroid 1.5U Specs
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

      <AeoAnswerBrief spec={spec} surface="surface" />

      <section className="border-b border-grid bg-canvas py-16">
        <div className="mx-auto max-w-[1400px] space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Four Modular Passive Thermal Subsystems
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
              Select a system pillar and inspect thermal conduction across Layers
              A through D.
            </p>
          </div>
          <SystemPillarSelector />
          <div id="cutaway">
            <CutawayExplorer />
          </div>
        </div>
      </section>

      <DualSpecMatrix />
      <AltitudeEnvelopeScrub />
      <RelatedSpecsNav links={spec.relatedRoutes} surface="surface" />
      <TechnicalFaqSection
        routePath="/technology"
        faqs={TECHNOLOGY_FAQS}
        surface="canvas"
      />
    </>
  );
}
