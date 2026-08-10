"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Braces,
  Coffee,
  Cpu,
  GitBranch,
  Globe2,
  MapPin,
  Radio,
  Sparkles,
} from "lucide-react";
import { GlitchImage } from "@/components/effects/glitch-image";
import { SectionHeading } from "@/components/motion/section-heading";
import { SkillIcon } from "@/components/skills/skill-icon";
import { profile } from "@/content/profile";

const stats = [
  { icon: Braces, label: "projects shipped", value: "25+" },
  { icon: GitBranch, label: "years coding", value: "3+" },
  { icon: Cpu, label: "core stack", value: "MERN" },
  { icon: Sparkles, label: "ai-assisted", value: "daily" },
];

const currently = [
  {
    key: "building",
    value: "retrieval pipelines + streaming AI interfaces",
    tone: "text-term-green",
  },
  {
    key: "learning",
    value: "shader math and GPU-side particle systems",
    tone: "text-term-cyan",
  },
  {
    key: "reading",
    value: "designing data-intensive applications",
    tone: "text-term-amber",
  },
  {
    key: "open_to",
    value: "full-stack and AI engineering roles",
    tone: "text-term-magenta",
  },
];

const principles = [
  "Types that catch real bugs, not ceremony.",
  "Ship small, ship often, measure after.",
  "Motion should guide attention, never fight it.",
  "If it isn't fast, it isn't finished.",
];

const focusIcons = [
  "typescript",
  "nextjs",
  "node",
  "postgres",
  "langchain",
  "threejs",
];

export function AboutSection() {
  return (
    <section id="about" className="section-padding scroll-mt-nav">
      <div className="container mx-auto px-4">
        <SectionHeading
          index="01"
          command="cat about.md"
          title="About Me"
          description="A quick readout of who's behind the keyboard."
        />

        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[0.78fr_1.22fr]">
          {/* ---------- Left: scanned ID card ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-28"
          >
            <div className="terminal-panel group overflow-hidden rounded-md">
              <div className="flex items-center justify-between border-b border-term-green/20 bg-term-green/[0.04] px-3 py-2 font-mono text-[10px] uppercase tracking-widest">
                <span className="text-muted-foreground">id_card.png</span>
                <span className="flex items-center gap-1.5 text-term-green">
                  <span className="size-1.5 animate-pulse rounded-full bg-term-green" />
                  verified
                </span>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <GlitchImage
                  src="/assets/my-formal-image.jpg"
                  alt={profile.name}
                  sizes="(max-width: 1024px) 320px, 380px"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 bg-term-green/10 mix-blend-color" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

                {/* Corner brackets */}
                <span className="pointer-events-none absolute left-2 top-2 size-5 border-l border-t border-term-green/60" />
                <span className="pointer-events-none absolute right-2 top-2 size-5 border-r border-t border-term-green/60" />
                <span className="pointer-events-none absolute bottom-2 left-2 size-5 border-b border-l border-term-green/60" />
                <span className="pointer-events-none absolute bottom-2 right-2 size-5 border-b border-r border-term-green/60" />
              </div>

              <dl className="space-y-1.5 border-t border-term-green/20 p-3 font-mono text-[11px]">
                <div className="flex gap-2">
                  <dt className="text-muted-foreground">name</dt>
                  <dd className="ml-auto text-term-green">{profile.name}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-muted-foreground">role</dt>
                  <dd className="ml-auto text-term-cyan">{profile.title}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="size-3" /> loc
                  </dt>
                  <dd className="ml-auto text-foreground">{profile.location}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="flex items-center gap-1 text-muted-foreground">
                    <Globe2 className="size-3" /> tz
                  </dt>
                  <dd className="ml-auto text-foreground">GMT+6</dd>
                </div>
              </dl>

              {/* Status strip */}
              <div className="flex items-center gap-2 border-t border-term-green/15 bg-term-green/[0.03] px-3 py-2 font-mono text-[10px] uppercase tracking-widest">
                <Radio className="size-3 text-term-green" />
                <span className="text-term-green">available for work</span>
                <Coffee className="ml-auto size-3 text-term-amber/70" />
              </div>
            </div>
          </motion.div>

          {/* ---------- Right: readout ---------- */}
          <div className="space-y-5">
            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="terminal-panel rounded-md p-5"
            >
              <p className="mb-4 font-mono text-xs text-muted-foreground">
                <span className="text-term-green">$</span> cat bio.txt
              </p>
              <div className="space-y-4">
                {profile.about.map((paragraph, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: 0.12 + i * 0.12, duration: 0.5 }}
                    className="flex gap-3 font-mono text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="select-none pt-0.5 text-term-green/30 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{paragraph}</span>
                  </motion.p>
                ))}
              </div>
            </motion.div>

            {/* Currently */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="terminal-panel rounded-md p-5"
            >
              <p className="mb-3 font-mono text-xs text-muted-foreground">
                <span className="text-term-green">$</span> cat currently.yml
              </p>
              <ul className="space-y-2 font-mono text-sm">
                {currently.map((c) => (
                  <li key={c.key} className="flex flex-wrap items-baseline gap-2">
                    <span className={c.tone}>{c.key}:</span>
                    <span className="text-muted-foreground">{c.value}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-term-green/12 pt-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  daily drivers
                </span>
                {focusIcons.map((icon) => (
                  <span
                    key={icon}
                    className="flex size-7 items-center justify-center border border-term-green/15 bg-background/50 text-term-green/70 transition-colors hover:border-term-green/50 hover:text-term-green"
                  >
                    <SkillIcon name={icon} className="size-3.5" />
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Principles */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="terminal-panel rounded-md p-5"
            >
              <p className="mb-3 font-mono text-xs text-muted-foreground">
                <span className="text-term-green">$</span> cat .principles
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {principles.map((p) => (
                  <li
                    key={p}
                    className="flex gap-2 font-mono text-xs leading-relaxed text-muted-foreground"
                  >
                    <span className="shrink-0 text-term-green">▸</span>
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {stats.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="group border border-term-green/15 bg-term-green/[0.02] p-3 text-center transition-colors hover:border-term-green/50"
                >
                  <Icon className="mx-auto mb-2 size-4 text-term-green/60 transition-colors group-hover:text-term-green" />
                  <p className="font-mono text-lg font-bold text-term-green">
                    {value}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {label}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.24 }}
            >
              <Link
                href="#contact"
                data-cursor-label="say hello"
                className="group relative inline-flex items-center gap-2 overflow-hidden border border-term-green px-6 py-3 font-mono text-sm uppercase tracking-wider text-term-green transition-colors hover:text-background"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-term-green transition-transform duration-300 ease-out group-hover:scale-x-100" />
                <span className="relative z-10">./say-hello</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
