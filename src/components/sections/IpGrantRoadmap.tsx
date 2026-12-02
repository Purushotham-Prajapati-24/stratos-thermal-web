import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { VerificationPill } from "@/components/ui/VerificationPill";
import {
  GRANT_PATHWAY_LADDER,
  IP_ROADMAP_MILESTONES,
  VNR_VJIET_ORIGIN,
} from "@/data/institution";

export function IpGrantRoadmap() {
  return (
    <section className="border-b border-grid bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            2026-2028 Patent &amp; Grant Roadmap
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Statutory Indian Patent filings aligned with benchtop DMLS/TVAC
            validation and national deep-tech grant pathways.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {IP_ROADMAP_MILESTONES.map((milestone) => (
            <Card
              key={milestone.horizon}
              className="flex flex-col justify-between bg-canvas p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-primary-ink">
                    {milestone.horizon}
                  </span>
                  <VerificationPill level={milestone.verification} />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-ink-primary">
                  {milestone.title}
                </h3>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-ink-secondary">
                  {milestone.details.map((detail) => (
                    <li key={detail} className="border-l-2 border-strong pl-3">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Separator className="my-4" />
                <div className="font-mono text-[11px] font-medium text-cold">
                  {milestone.statusLabel}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="mt-8 overflow-hidden bg-canvas py-0">
          <div className="grid grid-cols-1 divide-y divide-grid sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {GRANT_PATHWAY_LADDER.map((grant) => (
              <div key={grant.step} className="p-5">
                <div className="flex items-center justify-between gap-2 text-xs font-medium">
                  <span className="text-primary-ink">{grant.step}</span>
                  <span className="font-mono text-nominal">{grant.ceiling}</span>
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-ink-primary">
                  {grant.program}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-cold">
                  {grant.agency}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
                  {grant.focus}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <p className="mt-5 text-xs text-ink-muted">
          {VNR_VJIET_ORIGIN.disclaimer}
        </p>
      </div>
    </section>
  );
}
