import Link from "next/link";
import { ActionButton } from "@/components/ui/ActionButton";
import { Separator } from "@/components/ui/separator";

const FOOTER_ROUTES = [
  { href: "/", label: "Overview" },
  { href: "/technology", label: "Architecture & 4-Layer Core" },
  { href: "/cutaway", label: "3D CAD Cutaway" },
  { href: "/defense", label: "Defense & HAPS" },
  { href: "/balloon-scope", label: "Balloon & Rockoon" },
  { href: "/validation", label: "Validation & IP" },
  { href: "/compare", label: "Architecture Comparisons" },
  { href: "/glossary", label: "Engineering Glossary" },
  { href: "/contact", label: "Contact" },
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
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-ink-secondary">
              Passive Aluminum 3003 / AlSi10Mg TPMS + PCM thermal containment for
              stratospheric, UAV, and orbital electronics.
            </p>
            <div className="mt-5">
              <ActionButton href="/contact#dossier-console" variant="primary">
                Request Technical Dossier
              </ActionButton>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold text-ink-primary">Pages</p>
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
            <p className="text-xs font-semibold text-ink-primary">
              Lead Engineer &amp; Origin
            </p>
            <div className="mt-3">
              <p className="font-display text-sm font-bold text-ink-primary">
                Pranay Rao
              </p>
              <p className="text-xs font-medium text-primary-ink">
                Mechanical Engineer &middot; Founder &amp; Inventor
              </p>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              Incubated at VNR VJIET, Pragathi Nagar, Hyderabad, Telangana.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Metrics tagged Design Target or Conceptual are non-flight-tested
              projections. Final pricing depends on DMLS quotes.
            </p>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col justify-between gap-2 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>&copy; 2026 Stratos Thermal Technologies &middot; VNR VJIET, Hyderabad</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Pranay Rao &middot; Mechanical Engineer &middot; Provisional Patent Sept 2026</span>
            <span aria-hidden="true">&middot;</span>
            <a
              href="/llms.txt"
              className="text-ink-secondary underline-offset-4 hover:text-primary-ink hover:underline"
            >
              llms.txt
            </a>
            <span aria-hidden="true">&middot;</span>
            <a
              href="/feed.xml"
              className="text-ink-secondary underline-offset-4 hover:text-primary-ink hover:underline"
            >
              feed.xml
            </a>
            <span aria-hidden="true">&middot;</span>
            <a
              href="/sitemap.xml"
              className="text-ink-secondary underline-offset-4 hover:text-primary-ink hover:underline"
            >
              sitemap.xml
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
