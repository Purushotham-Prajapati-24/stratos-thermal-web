"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

export type SpotlightShape = "circle" | "beam";

export type SpotlightCardProps = React.HTMLAttributes<HTMLDivElement> & {
  intensity?: number;
  spotlightSize?: number;
  shape?: SpotlightShape;
  borderGlow?: number;
  proximity?: number;
  smoothing?: number;
};

/**
 * Adapted from React Bits SpotlightCard to resolve natively through Light and Dark
 * CSS design tokens without hardcoded hexes or border clipping.
 */
export function SpotlightCard({
  children,
  className,
  intensity = 1,
  spotlightSize = 260,
  shape = "circle",
  borderGlow = 1,
  proximity = 72,
  smoothing = 0.25,
  ...rest
}: SpotlightCardProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLSpanElement>(null);
  const edgeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const light = lightRef.current;
    const edge = edgeRef.current;
    if (!root || !light || !edge) return undefined;

    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduce) return undefined;

    const state = { x: 0, y: 0, presence: 0 };
    const pointer = { x: 0, y: 0, active: false };
    let raf = 0;
    let last = 0;
    let alive = true;

    const gradient = (size: number, x: number, y: number, token: string) => {
      if (shape === "beam") {
        const reach = Math.max(size * 0.6, y + size * 0.55);
        return `radial-gradient(${(size * 0.55).toFixed(1)}px ${reach.toFixed(1)}px at ${x.toFixed(1)}px 0px, ${token} 0%, transparent 72%)`;
      }
      return `radial-gradient(circle ${size.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px, ${token} 0%, transparent 72%)`;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      const rect = root.getBoundingClientRect();
      let tx = state.x;
      let ty = state.y;
      let target = 0;

      if (pointer.active) {
        tx = pointer.x - rect.left;
        ty = pointer.y - rect.top;
        const gap = Math.hypot(
          Math.max(0, -tx, tx - rect.width),
          Math.max(0, -ty, ty - rect.height),
        );
        if (gap === 0) target = 1;
        else if (proximity > 0)
          target = Math.max(0, 1 - gap / proximity) ** 2;
      }

      if (state.presence < 0.02 && target > 0) {
        state.x = tx;
        state.y = ty;
      }

      const follow =
        smoothing === 0 ? 1 : 1 - Math.exp(-dt / (0.015 + smoothing * 0.22));
      state.x += (tx - state.x) * follow;
      state.y += (ty - state.y) * follow;

      const fade = 1 - Math.exp(-dt / (target > state.presence ? 0.1 : 0.28));
      state.presence += (target - state.presence) * fade;
      if (Math.abs(target - state.presence) < 0.002) state.presence = target;

      light.style.background = gradient(
        spotlightSize,
        state.x,
        state.y,
        "var(--spotlight-fill)",
      );
      edge.style.background = gradient(
        spotlightSize * 0.72,
        state.x,
        shape === "beam" ? 0 : state.y,
        "var(--spotlight-edge)",
      );
      light.style.opacity = String(Math.min(1, state.presence * intensity));
      edge.style.opacity = String(Math.min(1, state.presence * borderGlow));

      const moving =
        Math.abs(tx - state.x) > 0.1 || Math.abs(ty - state.y) > 0.1;
      if (!moving && state.presence === target) return;
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (raf || !alive) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      wake();
    };

    const onOut = (event: PointerEvent) => {
      if (event.relatedTarget) return;
      pointer.active = false;
      wake();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, [shape, spotlightSize, intensity, borderGlow, proximity, smoothing]);

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative isolate overflow-hidden rounded-lg border border-grid bg-surface text-ink-primary shadow-[var(--card-shadow)] transition-colors duration-200",
        className,
      )}
      {...rest}
    >
      <span
        ref={lightRef}
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0"
        aria-hidden="true"
      />
      {children}
      <span
        ref={edgeRef}
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] p-px opacity-0 [-webkit-mask:linear-gradient(black_0_0)_content-box,linear-gradient(black_0_0)] [-webkit-mask-composite:xor] [mask:linear-gradient(black_0_0)_content-box_exclude,linear-gradient(black_0_0)]"
        aria-hidden="true"
      />
    </div>
  );
}
