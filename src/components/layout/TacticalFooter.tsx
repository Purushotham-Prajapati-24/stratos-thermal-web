import Link from "next/link";
import { ActionButton } from "@/components/ui/ActionButton";
import { Separator } from "@/components/ui/separator";

const FOOTER_ROUTES = [
  { href: "/", label: "Overview" },
  { href: "/technology", label: "Platforms & 4-Layer Core" },
  { href: "/defense", label: "Defense & HAPS" },
  { href: "/balloon-scope", label: "Balloon & Rockoon Scope" },
  { href: "/validation", label: "Validation & IP Roadmap" },
  { href: "/contact", label: "VNR VJIET Origin" },
] as const;

export function TacticalFooter() {
  return (
    <footer className="border-t border-grid bg-canvas">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-lg font-bold tracking-tight text-ink-primary">
              Stratos Thermal Technologies
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
              Zero-power passive thermal shielding enclosures combining stratified
              aerogel/IR barriers, Aluminum 3003 / AlSi10Mg TPMS lattices, and
              latent Phase Change Material cores for extreme defense and
              near-space payloads.
            </p>
            <div className="mt-5">
              <ActionButton href="/contact#dossier-console" variant="primary">
                Request Technical Dossier
              </ActionButton>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] font-semibold tracking-[0.06em] text-ink-secondary uppercase">
              Platform Architecture
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {FOOTER_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="text-sm text-ink-secondary transition-colors hover:text-primary-ink"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] font-semibold tracking-[0.06em] text-ink-secondary uppercase">
              Institutional Base &amp; Disclosure
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Incubated at VNR Vignana Jyothi Institute of Engineering and
              Technology (VNR VJIET), Pragathi Nagar, Bachupally, Hyderabad,
              Telangana.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              Data Honesty Notice: Metrics tagged Design Target or Conceptual
              represent non-flight-tested projections. Final commercial BOM and
              pricing depend on DMLS vendor quotes and payload sizing.
            </p>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col justify-between gap-3 text-xs text-ink-muted md:flex-row md:items-center">
          <p>
            &copy; 2026 Stratos Thermal Technologies &middot; Incubated at VNR
            VJIET, Hyderabad, Telangana
          </p>
          <p className="font-mono text-[11px]">
            Founder &amp; Inventor: Pranay Rao Shirsat &middot; Patent Pending
            Roadmap (2028 Grant Target)
          </p>
        </div>
      </div>
    </footer>
  );
}
