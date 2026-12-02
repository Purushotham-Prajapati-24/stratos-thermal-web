"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { VerificationPill } from "@/components/ui/VerificationPill";
import { BALLOON_ROADMAP_STAGES } from "@/data/balloon";

gsap.registerPlugin(ScrollTrigger);

/**
 * Isolated GSAP ScrollTrigger sequence animating the 4-stage near-space
 * expansion roadmap using React Bits SpotlightCard milestones.
 */
export function StratosphericScrubTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".roadmap-stage-row", {
        x: -20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          once: true,
        },
      });

      gsap.fromTo(
        ".corridor-spine-fill",
        { scaleY: 0.08 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 70%",
            end: "bottom 55%",
            scrub: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative flex gap-5 sm:gap-8">
      <div
        aria-hidden="true"
        className="relative hidden w-1 shrink-0 overflow-hidden rounded-full bg-grid sm:block"
      >
        <div className="corridor-spine-fill h-full w-full origin-top rounded-full bg-primary" />
      </div>

      <div className="flex-1 space-y-4">
        {BALLOON_ROADMAP_STAGES.map((stage) => (
          <SpotlightCard
            key={stage.stageCode}
            className="roadmap-stage-row p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="amber" className="font-mono text-[11px]">
                  {stage.stageCode}
                </Badge>
                <span className="font-mono text-xs font-medium text-cold">
                  {stage.altitude}
                </span>
              </div>
              <VerificationPill level={stage.verification} />
            </div>

            <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink-primary">
              {stage.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              {stage.summary}
            </p>
            <Separator className="my-4" />
            <p className="font-mono text-xs leading-relaxed text-ink-secondary">
              {stage.benchmarkNote}
            </p>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
