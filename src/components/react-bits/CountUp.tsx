"use client";

import { animate, useInView } from "motion/react";
import { useCallback, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

export interface CountUpProps {
  to: number;
  from?: number;
  delay?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  separator?: string;
  className?: string;
}

/**
 * Adapted from React Bits CountUp using motion/react animate() with strict
 * tabular numerals, live value retargeting, and zero setState-in-effect calls.
 */
export function CountUp({
  to,
  from = 0,
  delay = 0,
  duration = 0.9,
  decimals,
  prefix = "",
  suffix = "",
  separator = "",
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const currentRef = useRef<number>(from);
  const inView = useInView(ref, { once: true, margin: "0px" });

  const resolvedDecimals =
    decimals ??
    Math.max(
      Number.isInteger(from) ? 0 : (from.toString().split(".")[1]?.length ?? 0),
      Number.isInteger(to) ? 0 : (to.toString().split(".")[1]?.length ?? 0),
    );

  const formatNumber = useCallback(
    (value: number) => {
      const fixed = value.toFixed(resolvedDecimals);
      const [intPart = "0", fracPart] = fixed.split(".");
      const grouped = separator
        ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
        : intPart;
      const body = fracPart !== undefined ? `${grouped}.${fracPart}` : grouped;
      return `${prefix}${body}${suffix}`;
    },
    [resolvedDecimals, separator, prefix, suffix],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;

    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduce) {
      currentRef.current = to;
      el.textContent = formatNumber(to);
      return;
    }

    const startFrom = currentRef.current;
    const controls = animate(startFrom, to, {
      duration: Math.max(0.15, duration),
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        currentRef.current = latest;
        el.textContent = formatNumber(latest);
      },
      onComplete: () => {
        currentRef.current = to;
        el.textContent = formatNumber(to);
      },
    });

    return () => controls.stop();
  }, [inView, to, duration, delay, formatNumber]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {formatNumber(to)}
    </span>
  );
}
