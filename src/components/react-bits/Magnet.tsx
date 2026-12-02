"use client";

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";

export interface MagnetProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: number;
  disabled?: boolean;
  magnetStrength?: number;
  maxOffset?: number;
  wrapperClassName?: string;
  innerClassName?: string;
}

/**
 * Adapted from React Bits Magnet with GPU-composited transform physics and
 * automatic prefers-reduced-motion deactivation.
 */
export function Magnet({
  children,
  padding = 56,
  disabled = false,
  magnetStrength = 4.5,
  maxOffset = 8,
  wrapperClassName = "",
  innerClassName = "",
  style,
  ...props
}: MagnetProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner || disabled) return undefined;

    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduce) return undefined;

    const state = { x: 0, y: 0, vx: 0, vy: 0 };
    const pointer = { x: 0, y: 0, active: false };
    let raf = 0;
    let last = 0;

    const tick = (now: number) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;

      let tx = 0;
      let ty = 0;
      if (pointer.active) {
        const rect = wrapper.getBoundingClientRect();
        const dx = pointer.x - (rect.left + rect.width / 2);
        const dy = pointer.y - (rect.top + rect.height / 2);
        const outside = Math.hypot(
          Math.max(0, Math.abs(dx) - rect.width / 2),
          Math.max(0, Math.abs(dy) - rect.height / 2),
        );
        if (outside <= padding) {
          tx = dx / magnetStrength;
          ty = dy / magnetStrength;
          const dist = Math.hypot(tx, ty);
          if (dist > maxOffset) {
            tx *= maxOffset / dist;
            ty *= maxOffset / dist;
          }
        }
      }

      const k = 170;
      const c = 16;
      state.vx += (k * (tx - state.x) - c * state.vx) * dt;
      state.vy += (k * (ty - state.y) - c * state.vy) * dt;
      state.x += state.vx * dt;
      state.y += state.vy * dt;

      inner.style.transform = `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0)`;

      const settled =
        Math.abs(tx - state.x) < 0.05 &&
        Math.abs(ty - state.y) < 0.05 &&
        Math.abs(state.vx) < 0.05 &&
        Math.abs(state.vy) < 0.05;

      if (!settled) raf = requestAnimationFrame(tick);
      else last = 0;
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      wake();
    };

    const onLeave = () => {
      pointer.active = false;
      wake();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [disabled, magnetStrength, maxOffset, padding]);

  return (
    <div
      ref={wrapperRef}
      className={wrapperClassName}
      style={{ position: "relative", display: "inline-block", ...style }}
      {...props}
    >
      <div ref={innerRef} className={innerClassName} style={{ willChange: "transform" }}>
        {children}
      </div>
    </div>
  );
}
