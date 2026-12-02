import { StratosphericScrubTimeline } from "@/components/interactive/StratosphericScrubTimeline";
import { BalloonComparisonSection } from "@/components/sections/BalloonComparisonSection";
import { ActionButton } from "@/components/ui/ActionButton";
import { Badge } from "@/components/ui/badge";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata = buildRouteMetadata({
  title: "Stratospheric Balloon Scope & Rockoon Horizons",
  description:
    "Four-stage expansion from TIFR Hyderabad suborbital qualification (25-35 km) to ultra-light payload hosting and Rockoon upper-stage thermal protection.",
  path: "/balloon-scope",
});

export default function BalloonScopePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-grid bg-canvas py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="telemetry-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_30%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Badge variant="cold" className="font-mono text-[11px]">
            Near-Space Infrastructure &middot; Hyderabad Corridor
          </Badge>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            Stratospheric Qualification, Payload Hosting &amp; Rockoons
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
    </>
  );
}
