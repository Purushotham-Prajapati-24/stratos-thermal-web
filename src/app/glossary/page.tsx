import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { AeoAnswerBrief } from "../../components/sections/AeoAnswerBrief";
import { TechnicalFaqSection } from "../../components/sections/TechnicalFaqSection";
import { RelatedSpecsNav } from "../../components/seo/RelatedSpecsNav";
import { RouteBreadcrumbs } from "../../components/seo/RouteBreadcrumbs";
import { ActionButton } from "../../components/ui/ActionButton";
import { Card } from "../../components/ui/card";
import { VerificationPill } from "../../components/ui/VerificationPill";
import { ROUTE_AEO_SPECS } from "../../data/aeo";
import { ENGINEERING_GLOSSARY_ENTRIES } from "../../data/compare-glossary";
import { GLOSSARY_FAQS } from "../../data/faq";
import { buildRouteMetadata } from "../../lib/seo";

export const metadata = buildRouteMetadata("/glossary");

export default function GlossaryPage() {
  const spec = ROUTE_AEO_SPECS["/glossary"];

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
            Technical Lexicon &middot; Entities &amp; Verification Boundaries
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            Aerospace TPMS, PCM &amp; Near-Space Thermal Glossary
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Concise engineering definitions connecting Stratos Thermal hardware
            subsystems, phase-change physics, and flight qualification terms.
          </p>
          <div className="mt-6">
            <ActionButton href="/contact#dossier-console" variant="primary">
              Request Technical Dossier
            </ActionButton>
          </div>
        </div>
      </section>

      <AeoAnswerBrief spec={spec} surface="surface" />

      <section className="border-b border-grid bg-canvas py-14 sm:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Defined Engineering Subsystems &amp; Physics
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
              Every term is tagged with its exact verification source under Data
              Honesty rules.
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ENGINEERING_GLOSSARY_ENTRIES.map((entry) => (
              <Card
                key={entry.id}
                id={entry.id}
                className="flex flex-col justify-between gap-4 bg-surface p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-cold">
                      {entry.category}
                    </span>
                    <VerificationPill level={entry.verification} />
                  </div>
                  <dt className="mt-3 font-display text-lg font-bold text-ink-primary">
                    <dfn className="not-italic">{entry.term}</dfn>
                  </dt>
                  <dd className="mt-2 space-y-2 text-sm leading-relaxed text-ink-secondary">
                    <p className="text-ink-primary">{entry.shortDefinition}</p>
                    <p>{entry.engineeringDetail}</p>
                  </dd>
                </div>

                <div className="border-t border-grid pt-3">
                  <Link
                    href={entry.relatedRoute}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-ink hover:text-primary"
                  >
                    <span>{entry.relatedLabel}</span>
                    <ArrowRight size={13} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            ))}
          </dl>
        </div>
      </section>

      <RelatedSpecsNav links={spec.relatedRoutes} surface="surface" />
      <TechnicalFaqSection
        routePath="/glossary"
        faqs={GLOSSARY_FAQS}
        surface="canvas"
      />
    </>
  );
}
