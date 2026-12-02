"use client";

import { motion, MotionConfig } from "motion/react";
import { cn } from "@/lib/cn";

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
}

/**
 * Adapted from React Bits BlurText using MotionConfig reducedMotion safety and
 * SSR-friendly immediate initial render (no blank headline flash).
 */
export function BlurText({ text, delay = 0.045, className }: BlurTextProps) {
  const words = text.split(" ");

  return (
    <MotionConfig reducedMotion="user">
      <span className={cn("inline-flex flex-wrap gap-x-[0.28em]", className)}>
        <span className="sr-only">{text}</span>
        {words.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            aria-hidden="true"
            initial={{ opacity: 0.92, y: 6, filter: "blur(3px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.45,
              delay: index * delay,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block will-change-[transform,filter,opacity]"
          >
            {word}
          </motion.span>
        ))}
      </span>
    </MotionConfig>
  );
}
