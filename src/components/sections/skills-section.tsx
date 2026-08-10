"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SectionHeading } from "@/components/motion/section-heading";
import { ScrollStage } from "@/components/motion/scroll-stage";
import { SkillIcon } from "@/components/skills/skill-icon";
import { SkillsSceneLazy } from "@/components/three/scene-loaders";
import {
  categoryDescriptions,
  categoryMeta,
  depthMeta,
  skillCategories,
  skills,
  type SkillCategory,
} from "@/content/skills";
import { cn } from "@/lib/utils";

/** Three-segment depth meter — replaces the old percentage bars. */
function DepthMeter({ bars }: { bars: number }) {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={cn(
            "h-2.5 w-1",
            i < bars ? "bg-term-green" : "bg-term-green/15"
          )}
        />
      ))}
    </span>
  );
}

export function SkillsSection() {
  const [active, setActive] = useState<SkillCategory>("AI & LLM");
  const filtered = skills.filter((s) => s.category === active);
  const coreCount = skills.filter((s) => s.featured).length;

  return (
    <section id="skills" className="section-padding scroll-mt-nav">
      <div className="container mx-auto px-4">
        <SectionHeading
          index="03"
          command="ls ./stack --all"
          title="Tech Stack"
          description="The tools I reach for, from typed frontends to retrieval pipelines."
        />

        {/* Category tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {skillCategories.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                aria-pressed={isActive}
                data-cursor-label={categoryMeta[cat].cmd}
                className={cn(
                  "relative border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors duration-300",
                  isActive
                    ? "border-term-green text-term-green"
                    : "border-term-green/15 text-muted-foreground hover:border-term-green/40 hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-tab"
                    className="absolute inset-0 -z-10 bg-term-green/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="mr-1.5 text-term-green/50">
                  {isActive ? "▸" : "·"}
                </span>
                {cat}
                <span className="ml-2 text-[10px] text-term-green/40">
                  {skills.filter((s) => s.category === cat).length}
                </span>
              </button>
            );
          })}
        </div>

        <ScrollStage className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* 3D constellation */}
          <div data-anim className="relative">
            <div className="terminal-panel relative overflow-hidden rounded-md">
              <div className="flex items-center justify-between border-b border-term-green/20 bg-term-green/[0.04] px-3 py-2 font-mono text-[11px]">
                <span className="text-muted-foreground">stack-graph.tsx</span>
                <span className="flex items-center gap-1.5 text-term-green">
                  <span className="size-1.5 animate-pulse rounded-full bg-term-green" />
                  live
                </span>
              </div>

              <div className="relative aspect-square w-full">
                <div
                  className="pointer-events-none absolute inset-10 rounded-full blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle, oklch(0.84 0.15 195 / 0.14) 0%, transparent 70%)",
                  }}
                  aria-hidden="true"
                />
                <SkillsSceneLazy />
              </div>

              <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
              <div className="flex items-center justify-between border-t border-term-green/15 px-3 py-2 font-mono text-[10px] uppercase tracking-widest">
                <span className="text-term-cyan/70">{coreCount} core modules</span>
                <span className="text-muted-foreground">move cursor to steer</span>
              </div>
            </div>
          </div>

          {/* Skill grid */}
          <div data-anim>
            <div className="terminal-panel rounded-md p-5">
              <p className="mb-5 font-mono text-xs text-muted-foreground">
                <span className="text-term-green">$</span>{" "}
                {categoryMeta[active].cmd}
                <span className="ml-2 text-term-green-dim">
                  {"// "}
                  {categoryDescriptions[active]}
                </span>
              </p>

              <AnimatePresence mode="wait">
                <motion.ul
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="grid gap-2 sm:grid-cols-2"
                >
                  {filtered.map((skill, i) => {
                    const depth = depthMeta[skill.depth];
                    return (
                      <motion.li
                        key={skill.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.035, duration: 0.3 }}
                        tabIndex={0}
                        className="group relative flex items-center gap-3 border border-term-green/12 bg-term-green/[0.02] p-3 outline-none transition-colors hover:border-term-green/45 hover:bg-term-green/[0.06] focus-visible:border-term-green"
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center border border-term-green/20 bg-background/60 text-term-green transition-colors group-hover:border-term-green/50 group-hover:text-term-cyan">
                          <SkillIcon name={skill.icon} className="size-4.5" />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="truncate font-mono text-xs text-foreground transition-colors group-hover:text-term-green">
                              {skill.name}
                            </span>
                            <DepthMeter bars={depth.bars} />
                          </span>
                          <span
                            className={cn(
                              "block font-mono text-[10px] uppercase tracking-wider",
                              depth.className
                            )}
                          >
                            {depth.label}
                            {skill.featured && (
                              <span className="ml-1.5 text-term-cyan/60">· core</span>
                            )}
                          </span>
                        </span>

                        {/* Note reveals on hover/focus */}
                        <span className="pointer-events-none absolute inset-x-0 -bottom-px z-10 translate-y-full border border-term-green/30 bg-background/95 px-3 py-2 font-mono text-[10px] leading-snug text-muted-foreground opacity-0 shadow-lg backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                          <span className="text-term-green-dim">{"// "}</span>
                          {skill.note}
                        </span>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </AnimatePresence>

              {/* Legend */}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-term-green/12 pt-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {(["daily", "fluent", "working"] as const).map((d) => (
                  <span key={d} className="flex items-center gap-2">
                    <DepthMeter bars={depthMeta[d].bars} />
                    {depthMeta[d].label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollStage>
      </div>
    </section>
  );
}
