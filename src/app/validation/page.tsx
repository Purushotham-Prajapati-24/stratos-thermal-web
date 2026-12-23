import { DualZoneFlightChart } from "../../components/interactive/DualZoneFlightChart";
import { MatlabHeatSpreadChart } from "../../components/interactive/MatlabHeatSpreadChart";
import { AeoAnswerBrief } from "../../components/sections/AeoAnswerBrief";
import { CompetitiveMatrix } from "../../components/sections/CompetitiveMatrix";
import { IpGrantRoadmap } from "../../components/sections/IpGrantRoadmap";
import { TechnicalFaqSection } from "../../components/sections/TechnicalFaqSection";
import { RelatedSpecsNav } from "../../components/seo/RelatedSpecsNav";
import { RouteBreadcrumbs } from "../../components/seo/RouteBreadcrumbs";
import { ActionButton } from "../../components/ui/ActionButton";
import { EngineeringAssetSlot } from "../../components/ui/EngineeringAssetSlot";
import { ROUTE_AEO_SPECS } from "../../data/aeo";
import { VALIDATION_FAQS } from "../../data/faq";
import { buildRouteMetadata } from "../../lib/seo";

export const metadata = buildRouteMetadata("/validation");

export default function ValidationPage() {
  const spec = ROUTE_AEO_SPECS["/validation"];

  return (
    <>
      <section className="relative overflow-hidden border-b border-grid bg-canvas py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="telemetry-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_25%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <RouteBreadcrumbs pageName={spec.pageName} />
          <p className="text-xs font-semibold text-nominal">
            Verification &amp; IP Evidence
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            MATLAB Lattice Validation, Matrix &amp; 2026-2028 IP Roadmap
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

      <AeoAnswerBrief spec={spec} surface="surface" />

      <section className="border-b border-grid bg-canvas py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <MatlabHeatSpreadChart />
            <DualZoneFlightChart />
          </div>
        </div>
      </section>

      <section
        aria-label="MATLAB 4-panel lattice heat-spread reference plate"
        className="border-b border-grid bg-surface py-16"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              4-Panel MATLAB Lattice Heat-Spread Reference Plate
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Full transient conduction breakdown across the 20 mm periodic
              Al-PCM cell tracking melt fraction, peak/mid-plane temperatures,
              instantaneous melt rate, and core thermal gradient.
            </p>
          </div>
          <div className="mt-6 max-w-5xl">
            <EngineeringAssetSlot assetId="fig5_matlab" />
          </div>
        </div>
      </section>

      <CompetitiveMatrix />
      <IpGrantRoadmap />
      <RelatedSpecsNav links={spec.relatedRoutes} surface="canvas" />
      <TechnicalFaqSection
        routePath="/validation"
        faqs={VALIDATION_FAQS}
        surface="surface"
      />
    </>
  );
}
