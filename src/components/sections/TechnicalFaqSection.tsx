import Link from "next/link";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import { ROUTE_AEO_SPECS, type RoutePath } from "@/data/aeo";
import type { FaqEntry } from "@/data/faq";
import { cn } from "@/lib/cn";
import {
  AUTHOR_NAME,
  AUTHOR_ROLE,
  buildPageJsonLd,
  MODIFIED_DISPLAY,
  MODIFIED_ISO,
  PUBLISHED_ISO,
} from "@/lib/seo";

interface TechnicalFaqSectionProps {
  routePath: RoutePath;
  faqs: readonly FaqEntry[];
  surface?: "canvas" | "surface";
}

/**
 * Pure SSR Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO)
 * section rendering visible Q&A disclosures with semantic <h3> headings, <dfn>
 * glossary anchor, <a rel="author"> attribution, <time> freshness, and synchronized JSON-LD.
 */
export function TechnicalFaqSection({
  routePath,
  faqs,
  surface = "surface",
}: TechnicalFaqSectionProps) {
  const spec = ROUTE_AEO_SPECS[routePath];
  const schema = buildPageJsonLd({
    path: spec.path,
    pageName: spec.pageName,
    headline: spec.headline,
    description: spec.description,
    pageKind: spec.pageKind,
    keywords: spec.keywords,
    faqs,
    definedTerms: spec.definedTerms,
    listItems: spec.listItems,
    includeProductSchema: spec.includeHardwareModel,
    includeValidationDataset: spec.includeValidationDataset,
  });

  return (
    <section
      aria-label="Technical questions and reference specification"
      className={cn(
        "border-t border-grid py-12 sm:py-16",
        surface === "surface" ? "bg-surface" : "bg-canvas",
      )}
    >
      <script type="application/ld+json">
        {JSON.stringify(schema).replace(/</g, "\\u003c")}
      </script>

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink-primary sm:text-3xl">
              {spec.faqHeading}
            </h2>
            <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-ink-secondary">
              <dfn className="not-italic font-semibold text-ink-primary">
                {spec.definitionTerm}
              </dfn>{" "}
              {spec.definitionSummary}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
              <Link
                rel="author"
                href="/contact"
                className="font-medium text-ink-secondary transition-colors hover:text-primary-ink"
              >
                Authored by {AUTHOR_NAME}, {AUTHOR_ROLE}
              </Link>
              <span aria-hidden="true">&middot;</span>
              <time dateTime={PUBLISHED_ISO}>Published Sep 9, 2026</time>
              <span aria-hidden="true">&middot;</span>
              <time dateTime={MODIFIED_ISO}>Updated {MODIFIED_DISPLAY}</time>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-lg border border-grid bg-canvas px-5 py-4 transition-colors open:border-strong"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink-primary marker:hidden">
                  <h3 className="font-display text-sm font-semibold leading-snug text-ink-primary sm:text-base">
                    {faq.question}
                  </h3>
                  <CaretDown
                    size={16}
                    weight="bold"
                    aria-hidden="true"
                    className="shrink-0 text-ink-muted transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 max-w-[65ch] border-t border-grid pt-3 text-sm leading-relaxed text-ink-secondary">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
