"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { List } from "@phosphor-icons/react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ActionButton } from "@/components/ui/ActionButton";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/technology", label: "Technology" },
  { href: "/cutaway", label: "3D Cutaway" },
  { href: "/defense", label: "Defense" },
  { href: "/balloon-scope", label: "Balloon" },
  { href: "/validation", label: "Validation" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Clean single-line navigation bar featuring shadcn Sheet mobile navigation,
 * animated sliding route pill, and persisted Light/Dark ThemeToggle.
 */
export function TacticalHeader() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [openForPath, setOpenForPath] = useState<string | null>(null);

  const mobileOpen = openForPath === pathname;

  return (
    <header className="sticky top-0 z-40 border-b border-grid bg-[var(--header-backdrop)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="2"
              y="2"
              width="24"
              height="24"
              rx="5"
              stroke="var(--primary)"
              strokeWidth="1.75"
              fill="var(--surface)"
            />
            <rect
              x="7.5"
              y="7.5"
              width="13"
              height="13"
              rx="2.5"
              stroke="var(--telemetry-cold)"
              strokeWidth="1.5"
            />
            <rect
              x="11.5"
              y="11.5"
              width="5"
              height="5"
              rx="1"
              fill="var(--primary)"
            />
          </svg>
          <span className="font-display text-[15px] font-bold tracking-tight text-ink-primary">
            Stratos Thermal
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 rounded-md border border-grid bg-surface p-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-sm px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary xl:px-3",
                  isActive
                    ? "text-ink-primary"
                    : "text-ink-secondary hover:text-ink-primary",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 -z-10 rounded-sm border border-grid bg-elevated shadow-xs"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <ActionButton
            href="/contact#dossier-console"
            variant="primary"
            className="hidden h-9 px-3.5 py-2 text-xs sm:inline-flex"
          >
            Request Technical Dossier
          </ActionButton>

          <Sheet
            open={mobileOpen}
            onOpenChange={(open) => setOpenForPath(open ? pathname : null)}
          >
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="lg:hidden"
              >
                <List size={18} weight="bold" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs p-0">
              <SheetHeader className="pr-14">
                <SheetTitle>Stratos Thermal</SheetTitle>
              </SheetHeader>

              <nav aria-label="Mobile navigation" className="flex-1 px-6 py-4">
                <ul className="flex flex-col divide-y divide-grid">
                  {NAV_LINKS.map((item) => {
                    const isActive =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);

                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpenForPath(null)}
                          className={cn(
                            "flex items-center justify-between py-3.5 text-sm font-medium transition-colors",
                            isActive
                              ? "text-primary-ink"
                              : "text-ink-primary hover:text-primary-ink",
                          )}
                        >
                          <span>{item.label}</span>
                          {isActive && (
                            <span className="text-xs font-semibold text-primary-ink">
                              Active
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <Separator />

              <div className="p-6">
                <ActionButton
                  href="/contact#dossier-console"
                  variant="primary"
                  onClick={() => setOpenForPath(null)}
                  className="w-full"
                >
                  Request Technical Dossier
                </ActionButton>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
