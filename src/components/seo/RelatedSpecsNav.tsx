import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { RelatedRouteLink } from "@/data/aeo";
import { cn } from "@/lib/cn";

interface RelatedSpecsNavProps {
  links: readonly RelatedRouteLink[];
  surface?: "canvas" | "surface";
}

/**
 * Compact topic-cluster internal link rail connecting related technical spokes
 * cleanly without visual bloat.
 */
export function RelatedSpecsNav({
  links,
  surface = "canvas",
}: RelatedSpecsNavProps) {
  if (links.length === 0) return null;

  return (
    <nav
      aria-label="Related technical specifications"
      className={cn(
        "border-t border-grid py-8",
        surface === "surface" ? "bg-surface" : "bg-canvas",
      )}
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <span className="font-mono text-xs font-semibold text-ink-secondary">
          Related Specifications
        </span>
        <ul className="flex flex-wrap items-center gap-2.5">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-md border border-grid bg-elevated px-3 py-1.5 text-xs font-medium text-ink-primary transition-colors hover:border-primary hover:text-primary-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{item.label}</span>
                <ArrowRight size={12} weight="bold" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
