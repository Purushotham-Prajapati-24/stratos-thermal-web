"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle, PaperPlaneTilt, WarningCircle } from "@phosphor-icons/react";
import { ActionButton } from "@/components/ui/ActionButton";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { generateTacticalReferenceId } from "@/lib/reference-id";
import {
  INQUIRY_TRACKS,
  inquirySchema,
  type InquiryReceiptResponse,
} from "@/schemas/inquiry.schema";
import { cn } from "@/lib/cn";
import type { InquiryTrackId } from "@/types/aerospace";

interface FormErrors {
  name?: string;
  organization?: string;
  email?: string;
  targetTempEnvelope?: string;
  form?: string;
}

/**
 * Multi-track Technical Dossier & Pilot Inquiry Console built over official
 * shadcn/ui Card, Input, Textarea, Label, and Badge primitives.
 */
export function DossierInquiryForm() {
  const [track, setTrack] = useState<InquiryTrackId>("defense-haps");
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [targetTempEnvelope, setTargetTempEnvelope] = useState("");
  const [companyWebsiteTrap, setCompanyWebsiteTrap] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<InquiryReceiptResponse | null>(null);

  const selectedTrack =
    INQUIRY_TRACKS.find((item) => item.id === track) ?? INQUIRY_TRACKS[0]!;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});

    const parsed = inquirySchema.safeParse({
      track,
      name,
      organization,
      email,
      targetTempEnvelope,
      companyWebsiteTrap,
    });

    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setErrors({
        name: flattened.name?.[0],
        organization: flattened.organization?.[0],
        email: flattened.email?.[0],
        targetTempEnvelope: flattened.targetTempEnvelope?.[0],
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
      if (isStaticExport) {
        const referenceId = generateTacticalReferenceId(track);
        setReceipt({
          ok: true,
          referenceId,
          submittedAtIso: new Date().toISOString(),
          trackLabel: selectedTrack.label,
          deliveryMode: "preview-receipt",
        });
        return;
      }

      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as
        | InquiryReceiptResponse
        | { ok: false; error?: string; fieldErrors?: Record<string, string[]> };

      if (!response.ok || !payload.ok) {
        const errorMsg =
          "error" in payload && payload.error
            ? payload.error
            : "Submission could not be processed.";
        setErrors({ form: errorMsg });
        return;
      }

      setReceipt(payload);
    } catch {
      setErrors({
        form: "Network error reaching inquiry endpoint. Verify connection and retry.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <Card
        data-testid="dossier-receipt"
        className="border-nominal p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-nominal">
            <CheckCircle size={22} weight="duotone" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold">
              Inquiry Recorded
            </span>
          </div>
          <Badge variant="nominal" className="font-mono text-xs px-3 py-1">
            {receipt.referenceId}
          </Badge>
        </div>

        <Separator />

        <div>
          <h3 className="font-display text-2xl font-bold text-ink-primary">
            Technical Dossier Request Confirmed
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Your specification brief under track{" "}
            <span className="font-mono text-ink-primary">
              {receipt.trackLabel}
            </span>{" "}
            has been assigned reference{" "}
            <span className="font-mono font-semibold text-primary-ink">
              {receipt.referenceId}
            </span>
            .
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-3 rounded-md border border-grid bg-canvas p-4 font-mono text-xs sm:grid-cols-2">
          <div>
            <dt className="text-ink-muted">Applicant</dt>
            <dd className="mt-1 text-ink-primary">
              {name} ({organization})
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted">Dispatch Mode</dt>
            <dd className="mt-1 font-medium text-cold">
              {receipt.deliveryMode === "dispatched"
                ? "Dispatched to Stratos Engineering"
                : "Validated Preview Receipt"}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-3">
          <ActionButton
            variant="secondary"
            onClick={() => {
              setReceipt(null);
              setName("");
              setOrganization("");
              setEmail("");
              setTargetTempEnvelope("");
            }}
          >
            Submit Another Track Inquiry
          </ActionButton>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-0 overflow-hidden gap-0">
      <form id="dossier-console" onSubmit={handleSubmit} noValidate>
        <CardHeader className="border-b border-grid bg-elevated px-6 py-5 sm:px-8">
          <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-primary-ink uppercase">
            Technical Engagement Desk
          </span>
          <CardTitle className="mt-1 font-display text-2xl font-bold text-ink-primary">
            Request Technical Dossier &amp; CAD Pack
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6 p-6 sm:p-8">
          <div>
            <span className="block font-mono text-xs font-medium text-ink-primary">
              1. Select Evaluation Track
            </span>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {INQUIRY_TRACKS.map((item) => {
                const active = item.id === track;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTrack(item.id)}
                    className={cn(
                      "flex items-center justify-between rounded-md border p-3 text-left transition-all cursor-pointer",
                      active
                        ? "border-primary bg-elevated shadow-xs"
                        : "border-grid bg-canvas hover:border-strong",
                    )}
                  >
                    <span className="font-mono text-xs font-medium text-ink-primary">
                      {item.label}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[10.5px] font-semibold",
                        active ? "text-primary-ink" : "text-ink-muted",
                      )}
                    >
                      {item.shortCode}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden" aria-hidden="true">
            <label htmlFor="company-website-trap">Company Website</label>
            <input
              id="company-website-trap"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={companyWebsiteTrap}
              onChange={(e) => setCompanyWebsiteTrap(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="inquiry-name">Full Name</Label>
              <Input
                id="inquiry-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. Rajesh Kulkarni"
              />
              {errors.name && (
                <p className="font-mono text-[11px] font-medium text-critical">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="inquiry-org">
                Organization / Defense Lab / Agency
              </Label>
              <Input
                id="inquiry-org"
                name="organization"
                type="text"
                required
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="CSIR-NAL / iDEX / NewSpace Lab"
              />
              {errors.organization && (
                <p className="font-mono text-[11px] font-medium text-critical">
                  {errors.organization}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="inquiry-email">Work / Institutional Email</Label>
            <Input
              id="inquiry-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="evaluator@organization.org"
            />
            {errors.email && (
              <p className="font-mono text-[11px] font-medium text-critical">
                {errors.email}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="inquiry-envelope">
              Payload Target Temperature &amp; Envelope Notes
            </Label>
            <Textarea
              id="inquiry-envelope"
              name="targetTempEnvelope"
              rows={4}
              required
              value={targetTempEnvelope}
              onChange={(e) => setTargetTempEnvelope(e.target.value)}
              placeholder={selectedTrack.placeholderNote}
            />
            {errors.targetTempEnvelope && (
              <p className="font-mono text-[11px] font-medium text-critical">
                {errors.targetTempEnvelope}
              </p>
            )}
          </div>

          {errors.form && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-md border border-critical bg-critical/10 px-3.5 py-2.5 font-mono text-xs font-medium text-critical"
            >
              <WarningCircle size={16} weight="duotone" aria-hidden="true" />
              <span>{errors.form}</span>
            </div>
          )}

          <Separator />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <ActionButton
              type="submit"
              variant="primary"
              disabled={isSubmitting}
              className={cn(isSubmitting && "opacity-75")}
            >
              <PaperPlaneTilt size={15} weight="duotone" aria-hidden="true" />
              <span>
                {isSubmitting ? "Logging Request..." : "Request Technical Dossier"}
              </span>
            </ActionButton>
            <span className="font-mono text-[11px] text-ink-secondary">
              Stateless submission &middot; Instant reference receipt
            </span>
          </div>
        </CardContent>
      </form>
    </Card>
  );
}
