import { ECOSYSTEM_TRUST_ITEMS } from "@/data/metrics";
import { cn } from "@/lib/cn";

/**
 * Compact 4-column institutional and regulatory alignment bar below the fold.
 */
export function EcosystemTrustStrip() {
  return (
    <section
      aria-label="Institutional backing and flight corridors"
      className="border-b border-grid bg-surface"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM_TRUST_ITEMS.map((item) => (
            <div
              key={item.name}
              className={cn(
                "border-l-2 pl-3.5",
                item.tone === "primary"
                  ? "border-primary/70"
                  : "border-strong",
              )}
            >
              <dt className="font-display text-sm font-semibold text-ink-primary">
                {item.name}
              </dt>
              <dd className="mt-1 text-xs leading-snug text-ink-secondary">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
