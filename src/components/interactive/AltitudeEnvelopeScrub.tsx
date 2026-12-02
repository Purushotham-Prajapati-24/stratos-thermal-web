"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { VerificationPill } from "@/components/ui/VerificationPill";
import { ENVIRONMENTAL_BOTTLENECK_PILLARS } from "@/data/metrics";

gsap.registerPlugin(ScrollTrigger);

/**
 * Isolated GSAP ScrollTrigger sequence paired with React Bits SpotlightCard
 * cards analyzing cold-soak physics across 11-35 km and LEO.
 */
export function AltitudeEnvelopeScrub() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".bottleneck-card", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: container,
          start: "top 78%",
          once: true,
        },
      });

      gsap.fromTo(
        ".altitude-progress-bar",
        { scaleX: 0.14 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            end: "bottom 35%",
            scrub: true,
          },
        },
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="problem"
      ref={rootRef}
      className="border-b border-grid bg-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            The Sub-Zero Bottleneck Across 11-35 km &amp; LEO
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Near-space and Himalayan defense hardware fails across three coupled
            thermodynamic bottlenecks when active patch heaters or raw unassisted
            insulators are deployed.
          </p>
        </div>

        <Card className="mt-8 gap-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-medium">
            <span className="text-ink-secondary">
              Sea Level · 1013 hPa
            </span>
            <span className="text-cold">Tropopause 11-20 km · -50C</span>
            <span className="text-critical">
              Stratosphere 35 km · -60C to -75C (&lt; 10 hPa)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-elevated">
            <div className="altitude-progress-bar h-full w-full origin-left rounded-full bg-primary" />
          </div>
        </Card>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {ENVIRONMENTAL_BOTTLENECK_PILLARS.map((item, idx) => (
            <SpotlightCard
              key={item.id}
              className={`bottleneck-card flex flex-col justify-between gap-5 p-6 sm:p-7 ${
                idx === 0
                  ? "lg:col-span-5"
                  : idx === 1
                    ? "lg:col-span-3"
                    : "lg:col-span-4"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-primary-ink">
                    {item.index} &middot; {item.altitudeRange}
                  </span>
                  <VerificationPill level={item.verification} />
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {item.summary}
                </p>
              </div>

              <div>
                <Separator className="mb-3" />
                <div className="font-mono text-xs font-medium text-cold">
                  {item.metric}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
