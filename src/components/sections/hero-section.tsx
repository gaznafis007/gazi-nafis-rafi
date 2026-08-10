"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, Download, Github, Linkedin, Terminal } from "lucide-react";
import { GlitchText } from "@/components/motion/glitch-text";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { Marquee } from "@/components/motion/marquee";
import { HeroTerminal } from "@/components/sections/hero-terminal";
import { BotSceneLazy } from "@/components/three/scene-loaders";
import { Prompt } from "@/components/ui/terminal-window";
import { useTypewriter } from "@/hooks/use-typewriter";
import { profile } from "@/content/profile";

const ROLES = [
  "Software Engineer",
  "Fullstack Developer",
  "Problem Solver",
  "Agentic Developer",
];

const marqueeItems = [
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "PostgreSQL",
  "Redis",
  "Supabase",
  "LangChain",
  "Three.js",
  "Claude Code",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function HeroSection() {
  const { text } = useTypewriter(ROLES);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
          {/* ---------- Left: copy ---------- */}
          <motion.div
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.12, delayChildren: 0.15 }}
          >
            {/* Status chip */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2 border border-term-green/30 bg-term-green/[0.06] px-3 py-1.5"
            >
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-term-green opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-term-green" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-term-green">
                system online — open to work
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 font-mono text-sm text-muted-foreground"
            >
              <Prompt path="~/portfolio" />
              <span className="text-foreground">whoami</span>
            </motion.p>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              <GlitchText
                text={profile.name}
                className="gradient-text text-glitch"
              />
            </motion.h1>

            {/* Typing role */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 flex min-h-[2rem] items-center font-mono text-lg text-term-cyan sm:text-xl md:text-2xl"
            >
              <span className="mr-2 text-term-green">&gt;</span>
              <span className="text-glow-cyan">{text}</span>
              <span className="ml-0.5 inline-block h-[1.1em] w-[0.55ch] animate-blink bg-term-cyan align-middle" />
            </motion.div>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl font-mono text-sm leading-relaxed text-muted-foreground sm:text-base"
            >
              <span className="text-term-green-dim">{"// "}</span>
              {profile.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <MagneticButton>
                <Link
                  href="#projects"
                  data-cursor-label="view builds"
                  className="group relative inline-flex items-center gap-2 overflow-hidden border border-term-green bg-term-green/10 px-6 py-3 font-mono text-sm uppercase tracking-wider text-term-green transition-colors hover:text-background"
                >
                  <span className="absolute inset-0 origin-left scale-x-0 bg-term-green transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  <Terminal className="relative z-10 size-4" />
                  <span className="relative z-10">./view-projects</span>
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="download cv"
                  className="group inline-flex items-center gap-2 border border-term-green/25 px-6 py-3 font-mono text-sm uppercase tracking-wider text-muted-foreground transition-all hover:border-term-cyan/60 hover:text-term-cyan"
                >
                  <Download className="size-4 transition-transform group-hover:translate-y-0.5" />
                  resume
                </Link>
              </MagneticButton>

              <div className="flex items-center gap-2">
                {[
                  { icon: Github, href: profile.github, label: "github" },
                  { icon: Linkedin, href: profile.linkedin, label: "linkedin" },
                ].map(({ icon: Icon, href, label }) => (
                  <MagneticButton key={label} strength={0.4}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      data-cursor-label={label}
                      className="flex size-11 items-center justify-center border border-term-green/25 text-muted-foreground transition-all hover:border-term-green hover:bg-term-green/10 hover:text-term-green"
                    >
                      <Icon className="size-4" />
                    </a>
                  </MagneticButton>
                ))}
              </div>
            </motion.div>

            {/* Interactive shell */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 max-w-xl"
            >
              <HeroTerminal />
            </motion.div>
          </motion.div>

          {/* ---------- Right: 3D bot ---------- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-first mx-auto w-full max-w-md lg:order-last"
          >
            <div className="relative aspect-square w-full">
              {/* Glow pad behind the bot, stands in for postprocessing bloom */}
              <div
                className="pointer-events-none absolute inset-8 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.86 0.24 148 / 0.16) 0%, transparent 70%)",
                }}
                aria-hidden="true"
              />
              <BotSceneLazy />
            </div>

            {/* HUD frame around the bot */}
            <div className="pointer-events-none absolute inset-0">
              <span className="absolute left-0 top-0 size-8 border-l-2 border-t-2 border-term-green/40" />
              <span className="absolute right-0 top-0 size-8 border-r-2 border-t-2 border-term-green/40" />
              <span className="absolute bottom-0 left-0 size-8 border-b-2 border-l-2 border-term-green/40" />
              <span className="absolute bottom-0 right-0 size-8 border-b-2 border-r-2 border-term-green/40" />

              <span className="absolute -left-2 top-1/2 hidden -translate-y-1/2 -rotate-90 font-mono text-[10px] uppercase tracking-[0.3em] text-term-green/40 sm:block">
                unit-01
              </span>
              <span className="absolute bottom-3 right-3 font-mono text-[10px] uppercase tracking-widest text-term-cyan/50">
                click to poke
              </span>
            </div>
          </motion.div>
        </div>

        {/* Tech marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-16 border-y border-term-green/15 py-4"
        >
          <Marquee items={marqueeItems} className="opacity-60" />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-term-green md:flex"
        aria-label="Scroll to about section"
      >
        scroll
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="size-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
