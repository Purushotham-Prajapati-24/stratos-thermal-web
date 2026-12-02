import { DossierInquiryForm } from "@/components/interactive/DossierInquiryForm";
import { CampusOriginPanel } from "@/components/sections/CampusOriginPanel";
import { Badge } from "@/components/ui/badge";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata = buildRouteMetadata({
  title: "VNR VJIET Origin & Technical Dossier Console",
  description:
    "Connect with Stratos Thermal Technologies at VNR VJIET Hyderabad across Defense/HAPS, CubeSat, Balloon Flight Rideshare, or Grant/Investor evaluation tracks.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-grid bg-canvas py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="telemetry-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_30%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Badge variant="amber" className="font-mono text-[11px]">
            VNR VJIET Hyderabad &middot; Conversion Console
          </Badge>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            Technical Dossier Request &amp; Institutional Base
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Select an evaluation track below to submit target temperature
            windows, rideshare constraints, or grant diligence requests directly
            to our Hyderabad engineering team.
          </p>
        </div>
      </section>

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
    </>
  );
}
