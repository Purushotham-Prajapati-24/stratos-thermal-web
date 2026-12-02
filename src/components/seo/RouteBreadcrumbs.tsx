import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";

interface RouteBreadcrumbsProps {
  pageName: string;
}

/**
 * Visible SSR breadcrumb navigation synchronized 1:1 with BreadcrumbList JSON-LD.
 */
export function RouteBreadcrumbs({ pageName }: RouteBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ink-secondary">
        <li>
          <Link
            href="/"
            className="font-medium text-ink-secondary transition-colors hover:text-primary-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Overview
          </Link>
        </li>
        <li aria-hidden="true" className="text-ink-muted">
          <CaretRight size={12} weight="bold" />
        </li>
        <li aria-current="page" className="font-semibold text-ink-primary">
          {pageName}
        </li>
      </ol>
    </nav>
  );
}
