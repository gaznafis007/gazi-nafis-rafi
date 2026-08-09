"use client";

import { motion, type Variants } from "motion/react";
import { useReducedMotion } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none" | "wipe" | "boot";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
};

const variants: Record<Direction, Variants> = {
  up: {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
  },
  down: {
    hidden: { opacity: 0, y: -32 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -32 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 32 },
    visible: { opacity: 1, x: 0 },
  },
  none: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  /** Unmasks top-to-bottom, like a panel being drawn on a CRT. */
  wipe: {
    hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)" },
    visible: { opacity: 1, clipPath: "inset(0 0 0% 0)" },
  },
  /** Snaps in from a squashed scanline, the way a terminal window opens. */
  boot: {
    hidden: { opacity: 0, scaleY: 0.02, filter: "blur(4px)" },
    visible: { opacity: 1, scaleY: 1, filter: "blur(0px)" },
  },
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: RevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants[direction]}
      transition={{
        duration: direction === "wipe" ? 0.85 : 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
