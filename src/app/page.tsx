import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { AltitudeEnvelopeScrub } from "../components/interactive/AltitudeEnvelopeScrub";
import { CutawayExplorer } from "../components/interactive/CutawayExplorer";
import { HeaterTradeoffSandbox } from "../components/interactive/HeaterTradeoffSandbox";
import { MotionReveal } from "../components/layout/MotionReveal";
import { AeoAnswerBrief } from "../components/sections/AeoAnswerBrief";
import { EcosystemTrustStrip } from "../components/sections/EcosystemTrustStrip";
import { HeroSection } from "../components/sections/HeroSection";
import { TechnicalFaqSection } from "../components/sections/TechnicalFaqSection";
import { RelatedSpecsNav } from "../components/seo/RelatedSpecsNav";
import { ActionButton } from "../components/ui/ActionButton";
import { ROUTE_AEO_SPECS } from "../data/aeo";
import { HOME_FAQS } from "../data/faq";
import { buildRouteMetadata } from "../lib/seo";

export const metadata = buildRouteMetadata("/");

export default function HomePage() {
  const spec = ROUTE_AEO_SPECS["/"];

  return (
    <>
      <HeroSection />
      <EcosystemTrustStrip />
      <AeoAnswerBrief spec={spec} surface="canvas" />
      <AltitudeEnvelopeScrub />

      <section className="border-b border-grid bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                  4-Layer Passive Thermal Core
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
                  Stratified IR reflection, aerogel insulation, DMLS TPMS
                  conduction, and 220 kJ/kg latent PCM inside a 1.5U envelope.
                </p>
              </div>
              <Link
                href="/technology"
                className="inline-flex items-center gap-2 text-xs font-semibold text-primary-ink hover:text-primary"
              >
                <span>Inspect Full Architecture &amp; Dual Specs</span>
                <ArrowRight size={14} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          <div id="cutaway" className="mt-8">
            <CutawayExplorer />
          </div>
        </div>
      </section>

      <section className="border-b border-grid bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                  Mission Power Trade-Off &amp; Qualification Paths
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
                  Estimate active heater battery drain eliminated across CubeSat,
                  Himalayan UAV, and HAPS cold soak.
                </p>
              </div>
              <div className="flex flex-wrap gap-5">
                <Link
                  href="/defense"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-ink hover:text-primary"
                >
                  <span>Defense &amp; HAPS</span>
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
                <Link
                  href="/validation"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cold hover:text-ink-primary"
                >
                  <span>MATLAB &amp; IP Roadmap</span>
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </MotionReveal>

          <div className="mt-8">
            <HeaterTradeoffSandbox />
          </div>
        </div>
      </section>

      <section className="bg-canvas py-16 sm:py-20">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Evaluate STRATOS-1.5U for Your Payload Envelope
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Request CAD assemblies, Form 2 Patent summary, or TIFR Hyderabad
              balloon flight rideshare specifications.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ActionButton href="/contact#dossier-console" variant="primary">
              <span>Request Technical Dossier</span>
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </ActionButton>
            <ActionButton href="/balloon-scope" variant="secondary">
              Balloon &amp; Rockoon Scope
            </ActionButton>
          </div>
        </div>
      </section>

      <RelatedSpecsNav links={spec.relatedRoutes} surface="surface" />
      <TechnicalFaqSection routePath="/" faqs={HOME_FAQS} surface="canvas" />
    </>
  );
}
