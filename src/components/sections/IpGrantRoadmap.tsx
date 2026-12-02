import { SpotlightCard } from "@/components/react-bits/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            2026-2028 IP &amp; Ecosystem Grant Alignment
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Statutory Indian Patent filing trajectory synchronized with benchtop
            DMLS/TVAC qualification and national deep-tech translation grants.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {IP_ROADMAP_MILESTONES.map((milestone) => (
            <SpotlightCard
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

              <div className="mt-5">
                <Separator className="mb-3" />
                <div className="font-mono text-[11px] font-medium text-cold">
                  {milestone.statusLabel}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GRANT_PATHWAY_LADDER.map((grant) => (
            <Card key={grant.step} className="bg-canvas py-5">
              <CardHeader className="px-5">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="amber" className="font-mono text-[10.5px]">
                    {grant.step}
                  </Badge>
                  <span className="font-mono text-xs font-semibold text-nominal">
                    {grant.ceiling}
                  </span>
                </div>
                <CardTitle className="mt-2 font-display text-base font-bold text-ink-primary">
                  {grant.program}
                </CardTitle>
                <p className="font-mono text-[11px] font-medium text-cold">
                  {grant.agency}
                </p>
              </CardHeader>
              <CardContent className="px-5">
                <p className="text-xs leading-relaxed text-ink-secondary">
                  {grant.focus}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-6 rounded-md border border-grid bg-canvas px-4 py-3 font-mono text-[11px] text-ink-secondary">
          {VNR_VJIET_ORIGIN.disclaimer}
        </p>
      </div>
    </section>
  );
}
