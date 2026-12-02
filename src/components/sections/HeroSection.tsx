import { ArrowRight, Crosshair } from "@phosphor-icons/react/dist/ssr";
import { BlurText } from "@/components/react-bits/BlurText";
import { CountUp } from "@/components/react-bits/CountUp";
import { Magnet } from "@/components/react-bits/Magnet";
import { ActionButton } from "@/components/ui/ActionButton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TelemetryMetric } from "@/components/ui/TelemetryMetric";
import { HERO_METRICS } from "@/data/metrics";

/**
 * Asymmetric 7/5 aerospace hero composed with React Bits BlurText, Magnet CTA,
 * CountUp simulation highlights, and a shadcn/ui Card telemetry ledger.
 */
export function HeroSection() {
  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-grid bg-canvas pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-18 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="telemetry-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_30%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Badge variant="amber" className="font-mono text-[11px]">
              Autonomous Zero-Power Thermal Metamaterials &middot; VNR VJIET
            </Badge>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink-primary leading-[1.02] sm:text-5xl lg:text-[54px]">
              <BlurText text="Zero-Power Thermal Shielding From Within" />
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
              Replacing active battery heaters with Aluminum 3003 TPMS lattices
              and latent Phase Change Material to protect avionics against -50C
              to -75C cold soak.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Magnet padding={48} magnetStrength={5} maxOffset={6}>
                <ActionButton href="/contact#dossier-console" variant="primary">
                  <span>Request Technical Dossier</span>
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </ActionButton>
              </Magnet>
              <ActionButton href="/technology#cutaway" variant="secondary">
                <Crosshair size={15} weight="duotone" aria-hidden="true" />
                <span>Inspect 4-Layer Core</span>
              </ActionButton>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-grid pt-6 max-w-lg">
              <div>
                <div className="font-mono text-2xl font-bold text-ink-primary">
                  <CountUp to={99.7} decimals={1} suffix="%" duration={0.85} />
                </div>
                <p className="mt-1 text-xs text-ink-secondary">
                  MATLAB PCM melt @ 58.0 s
                </p>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-primary-ink">
                  <CountUp to={109.3} decimals={1} suffix="C" duration={0.85} />
                </div>
                <p className="mt-1 text-xs text-ink-secondary">
                  Peak transient cell core
                </p>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-nominal">
                  0 W
                </div>
                <p className="mt-1 text-xs text-ink-secondary">
                  Active heater battery draw
                </p>
              </div>
            </div>
          </div>

          <Card className="gap-0 overflow-hidden py-0 lg:col-span-5">
            <CardHeader className="flex flex-row items-center justify-between border-b border-grid bg-elevated px-5 py-3.5">
              <CardTitle className="font-mono text-[11px] font-semibold tracking-[0.06em] uppercase">
                Verified Envelope Telemetry
              </CardTitle>
              <span className="font-mono text-[11px] font-semibold text-cold">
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
