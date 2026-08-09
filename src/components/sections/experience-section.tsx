"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import {
  Calendar,
  Check,
  ChevronDown,
  GitBranch,
  Globe,
  MapPin,
  Terminal,
} from "lucide-react";
import { CareerHeatmap } from "@/components/sections/career-heatmap";
import { SectionHeading } from "@/components/motion/section-heading";
import { SkillIcon } from "@/components/skills/skill-icon";
import { useReducedMotion } from "@/components/providers/motion-provider";
import { experiences } from "@/content/experience";
import { cn } from "@/lib/utils";

/** Stable pseudo commit hashes, derived from the company name. */
function hashFor(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h).toString(16).padStart(7, "0").slice(0, 7);
}

const STAGES = ["install", "build", "test", "deploy"] as const;

/** Types a line out once, used for the checkout command on expand. */
function TypeLine({ text, active }: { text: string; active: boolean }) {
  const reducedMotion = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!active) {
      setShown(0);
      return;
    }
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
    }, 28);
    return () => clearInterval(id);
  }, [active, reducedMotion, text.length]);

  return (
    <>
      {text.slice(0, shown)}
      {shown < text.length && (
        <span className="ml-0.5 inline-block h-3 w-1.5 animate-blink bg-term-green align-middle" />
      )}
    </>
  );
}

/**
 * CI strip that ticks through its stages once the entry is expanded, so
 * opening a role feels like kicking off a pipeline.
 */
