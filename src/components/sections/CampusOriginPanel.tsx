import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { VNR_VJIET_ORIGIN } from "@/data/institution";

export function CampusOriginPanel() {
  return (
    <Card className="h-full justify-between p-0 gap-0">
      <CardHeader className="p-6 pb-4 sm:p-8 sm:pb-5">
        <div className="mb-5 rounded-md border border-grid bg-canvas p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-display text-lg font-bold text-ink-primary">
                Pranay Rao
              </p>
              <p className="text-sm font-medium text-primary-ink">
                Mechanical Engineer
              </p>
            </div>
            <Badge variant="outline" className="text-xs">
              Founder &amp; Inventor
            </Badge>
          </div>
        </div>

        <span className="text-xs font-semibold text-cold">
          Institutional R&amp;D Origin Base
        </span>
        <CardTitle className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink-primary">
          {VNR_VJIET_ORIGIN.instituteName}
        </CardTitle>
        <p className="mt-1 text-xs text-ink-secondary">
          {VNR_VJIET_ORIGIN.address}
        </p>
      </CardHeader>

      <CardContent className="space-y-6 px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-md border border-grid bg-canvas p-3.5">
            <span className="text-[11px] font-medium text-ink-muted">
              Established
            </span>
            <p className="mt-1 font-mono text-xs text-ink-primary">
              {VNR_VJIET_ORIGIN.established}
            </p>
          </div>
          <div className="rounded-md border border-grid bg-canvas p-3.5">
            <span className="text-[11px] font-medium text-ink-muted">
              Accreditation
            </span>
            <p className="mt-1 font-mono text-xs font-semibold text-nominal">
              {VNR_VJIET_ORIGIN.accreditation}
            </p>
          </div>
        </div>

        <div>
          <span className="text-xs font-semibold text-primary-ink">
            Campus Fabrication &amp; Incubation Facilities
          </span>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-primary">
            {VNR_VJIET_ORIGIN.labsAndCenters.map((center) => (
              <li key={center} className="border-l-2 border-strong pl-3">
                {center}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter className="flex-col items-start px-6 py-5 sm:px-8">
        <Separator className="mb-4" />
        <p className="text-xs leading-relaxed text-ink-muted">
          Form 2 Provisional Patent drafted 9 September 2026 in Hyderabad.
        </p>
      </CardFooter>
    </Card>
  );
}
