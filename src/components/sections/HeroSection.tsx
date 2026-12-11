import type { ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ActionButton } from "@/components/ui/ActionButton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TelemetryMetric } from "@/components/ui/TelemetryMetric";
import { HERO_METRICS } from "@/data/metrics";

interface HeroSectionProps {
  heading?: ReactNode;
}

/**
 * Clean 7/5 hero pairing direct typography, legible founder attribution,
 * and verified 1.5U baseline telemetry.
 */
export function HeroSection({ heading }: HeroSectionProps) {
  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-grid bg-canvas pt-12 pb-14 sm:pt-16 sm:pb-20"
    >
      <div
        aria-hidden="true"
        className="telemetry-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_25%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-primary-ink">
              Zero-Power Passive Thermal Metamaterials &middot; VNR VJIET Hyderabad
            </p>

            {heading ?? (
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink-primary leading-[1.03] sm:text-5xl lg:text-[54px]">
                Passive Thermal Shielding for Aerospace Electronics
              </h1>
            )}

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
              Stratos Thermal is developing passive thermal shielding for
              aerospace electronics. An aluminum lattice spreads heat through
              a phase change material that stores and releases it without an
              electric heater.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <ActionButton href="/contact#dossier-console" variant="primary">
                <span>Request Technical Dossier</span>
                <ArrowRight size={15} weight="bold" aria-hidden="true" />
              </ActionButton>
              <ActionButton href="/technology#cutaway" variant="secondary">
                Explore 4-Layer Architecture
              </ActionButton>
            </div>

            <div className="mt-8 inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-grid pt-4 text-sm">
              <span className="font-display font-bold text-ink-primary">
                Pranay Rao
              </span>
              <span className="text-ink-muted" aria-hidden="true">
                &middot;
              </span>
              <span className="font-medium text-primary-ink">
                Mechanical Engineer
              </span>
              <span className="text-ink-secondary">
                &middot; Founder &amp; Lead Inventor
              </span>
            </div>
          </div>

          <Card className="gap-0 overflow-hidden py-0 lg:col-span-5">
            <CardHeader className="flex flex-row items-center justify-between border-b border-grid bg-elevated px-5 py-3.5">
              <CardTitle className="text-xs font-semibold text-ink-primary">
                System Baseline Telemetry
              </CardTitle>
              <span className="font-mono text-[11px] font-medium text-cold">
                1.5U &middot; 100&times;100&times;150 mm
              </span>
            </CardHeader>
            <CardContent className="px-0">
              {HERO_METRICS.map((metric) => (
                <TelemetryMetric key={metric.id} metric={metric} />
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
