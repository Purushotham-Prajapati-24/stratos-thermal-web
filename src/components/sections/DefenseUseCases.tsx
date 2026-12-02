import { SpotlightCard } from "@/components/react-bits/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { VerificationPill } from "@/components/ui/VerificationPill";
import { DEFENSE_USE_CASES } from "@/data/defense";

/**
 * 4-vertical defense and high-altitude operational showcase built with
 * React Bits SpotlightCard containers and Data Honesty VerificationPill tooltips.
 */
export function DefenseUseCases() {
  return (
    <section className="border-b border-grid bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            Defense &amp; High-Altitude Surveillance Applications
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Eliminating active resistive heater reserve penalties and electrical
            single-point failures across high-altitude defense platforms.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {DEFENSE_USE_CASES.map((item) => (
            <SpotlightCard
              key={item.id}
              className="flex flex-col justify-between gap-5 p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="amber" className="font-mono text-[11px]">
                    {item.code}
                  </Badge>
                  <VerificationPill level={item.verification} />
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-ink-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {item.operationalContext}
                </p>
                <p className="mt-3.5 border-l-2 border-nominal pl-3.5 text-sm leading-relaxed text-ink-primary">
                  {item.passiveAdvantage}
                </p>
              </div>

              <div>
                <Separator className="mb-3.5" />
                <div className="font-mono text-xs font-medium text-cold">
                  {item.keyConstraint}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
