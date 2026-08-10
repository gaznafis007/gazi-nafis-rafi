"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useReducedMotion } from "@/components/providers/motion-provider";

/**
 * Top-of-page read progress, styled as a loading bar with a live percentage
 * readout in the corner.
 */
export function ScrollProgress() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (v) =>
      setPercent(Math.round(v * 100))
    );
  }, [scrollYProgress]);

  if (reducedMotion) return null;

  return (
    <>
      <motion.div
        style={{ scaleX: width }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[9990] h-0.5 origin-left bg-gradient-to-r from-term-green via-term-cyan to-term-green shadow-[0_0_10px_var(--term-green)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed bottom-5 right-5 z-[9990] hidden items-center gap-2 border border-term-green/20 bg-background/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-term-green/70 backdrop-blur md:flex"
        aria-hidden="true"
      >
        <span className="size-1.5 animate-pulse rounded-full bg-term-green" />
        <span className="tabular-nums">
          {String(percent).padStart(3, "0")}%
        </span>
      </div>
    </>
  );
}
