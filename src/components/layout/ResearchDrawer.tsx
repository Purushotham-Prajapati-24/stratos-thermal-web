"use client";

import { ActionButton } from "@/components/ui/ActionButton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { VerificationPill } from "@/components/ui/VerificationPill";

interface ResearchDrawerProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Accessible slide-over brief built on official shadcn/ui Sheet (Radix Dialog)
 * with focus trapping, Escape dismissal, and scrollable engineering notes.
 */
export function ResearchDrawer({ open, onClose }: ResearchDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent side="right" className="gap-0 p-0">
        <SheetHeader className="pr-14">
          <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-primary-ink uppercase">
            Technical Milestones Brief
          </span>
          <SheetTitle>Form 2 IP, MATLAB &amp; Balloon Verification</SheetTitle>
          <SheetDescription>
            Priority filing milestones, transient heat-spread conduction run,
            and upcoming stratospheric chamber/flight test scope.
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 px-6 py-5">
          <div className="flex flex-col gap-5">
            <section className="rounded-md border border-grid bg-canvas p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-semibold text-ink-primary">
                  1. Form 2 Provisional Specification
                </h3>
                <VerificationPill level="PROVISIONAL_SPEC" />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                Drafted in Hyderabad on 9 September 2026 by Pranay Rao Shirsat
                (&ldquo;Zero-Power Passive Thermal Regulation Apparatus and
                Enclosure for High-Altitude Stratospheric Payloads&rdquo;).
                Establishes 12-month statutory priority across the directional
                Al/TPMS conduction skeleton, alkane/ester PCM core, and
                stratified IR/aerogel shell prior to Complete Specification,
                Form 9, and Form 18A filings.
              </p>
            </section>

            <Separator />

            <section className="rounded-md border border-grid bg-canvas p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-semibold text-ink-primary">
                  2. MATLAB Transient Conduction Run
                </h3>
                <VerificationPill level="MATLAB_HEAT_SPREAD_MODEL" />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                4-panel 20 mm periodic aluminum-PCM cell simulation demonstrates
                99.7% PCM melted at t = 58.0 s (T_peak = 109.3C), proving rapid
                conductive bridging across raw PCM insulation (k ≈ 0.2 W/m·K).
                Sub-zero -60C solidification runs and physical TVAC cycling
                remain upcoming milestones.
              </p>
            </section>

            <Separator />

            <section className="rounded-md border border-grid bg-canvas p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-semibold text-ink-primary">
                  3. Hyderabad Balloon Qualification Plan
                </h3>
                <VerificationPill level="DESIGN_TARGET" />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                STRATOS-DUAL pairs the insulated 1.5U unit with an external boom
                holding an identical raw PCM control block across 25-35 km
                ascents in the TIFR National Balloon Corridor, capturing
                real-time empirical ΔT via Arduino loggers, SPOT Trace GPS, and
                onboard HD video with 100% parachute recovery.
              </p>
            </section>
          </div>
        </ScrollArea>

        <SheetFooter>
          <ActionButton
            href="/contact#dossier-console"
            variant="primary"
            onClick={onClose}
            className="w-full"
          >
            Request Technical Dossier
          </ActionButton>
          <ActionButton
            href="/validation"
            variant="secondary"
            onClick={onClose}
            className="w-full"
          >
            Inspect Telemetry Charts
          </ActionButton>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
