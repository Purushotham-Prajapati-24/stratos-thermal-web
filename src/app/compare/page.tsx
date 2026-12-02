import { CheckCircle, MinusCircle } from "@phosphor-icons/react/dist/ssr";
import { AeoAnswerBrief } from "../../components/sections/AeoAnswerBrief";
import { CompetitiveMatrix } from "../../components/sections/CompetitiveMatrix";
import { TechnicalFaqSection } from "../../components/sections/TechnicalFaqSection";
import { RelatedSpecsNav } from "../../components/seo/RelatedSpecsNav";
import { RouteBreadcrumbs } from "../../components/seo/RouteBreadcrumbs";
import { ActionButton } from "../../components/ui/ActionButton";
import { Card } from "../../components/ui/card";
import { VerificationPill } from "../../components/ui/VerificationPill";
import { ROUTE_AEO_SPECS } from "../../data/aeo";
import { HEAD_TO_HEAD_COMPARISONS } from "../../data/compare-glossary";
import { COMPARE_FAQS } from "../../data/faq";
import { buildRouteMetadata } from "../../lib/seo";

export const metadata = buildRouteMetadata("/compare");

export default function ComparePage() {
  const spec = ROUTE_AEO_SPECS["/compare"];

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
            Engineering Trade-Offs &middot; Passive vs. Active &amp; LEO
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            TPMS-PCM vs. Active Heaters, Honeycomb &amp; LEO Launches
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Direct technical comparisons across power budget, conductivity,
            enthalpy storage, and recoverable stratospheric testing.
          </p>
          <div className="mt-6">
            <ActionButton href="/contact#dossier-console" variant="primary">
              Request Technical Dossier
            </ActionButton>
          </div>
        </div>
      </section>

      <AeoAnswerBrief spec={spec} surface="surface" />

      <section className="border-b border-grid bg-surface py-14 sm:py-16">
        <div className="mx-auto max-w-[1400px] space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Head-to-Head Architecture Decisions
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
              Objective selection criteria showing where passive containment wins
              and where baseline alternatives still fit.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {HEAD_TO_HEAD_COMPARISONS.map((item) => (
              <Card key={item.id} className="bg-canvas p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-cold">
                    {item.queryTarget}
                  </span>
                  <VerificationPill level={item.verification} />
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-ink-primary sm:text-2xl">
                  {item.heading}
                </h3>
                <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-ink-secondary">
                  {item.winnerSummary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-md border border-grid bg-surface p-4">
                    <p className="font-mono text-xs font-semibold text-nominal">
                      Choose Stratos Architecture When
                    </p>
                    <ul className="mt-3 space-y-2">
                      {item.chooseStratosWhen.map((reason) => (
                        <li
                          key={reason}
                          className="flex items-start gap-2 text-xs leading-relaxed text-ink-primary sm:text-sm"
                        >
                          <CheckCircle
                            size={15}
                            weight="duotone"
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-nominal"
                          />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-md border border-grid bg-surface p-4">
                    <p className="font-mono text-xs font-semibold text-ink-secondary">
                      Choose Baseline Approach When
                    </p>
                    <ul className="mt-3 space-y-2">
                      {item.chooseBaselineWhen.map((reason) => (
                        <li
                          key={reason}
                          className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                        >
                          <MinusCircle
                            size={15}
                            weight="duotone"
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-ink-muted"
                          />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CompetitiveMatrix />
      <RelatedSpecsNav links={spec.relatedRoutes} surface="surface" />
      <TechnicalFaqSection
        routePath="/compare"
        faqs={COMPARE_FAQS}
        surface="canvas"
      />
    </>
  );
}
