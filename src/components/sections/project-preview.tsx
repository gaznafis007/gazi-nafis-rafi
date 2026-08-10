"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/components/providers/motion-provider";

/**
 * Animated banner for the selected project.
 *
 * There are no real screenshots in the content model, so instead of a flat
 * placeholder this builds a small generative scene tinted with the project's
 * accent: a drifting grid, orbiting glow blobs, a one-shot sweep on change,
 * and a title that assembles letter by letter.
 */
export function ProjectPreview({
  title,
  color,
  index,
  total,
}: {
  title: string;
  color: string;
  index: number;
  total: number;
}) {
  const reducedMotion = useReducedMotion();
  const letters = title.split("");

  return (
    <div
      className="relative flex aspect-[16/7] items-center justify-center overflow-hidden border border-term-green/20"
      style={{
        background: `linear-gradient(135deg, ${color}22, transparent 62%)`,
      }}
    >
      {/* Drifting grid floor */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 grid-bg opacity-30"
        animate={
          reducedMotion
            ? undefined
            : { backgroundPosition: ["0px 0px", "48px 48px"] }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />

      {/* Orbiting glow blobs in the project's accent */}
      {!reducedMotion &&
        [0, 1, 2].map((i) => (
          <motion.div
            key={i}
            aria-hidden="true"
            className="absolute size-40 rounded-full blur-3xl"
            style={{ background: color, opacity: 0.16 }}
            animate={{
              x: [0, 60 - i * 40, -30 + i * 25, 0],
              y: [0, -25 + i * 18, 30 - i * 12, 0],
            }}
            transition={{
              duration: 12 + i * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.8,
            }}
          />
        ))}

      {/* One-shot light sweep whenever the project changes */}
      {!reducedMotion && (
        <motion.div
          key={`${title}-sweep`}
          aria-hidden="true"
          initial={{ x: "-120%" }}
          animate={{ x: "120%" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 w-1/3 skew-x-12"
          style={{
            background: `linear-gradient(90deg, transparent, ${color}33, transparent)`,
          }}
        />
      )}

      {/* Title assembles letter by letter */}
      <h3
        className="relative flex font-mono text-3xl font-bold tracking-tight md:text-4xl"
        style={{ color }}
      >
        {letters.map((ch, i) => (
          <motion.span
            key={`${title}-${i}`}
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              delay: 0.12 + i * 0.035,
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block"
          >
            {ch === " " ? "\u00A0" : ch}
          </motion.span>
        ))}
      </h3>

      {/* HUD frame */}
      <span className="pointer-events-none absolute left-2 top-2 size-4 border-l border-t border-term-green/50" />
      <span className="pointer-events-none absolute right-2 top-2 size-4 border-r border-t border-term-green/50" />
      <span className="pointer-events-none absolute bottom-2 left-2 size-4 border-b border-l border-term-green/50" />
      <span className="pointer-events-none absolute bottom-2 right-2 size-4 border-b border-r border-term-green/50" />

      <span className="absolute left-3 top-2.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-term-green/70">
        <span className="size-1.5 animate-pulse rounded-full bg-term-green" />
        live
      </span>

      <span className="absolute bottom-2.5 right-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground tabular-nums">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
    </div>
  );
}
