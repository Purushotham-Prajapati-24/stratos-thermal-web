import Link from "next/link";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { Card } from "@/components/ui/card";
import { VerificationPill } from "@/components/ui/VerificationPill";
import type { RouteSeoAeoSpec } from "@/data/aeo";
import {
  AUTHOR_NAME,
  AUTHOR_ROLE,
  MODIFIED_DISPLAY,
  MODIFIED_ISO,
  PUBLISHED_ISO,
} from "@/lib/seo";
import { cn } from "@/lib/cn";

interface AeoAnswerBriefProps {
  spec: RouteSeoAeoSpec;
  surface?: "canvas" | "surface";
}

/**
 * Pure SSR Answer Engine Optimization (AEO) & GEO direct-answer block:
 * renders an extractable <= 60-word summary (`data-aeo-summary`), scannable
 * verified takeaways, semantic <dfn> definition, <a rel="author"> byline, and <time>.
 */
export function AeoAnswerBrief({
  spec,
  surface = "surface",
}: AeoAnswerBriefProps) {
  return (
    <section
      aria-label="Engineering direct answer and reference summary"
      className={cn(
        "border-b border-grid py-10 sm:py-12",
        surface === "surface" ? "bg-surface" : "bg-canvas",
      )}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <Card
          className={cn(
            "p-6 sm:p-8",
            surface === "surface" ? "bg-canvas" : "bg-surface",
          )}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <VerificationPill level={spec.tldrVerification} />
                <span className="font-mono text-[11px] font-medium text-cold">
                  Direct Engineering Answer
                </span>
              </div>

              <h2 className="mt-3 max-w-3xl font-display text-xl font-bold leading-tight tracking-tight text-ink-primary sm:text-2xl">
                {spec.tldrQuestion}
              </h2>

              <p
                data-aeo-summary="true"
                className="mt-3 max-w-[65ch] text-sm leading-relaxed text-ink-primary sm:text-base"
              >
                {spec.tldrAnswer}
              </p>

              <p className="mt-4 max-w-[65ch] border-l-2 border-strong pl-3.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                <dfn className="not-italic font-semibold text-ink-primary">
                  {spec.definitionTerm}
                </dfn>{" "}
                {spec.definitionSummary}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-grid pt-4 text-xs text-ink-muted">
                <Link
                  rel="author"
                  href="/contact"
                  className="font-medium text-ink-secondary transition-colors hover:text-primary-ink"
                >
                  {AUTHOR_NAME}, {AUTHOR_ROLE}
                </Link>
                <span aria-hidden="true">&middot;</span>
                <time dateTime={PUBLISHED_ISO}>Published Sep 9, 2026</time>
                <span aria-hidden="true">&middot;</span>
                <time dateTime={MODIFIED_ISO}>Updated {MODIFIED_DISPLAY}</time>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className={cn(
                  "h-full rounded-md border border-grid p-5",
                  surface === "surface" ? "bg-surface" : "bg-canvas",
                )}
              >
                <p className="font-mono text-xs font-semibold text-primary-ink">
                  Verified Takeaways &amp; Scope
                </p>
                <ul className="mt-3.5 space-y-3">
                  {spec.tldrTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                    >
                      <CheckCircle
                        size={16}
                        weight="duotone"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-nominal"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
