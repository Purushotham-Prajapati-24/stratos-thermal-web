"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { useTheme } from "@/components/layout/ThemeProvider";
import { Button } from "@/components/ui/button";
import { useIsHydrated } from "@/lib/use-is-hydrated";

/**
 * Accessible Light/Dark theme switcher backed by shadcn/ui Button and
 * synced synchronously with html[data-theme].
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const hydrated = useIsHydrated();
  const effectiveTheme = hydrated ? theme : "dark";
  const isLight = effectiveTheme === "light";

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={toggleTheme}
      data-testid="theme-toggle"
      aria-label={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
      aria-pressed={isLight}
      className="h-9 px-3 font-mono text-xs"
    >
      {isLight ? (
        <>
          <Moon size={15} weight="duotone" className="text-cold" aria-hidden="true" />
          <span className="hidden sm:inline">Dark</span>
        </>
      ) : (
        <>
          <Sun size={15} weight="duotone" className="text-primary-ink" aria-hidden="true" />
          <span className="hidden sm:inline">Light</span>
        </>
      )}
    </Button>
  );
}
