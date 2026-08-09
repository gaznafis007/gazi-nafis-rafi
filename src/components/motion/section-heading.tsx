"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { DecryptText } from "@/components/motion/decrypt-text";
import { useReducedMotion } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Shell command shown above the title, e.g. "cat about.md" */
  command: string;
  title: string;
  description?: string;
  index?: string;
  align?: "left" | "center";
  className?: string;
};

/** Types a string out character by character once it scrolls into view. */
function TypedCommand({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reducedMotion = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setShown(text.length);
      return;
    }
    const id = setInterval(() => {
      setShown((n) => {
        if (n >= text.length) {
          clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, 38);
    return () => clearInterval(id);
  }, [inView, reducedMotion, text.length]);

  return (
    <span ref={ref} className="text-muted-foreground">
      {text.slice(0, shown)}
    </span>
  );
}

export function SectionHeading({
  command,
  title,
  description,
  index,
  align = "center",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "mb-14",
        centered ? "mx-auto max-w-2xl text-center" : "text-left",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className={cn(
          "mb-4 flex items-center gap-3 font-mono text-xs",
          centered && "justify-center"
        )}
      >
        {index && <span className="text-term-green/40">{index}</span>}
        <span className="flex items-center gap-2 border border-term-green/25 bg-term-green/[0.05] px-3 py-1.5">
          <span className="text-term-green">$</span>
          <TypedCommand text={command} />
          <span className="inline-block h-3 w-1.5 animate-blink bg-term-green" />
        </span>
      </motion.div>

      <h2 className="relative font-mono text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        <DecryptText
          text={title}
          className="gradient-text text-glitch"
          stagger={46}
          churn={380}
        />
        {/* Scan bar that wipes across the title as it resolves */}
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, times: [0, 0.3, 0.7, 1] }}
          className={cn(
            "pointer-events-none absolute inset-y-0 -inset-x-2 bg-gradient-to-r from-transparent via-term-green/15 to-transparent",
            centered ? "origin-center" : "origin-left"
          )}
        />
      </h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className={cn(
            "mt-4 font-mono text-sm leading-relaxed text-muted-foreground",
            centered ? "mx-auto max-w-xl" : "max-w-xl"
          )}
        >
          <span className="text-term-green-dim">{"// "}</span>
          {description}
        </motion.p>
      )}

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "mt-6 h-px w-32 bg-gradient-to-r from-term-green via-term-cyan to-transparent",
          centered && "mx-auto origin-center"
        )}
        style={{ transformOrigin: centered ? "center" : "left" }}
      />
    </div>
  );
}
