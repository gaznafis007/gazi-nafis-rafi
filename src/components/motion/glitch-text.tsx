"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

const SCRAMBLE = "!<>-_\\/[]{}—=+*^?#01";

/**
 * Text that resolves out of a character scramble, then occasionally
 * glitches with RGB-split layers.
 */
export function GlitchText({
  text,
  className,
  scrambleOnMount = true,
  duration = 900,
}: {
  text: string;
  className?: string;
  scrambleOnMount?: boolean;
  duration?: number;
}) {
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(scrambleOnMount ? "" : text);
  const frameRef = useRef(0);

  useEffect(() => {
    if (reducedMotion || !scrambleOnMount) {
      setDisplay(text);
      return;
    }

    const start = performance.now();
    const chars = text.split("");

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const revealCount = Math.floor(progress * chars.length);

      const next = chars
        .map((c, i) => {
          if (c === " ") return " ";
          if (i < revealCount) return c;
          return SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
        })
        .join("");

      setDisplay(next);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [text, duration, reducedMotion, scrambleOnMount]);

  return (
    <span className={cn("relative inline-block", className)} data-text={text}>
      {display || text}
    </span>
  );
}
