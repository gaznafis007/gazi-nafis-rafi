"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { useReducedMotion } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

const SCRAMBLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!<>-_\\/[]{}=+*^?#01アイウカサタナ";

type CharState = {
  char: string;
  /** ms offset at which this character locks to its final value */
  settleAt: number;
};

/**
 * Headline that decrypts into place: every character churns through random
 * glyphs, then locks left-to-right with a short overlap so the whole line
 * appears to resolve rather than type.
 *
 * Runs once, when the element scrolls into view.
 */
export function DecryptText({
  text,
  className,
  charClassName,
  /** ms between each character locking in */
  stagger = 42,
  /** how long each character churns before it locks */
  churn = 420,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  charClassName?: string;
  stagger?: number;
  churn?: number;
  as?: "span" | "h1" | "h2" | "h3";
}) {
  const reducedMotion = useReducedMotion();
  const hostRef = useRef<HTMLElement>(null);
  const inView = useInView(hostRef, { once: true, margin: "-80px" });
  const [chars, setChars] = useState<CharState[]>(() =>
    text.split("").map((char) => ({ char, settleAt: 0 }))
  );
  const [settled, setSettled] = useState(0);

  useEffect(() => {
    if (!inView || reducedMotion) return;

    const target = text.split("");
    const total = target.length * stagger + churn;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = now - start;

      setChars(
        target.map((char, i) => {
          const lockAt = i * stagger + churn;
          if (char === " ") return { char: " ", settleAt: lockAt };
          if (t >= lockAt) return { char, settleAt: lockAt };
          return {
            char: SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)],
            settleAt: lockAt,
          };
        })
      );
      setSettled(Math.max(0, Math.floor((t - churn) / stagger)));

      if (t < total) frame = requestAnimationFrame(tick);
      else setChars(target.map((char) => ({ char, settleAt: 0 })));
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reducedMotion, text, stagger, churn]);

  return (
    <Tag
      ref={hostRef as React.Ref<HTMLHeadingElement & HTMLSpanElement>}
      className={cn("inline-block", className)}
      aria-label={text}
      data-text={text}
    >
      {chars.map((c, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={cn(
            "inline-block transition-[opacity,filter] duration-200",
            i > settled && !reducedMotion
              ? "text-term-green/70 opacity-70 blur-[0.4px]"
              : "opacity-100 blur-0",
            charClassName
          )}
        >
          {c.char === " " ? "\u00A0" : c.char}
        </span>
      ))}
    </Tag>
  );
}
