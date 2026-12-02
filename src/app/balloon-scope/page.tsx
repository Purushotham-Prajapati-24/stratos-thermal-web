import { StratosphericScrubTimeline } from "../../components/interactive/StratosphericScrubTimeline";
import { AeoAnswerBrief } from "../../components/sections/AeoAnswerBrief";
import { BalloonComparisonSection } from "../../components/sections/BalloonComparisonSection";
import { TechnicalFaqSection } from "../../components/sections/TechnicalFaqSection";
import { RelatedSpecsNav } from "../../components/seo/RelatedSpecsNav";
import { RouteBreadcrumbs } from "../../components/seo/RouteBreadcrumbs";
import { ActionButton } from "../../components/ui/ActionButton";
import { ROUTE_AEO_SPECS } from "../../data/aeo";
import { BALLOON_FAQS } from "../../data/faq";
import { buildRouteMetadata } from "../../lib/seo";

export const metadata = buildRouteMetadata("/balloon-scope");

export default function BalloonScopePage() {
  const spec = ROUTE_AEO_SPECS["/balloon-scope"];

  return (
    <>
      <section className="relative overflow-hidden border-b border-grid bg-canvas py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="telemetry-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_25%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <RouteBreadcrumbs pageName={spec.pageName} />
          <p className="text-xs font-semibold text-cold">
            Near-Space Infrastructure &middot; Hyderabad Corridor
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            TIFR Balloon Qualification, Payload Hosting &amp; Rockoons
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Leveraging India&apos;s TIFR National Balloon Facility corridor in
            Hyderabad to qualify 0 W thermal enclosures at 25-35 km before
            scaling into payload hosting and balloon-to-orbit rockoon support.
          </p>
          <div className="mt-6">
            <ActionButton href="/contact#dossier-console" variant="primary">
              Request Technical Dossier
            </ActionButton>
          </div>
        </div>
      </section>

      <AeoAnswerBrief spec={spec} surface="surface" />
      <BalloonComparisonSection />

      <section className="border-b border-grid bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              4-Stage Near-Space Expansion Roadmap
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Progressive commercialization path from STRATOS-DUAL qualification
              to Rockoon guidance and oxidizer manifold protection.
            </p>
          </div>
          <StratosphericScrubTimeline />
        </div>
      </section>

      <RelatedSpecsNav links={spec.relatedRoutes} surface="surface" />
      <TechnicalFaqSection
        routePath="/balloon-scope"
        faqs={BALLOON_FAQS}
        surface="canvas"
      />
    </>
  );
}
