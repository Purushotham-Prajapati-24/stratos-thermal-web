import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { VNR_VJIET_ORIGIN } from "@/data/institution";

export function CampusOriginPanel() {
  return (
    <Card className="h-full justify-between p-0 gap-0">
      <CardHeader className="p-6 pb-4 sm:p-8 sm:pb-5">
        <Badge variant="cold" className="font-mono text-[11px]">
          Institutional R&amp;D Origin Base
        </Badge>
        <CardTitle className="mt-3 font-display text-2xl font-bold tracking-tight text-ink-primary">
          {VNR_VJIET_ORIGIN.instituteName}
        </CardTitle>
        <p className="mt-1 font-mono text-xs text-ink-secondary">
          {VNR_VJIET_ORIGIN.address}
        </p>
      </CardHeader>

      <CardContent className="px-6 sm:px-8 space-y-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-md border border-grid bg-canvas p-3.5">
            <span className="font-mono text-[10.5px] font-medium text-ink-muted">
              Campus Pedigree
            </span>
            <p className="mt-1 font-mono text-xs text-ink-primary">
              {VNR_VJIET_ORIGIN.established}
            </p>
          </div>
          <div className="rounded-md border border-grid bg-canvas p-3.5">
            <span className="font-mono text-[10.5px] font-medium text-ink-muted">
              National Ranking
            </span>
            <p className="mt-1 font-mono text-xs font-semibold text-nominal">
              {VNR_VJIET_ORIGIN.accreditation}
            </p>
          </div>
        </div>

        <div>
          <span className="font-mono text-xs font-semibold text-primary-ink">
            Campus Innovation &amp; Fabrication Infrastructure
          </span>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
            {VNR_VJIET_ORIGIN.labsAndCenters.map((center) => (
              <li
                key={center}
                className="border-l-2 border-strong pl-3 text-ink-primary"
              >
                {center}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter className="flex-col items-start px-6 py-5 sm:px-8">
        <Separator className="mb-4" />
        <p className="font-mono text-[11px] leading-relaxed text-ink-muted">
          Founder &amp; Sole Inventor: Pranay Rao Shirsat &middot; Form 2
          Provisional Specification Drafted 9 September 2026 (Hyderabad).
        </p>
      </CardFooter>
    </Card>
  );
}
