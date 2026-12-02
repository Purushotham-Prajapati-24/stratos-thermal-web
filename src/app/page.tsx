import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { AltitudeEnvelopeScrub } from "@/components/interactive/AltitudeEnvelopeScrub";
import { CutawayExplorer } from "@/components/interactive/CutawayExplorer";
import { HeaterTradeoffSandbox } from "@/components/interactive/HeaterTradeoffSandbox";
import { SystemPillarSelector } from "@/components/interactive/SystemPillarSelector";
import { MotionReveal } from "@/components/layout/MotionReveal";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";
import { CampusOriginPanel } from "@/components/sections/CampusOriginPanel";
import { EcosystemTrustStrip } from "@/components/sections/EcosystemTrustStrip";
import { HeroSection } from "@/components/sections/HeroSection";
import { IpGrantRoadmap } from "@/components/sections/IpGrantRoadmap";
import { buildRouteMetadata } from "@/lib/seo";

const DossierInquiryForm = dynamic(() =>
  import("@/components/interactive/DossierInquiryForm").then(
    (mod) => mod.DossierInquiryForm,
  ),
);

export const metadata = buildRouteMetadata({
  title: "Zero-Power Defense & Near-Space Thermal Shielding",
  description:
    "Autonomous zero-power thermal shielding enclosures combining Aluminum 3003 / AlSi10Mg TPMS lattices and latent PCM cores for tactical UAVs, HAPS, CubeSats, and Rockoons.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EcosystemTrustStrip />
      <AltitudeEnvelopeScrub />

      <section className="border-b border-grid bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                  System Architecture &amp; 4-Layer Cutaway
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                  Four engineered hardware pillars defending lithium packs, OBC
                  stacks, and optical barrels from within.
                </p>
              </div>
              <Link
                href="/technology"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-primary-ink hover:text-primary"
              >
                <span>Open Full Technology Matrix</span>
                <ArrowRight size={14} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-8 space-y-8">
            <SystemPillarSelector />
            <div id="cutaway">
              <CutawayExplorer />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-grid bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-3xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                Defense Trade-Offs &amp; Hyderabad Near-Space Corridor
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                Model electrical energy conserved over active patch heaters, then
                review our multi-stage trajectory from TIFR Hyderabad balloon
                qualification to Rockoon orbital launches.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-8">
            <HeaterTradeoffSandbox />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <SpotlightCard className="flex flex-col justify-between bg-canvas p-6 sm:p-8 lg:col-span-7">
              <div>
                <h3 className="font-display text-2xl font-bold text-ink-primary">
                  Himalayan UAVs, Solar HAPS &amp; iDEX Defense Alignment
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  Built around Ladakh/Siachen operational constraints (35%
                  warning, 40% RTB limits) and CSIR-NAL class 20-23 km solar HAPS
                  loiters, structured for iDEX SPARK, iDEX Prime, ADITI, and
                  Seva First defense procurement pathways.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/defense"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-primary-ink hover:text-primary"
                >
                  <span>Explore Defense &amp; HAPS Vertical</span>
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
              </div>
            </SpotlightCard>

            <SpotlightCard className="flex flex-col justify-between bg-canvas p-6 sm:p-8 lg:col-span-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-ink-primary">
                  TIFR Corridor, Payload Hosting &amp; Rockoons
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  Suborbital validation at 25-35 km (&lt; $35k industry benchmark
                  vs $3M-$15M LEO launches) scaling to guidance avionics and N2O
                  oxidizer protection for balloon-to-orbit rockets.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-5">
                <Link
                  href="/balloon-scope"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-cold hover:text-ink-primary"
                >
                  <span>View Balloon &amp; Rockoon Roadmap</span>
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
                <Link
                  href="/validation"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-nominal hover:text-ink-primary"
                >
                  <span>Inspect MATLAB Charts</span>
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      <IpGrantRoadmap />

      <section id="contact" className="bg-canvas py-16 sm:py-24">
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
    </>
  );
}
