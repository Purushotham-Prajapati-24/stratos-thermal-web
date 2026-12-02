import { DossierInquiryForm } from "../../components/interactive/DossierInquiryForm";
import { AeoAnswerBrief } from "../../components/sections/AeoAnswerBrief";
import { CampusOriginPanel } from "../../components/sections/CampusOriginPanel";
import { TechnicalFaqSection } from "../../components/sections/TechnicalFaqSection";
import { RelatedSpecsNav } from "../../components/seo/RelatedSpecsNav";
import { RouteBreadcrumbs } from "../../components/seo/RouteBreadcrumbs";
import { ROUTE_AEO_SPECS } from "../../data/aeo";
import { CONTACT_FAQS } from "../../data/faq";
import { buildRouteMetadata } from "../../lib/seo";

export const metadata = buildRouteMetadata("/contact");

export default function ContactPage() {
  const spec = ROUTE_AEO_SPECS["/contact"];

  return (
    <>
      <section className="relative overflow-hidden border-b border-grid bg-canvas py-14 sm:py-16">
        <div
          aria-hidden="true"
          className="telemetry-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_25%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <RouteBreadcrumbs pageName={spec.pageName} />
          <p className="text-xs font-semibold text-primary-ink">
            VNR VJIET Hyderabad &middot; Inquiry Desk
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            Request Stratos Thermal Technical Dossier
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Select an evaluation track below to submit target temperature
            windows, rideshare constraints, or grant diligence requests directly
            to Pranay Rao and our Hyderabad engineering team.
          </p>
        </div>
      </section>

      <AeoAnswerBrief spec={spec} surface="surface" />

      <section className="bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <CampusOriginPanel />
            </div>
            <div className="lg:col-span-7">
              <DossierInquiryForm />
            </div>
          </div>
        </div>
      </section>

      <RelatedSpecsNav links={spec.relatedRoutes} surface="surface" />
      <TechnicalFaqSection
        routePath="/contact"
        faqs={CONTACT_FAQS}
        surface="canvas"
      />
    </>
  );
}