function Pipeline({ active }: { active: boolean }) {
  const reducedMotion = useReducedMotion();
  const [stage, setStage] = useState(reducedMotion ? STAGES.length : -1);

  useEffect(() => {
    if (!active) {
      setStage(reducedMotion ? STAGES.length : -1);
      return;
    }
    if (reducedMotion) {
      setStage(STAGES.length);
      return;
    }

    const timers = STAGES.map((_, i) =>
      window.setTimeout(() => setStage(i), 180 + i * 260)
    );
    return () => timers.forEach(clearTimeout);
  }, [active, reducedMotion]);

  return (
    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider">
      {STAGES.map((s, i) => {
        const done = stage >= i;
        return (
          <span key={s} className="flex items-center gap-1.5">
            <span
              className={cn(
                "flex items-center gap-1 border px-2 py-1 transition-colors duration-300",
                done
                  ? "border-term-green/50 bg-term-green/10 text-term-green"
                  : "border-term-green/12 text-muted-foreground/60"
              )}
            >
              {done ? (
                <Check className="size-2.5" />
              ) : (
                <span className="size-2.5 rounded-full border border-current" />
              )}
              {s}
            </span>
            {i < STAGES.length - 1 && (
              <span
                className={cn(
                  "h-px w-3 transition-colors duration-300",
                  done ? "bg-term-green/50" : "bg-term-green/12"
                )}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}

const summary = [
  { label: "years shipping", value: "3+" },
  { label: "companies", value: String(experiences.length) },
  { label: "time zones", value: "3" },
  { label: "remote", value: "100%" },
];

export function ExperienceSection() {
  const [active, setActive] = useState<number | null>(0);
  const railRef = useRef<HTMLDivElement>(null);

  // The rail fills as the section scrolls past, so the timeline reads as a
  // journey being walked rather than a static list.
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 75%", "end 60%"],
  });
  const railScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="section-padding scroll-mt-nav">
      <div className="container mx-auto px-4">
        <SectionHeading
          index="02"
          command="git log --author='nafis' --graph"
          title="The Journey"
          description="Three years of commits, across three time zones."
        />

        {/* Journey summary */}
        <div className="mx-auto mb-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {summary.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.07, duration: 0.45 }}
              className="group relative overflow-hidden border border-term-green/15 bg-term-green/[0.02] p-3 text-center"
            >
              <span className="absolute inset-x-0 -top-px h-px scale-x-0 bg-gradient-to-r from-transparent via-term-green to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              <p className="font-mono text-xl font-bold text-term-green">
                {s.value}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>

        <CareerHeatmap />

        <div ref={railRef} className="relative mx-auto max-w-3xl">
          {/* Graph track + scroll-linked fill */}
          <div className="absolute bottom-4 left-[9px] top-2 w-px bg-term-green/12" />
          <motion.div
            style={{ scaleY: railScale }}
            className="absolute bottom-4 left-[9px] top-2 w-px origin-top bg-gradient-to-b from-term-green via-term-cyan to-term-green/30 shadow-[0_0_8px_var(--term-green)]"
          />

          {experiences.map((exp, index) => {
            const isOpen = active === index;
            const isCurrent = index === 0;
            const additions = exp.responsibilities.length * 47 + 61;
            const deletions = exp.projects.length * 9 + 4;

            return (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative mb-6 pl-10"
              >
                {/* Commit node */}
                <span
                  className={cn(
                    "absolute left-0 top-7 flex size-[19px] items-center justify-center rounded-full border-2 bg-background transition-colors",
                    isCurrent
                      ? "border-term-green shadow-[0_0_14px_var(--term-green)]"
                      : "border-term-cyan/50"
                  )}
                >
                  <span
                    className={cn(
                      "size-2 rounded-full",
                      isCurrent ? "bg-term-green" : "bg-term-cyan/60"
                    )}
                  />
                  {isCurrent && (
                    <span className="absolute inset-0 animate-ping rounded-full border border-term-green/50" />
                  )}
                </span>
                {/* Branch elbow into the card */}
                <span className="absolute left-[19px] top-[38px] h-px w-4 bg-term-green/25" />

                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-term-cyan/70">
                  {exp.span}
                </p>

                <div
                  className={cn(
                    "terminal-panel rounded-md transition-colors",
                    isOpen ? "border-term-green/45" : "hover:border-term-green/35"
                  )}
                >
                  <button
                    onClick={() => setActive(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    data-cursor-label={isOpen ? "collapse" : "expand"}
                    className="w-full p-5 text-left"
                  >
                    {/* Commit line */}
                    <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="text-term-green/50">*</span>
                      <span className="text-term-amber">
                        {hashFor(exp.company)}
                      </span>
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <GitBranch className="size-3" />
                        {exp.branch}
                      </span>
                      {isCurrent && (
                        <span className="text-term-cyan">
                          (
                          <span className="text-term-green">HEAD →</span>{" "}
                          origin/main)
                        </span>
                      )}

                      {/* Diff stat */}
                      <span className="ml-auto flex items-center gap-1.5">
                        <span className="text-term-green">+{additions}</span>
                        <span className="text-term-red">−{deletions}</span>
                        <span className="flex gap-px">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span
                              key={i}
                              className={cn(
                                "size-1.5",
                                i < 4 ? "bg-term-green/70" : "bg-term-red/60"
                              )}
                            />
                          ))}
                        </span>
                      </span>
                    </div>

                    <h3 className="font-mono text-lg font-bold text-term-green">
                      {exp.company}
                    </h3>
                    <p className="font-mono text-sm text-foreground">
                      {exp.position}
                    </p>

                    {/* Stack chips */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {exp.stack.map((icon) => (
                        <span
                          key={icon}
                          className="flex size-7 items-center justify-center border border-term-green/15 bg-background/50 text-term-green/70 transition-colors hover:border-term-green/50 hover:text-term-green"
                          title={icon}
                        >
                          <SkillIcon name={icon} className="size-3.5" />
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="size-3" />
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="size-3" />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Globe className="size-3" />
                        {exp.jobType}
                      </span>
                      <span className="ml-auto flex items-center gap-1 text-term-cyan">
                        {isOpen ? "hide" : "show"} diff
                        <ChevronDown
                          className={cn(
                            "size-3.5 transition-transform duration-300",
                            isOpen && "rotate-180"
                          )}
                        />
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-term-green/15">
                          {/* Checkout + pipeline */}
                          <div className="space-y-3 border-b border-term-green/10 bg-term-green/[0.02] px-5 py-3">
                            <p className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                              <Terminal className="size-3 text-term-green" />
                              <span className="text-term-green">$</span>
                              <TypeLine
                                text={`git checkout ${exp.branch}`}
                                active={isOpen}
                              />
                            </p>
                            <Pipeline active={isOpen} />
                          </div>

                          <div className="space-y-5 p-5 font-mono text-sm">
                            {/* Diff-styled responsibilities */}
                            <div>
                              <p className="mb-2 text-[11px] uppercase tracking-widest text-term-cyan">
                                diff --responsibilities
                              </p>
                              <ul className="space-y-px overflow-hidden rounded-sm border border-term-green/12">
                                {exp.responsibilities.map((r, i) => (
                                  <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                      delay: 0.1 + i * 0.06,
                                      duration: 0.3,
                                    }}
                                    className="flex gap-3 bg-term-green/[0.05] px-3 py-1.5 text-muted-foreground"
                                  >
                                    <span className="select-none text-term-green/40 tabular-nums">
                                      {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="shrink-0 text-term-green">
                                      +
                                    </span>
                                    <span>{r}</span>
                                  </motion.li>
                                ))}
                              </ul>
                            </div>

                            {/* Shipped as a file tree */}
                            <div>
                              <p className="mb-2 text-[11px] uppercase tracking-widest text-term-cyan">
                                tree ./shipped
                              </p>
                              <ul className="space-y-1">
                                {exp.projects.map((p, i) => {
                                  const isLast =
                                    i === exp.projects.length - 1;
                                  return (
                                    <motion.li
                                      key={i}
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{
                                        delay: 0.2 + i * 0.06,
                                        duration: 0.3,
                                      }}
                                      className="flex gap-2 text-muted-foreground"
                                    >
                                      <span className="select-none text-term-green/35">
                                        {isLast ? "└─" : "├─"}
                                      </span>
                                      <span>{p}</span>
                                    </motion.li>
                                  );
                                })}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}

          {/* Journey origin */}
          <div className="relative pl-10">
            <span className="absolute left-[3px] top-1.5 size-3 rounded-full border border-term-green/30 bg-background" />
            <p className="font-mono text-xs text-muted-foreground">
              <span className="text-term-green">$</span> git log --reverse |
              tail -1
              <span className="ml-2 text-term-green-dim">
                {"// "}where it started
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
