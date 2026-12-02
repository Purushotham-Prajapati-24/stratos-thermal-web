import { HeaterTradeoffSandbox } from "../../components/interactive/HeaterTradeoffSandbox";
import { AeoAnswerBrief } from "../../components/sections/AeoAnswerBrief";
import { DefenseUseCases } from "../../components/sections/DefenseUseCases";
import { IdexAlignmentStrip } from "../../components/sections/IdexAlignmentStrip";
import { TechnicalFaqSection } from "../../components/sections/TechnicalFaqSection";
import { RelatedSpecsNav } from "../../components/seo/RelatedSpecsNav";
import { RouteBreadcrumbs } from "../../components/seo/RouteBreadcrumbs";
import { ActionButton } from "../../components/ui/ActionButton";
import { ROUTE_AEO_SPECS } from "../../data/aeo";
import { DEFENSE_FAQS } from "../../data/faq";
import { buildRouteMetadata } from "../../lib/seo";

export const metadata = buildRouteMetadata("/defense");

export default function DefensePage() {
  const spec = ROUTE_AEO_SPECS["/defense"];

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
            Defense &amp; High-Altitude Surveillance
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            Zero-Power Protection for Himalayan UAVs, HAPS &amp; CubeSats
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

      <AeoAnswerBrief spec={spec} surface="surface" />
      <DefenseUseCases />

      <section className="border-b border-grid bg-canvas py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <HeaterTradeoffSandbox />
        </div>
      </section>

      <IdexAlignmentStrip />
      <RelatedSpecsNav links={spec.relatedRoutes} surface="canvas" />
      <TechnicalFaqSection
        routePath="/defense"
        faqs={DEFENSE_FAQS}
        surface="surface"
      />
    </>
  );
}
