import { ECOSYSTEM_TRUST_COLUMNS } from "@/data/metrics";

/**
 * Clean architectural partner & institutional pathway rail below the hero fold.
 */
export function EcosystemTrustStrip() {
  return (
    <section
      aria-label="Institutional R&D base and strategic pathways"
      className="border-b border-grid bg-surface"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-grid lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <div className="py-7 lg:pr-8">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-cold uppercase">
              {ECOSYSTEM_TRUST_COLUMNS.campusBase.heading}
            </h2>
            <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
              {ECOSYSTEM_TRUST_COLUMNS.campusBase.items.map((item) => (
                <div key={item.name} className="border-l-2 border-strong pl-3.5">
                  <dt className="font-display text-sm font-semibold text-ink-primary">
                    {item.name}
                  </dt>
                  <dd className="mt-0.5 text-xs text-ink-secondary">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="py-7 lg:pl-8">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-primary-ink uppercase">
              {ECOSYSTEM_TRUST_COLUMNS.strategicPathways.heading}
            </h2>
            <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
              {ECOSYSTEM_TRUST_COLUMNS.strategicPathways.items.map((item) => (
                <div
                  key={item.name}
                  className="border-l-2 border-primary/70 pl-3.5"
                >
                  <dt className="font-display text-sm font-semibold text-ink-primary">
                    {item.name}
                  </dt>
                  <dd className="mt-0.5 text-xs text-ink-secondary">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
