"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { GlitchText } from "@/components/motion/glitch-text";
import { Marquee } from "@/components/motion/marquee";
import { navItems, profile } from "@/content/profile";

const socials = [
  {
    icon: Github,
    href: profile.github,
    label: "GitHub",
    cmd: "curl github/gaznafis007",
  },
  {
    icon: Linkedin,
    href: profile.linkedin,
    label: "LinkedIn",
    cmd: "open linkedin://nafis",
  },
  {
    icon: Mail,
    href: `mailto:${profile.email}`,
    label: "Email",
    cmd: "mail -s 'hello'",
  },
];

const marqueeItems = [
  "thanks for scrolling",
  "let's build something",
  "open to work",
  "ship fast, break little",
  "0 unhandled rejections",
];

/** Time the visitor has spent on the page, formatted as mm:ss. */
function useSessionUptime() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

/** Local wall clock in the author's timezone. */
function useLocalClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
      );

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export function Footer() {
  const year = new Date().getFullYear();
  const uptime = useSessionUptime();
  const clock = useLocalClock();

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden border-t border-term-green/15">
      {/* Ticker strip */}
      <div className="border-b border-term-green/10 bg-term-green/[0.03] py-2.5">
        <Marquee items={marqueeItems} className="opacity-45" speed={38} />
      </div>

      <div className="container mx-auto px-4 py-14">
        {/* Oversized wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <p className="mb-2 font-mono text-xs text-muted-foreground">
            <span className="text-term-green">nafis</span>
            <span className="text-muted-foreground">@</span>
            <span className="text-term-cyan">dev</span>
            <span className="text-muted-foreground">:~$</span>{" "}
            <span className="text-foreground">exit</span>
            <span className="ml-1 inline-block h-3 w-1.5 animate-blink bg-term-green align-middle" />
          </p>

          <h2 className="glitch-hover cursor-default select-none font-mono text-[9.5vw] font-bold leading-[0.85] tracking-tighter text-term-green/[0.14] transition-colors duration-500 hover:text-term-green/25 sm:text-[8.5vw] lg:text-[7vw]">
            <GlitchText
              text="GAZI NAFIS RAFI"
              scrambleOnMount={false}
              className="text-glitch"
            />
          </h2>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-3">
          {/* Colophon */}
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-term-cyan">
              colophon
            </p>
            <p className="max-w-xs font-mono text-xs leading-relaxed text-muted-foreground">
              <span className="text-term-green-dim">{"// "}</span>
              Next.js 16 · React Three Fiber · GSAP · Tailwind v4. Hand-built,
              no page builders, far too much coffee.
            </p>

            <dl className="mt-4 space-y-1 font-mono text-[11px]">
              <div className="flex gap-3">
                <dt className="w-20 text-muted-foreground">session</dt>
                <dd className="text-term-green tabular-nums">{uptime}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 text-muted-foreground">local time</dt>
                <dd className="text-term-cyan tabular-nums">
                  {clock ?? "--:--:--"} <span className="text-muted-foreground">GMT+6</span>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 text-muted-foreground">location</dt>
                <dd className="text-foreground">{profile.location}</dd>
              </div>
            </dl>
          </div>

          {/* Navigation as commands */}
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-term-cyan">
              navigation
            </p>
            <ul className="space-y-1.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    data-cursor-label={item.cmd}
                    className="group flex items-baseline gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-term-green"
                  >
                    <span className="text-term-green/40 transition-transform duration-200 group-hover:translate-x-0.5">
                      ›
                    </span>
                    <span>{item.name}</span>
                    <span className="ml-auto hidden text-[10px] text-term-green-dim opacity-0 transition-opacity group-hover:opacity-100 sm:inline">
                      {item.cmd}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Channels */}
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-term-cyan">
              channels
            </p>
            <ul className="space-y-2">
              {socials.map(({ icon: Icon, href, label, cmd }) => (
                <li key={label}>
                  <Link
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    data-cursor-label={label.toLowerCase()}
                    className="group flex items-center gap-3 border border-term-green/15 px-3 py-2 transition-all hover:border-term-green/60 hover:bg-term-green/[0.06]"
                  >
                    <Icon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-term-green" />
                    <span className="min-w-0">
                      <span className="block font-mono text-xs text-foreground transition-colors group-hover:text-term-green">
                        {label}
                      </span>
                      <span className="block truncate font-mono text-[10px] text-muted-foreground">
                        $ {cmd}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-term-green/10 pt-6 sm:flex-row">
          <p className="font-mono text-xs text-muted-foreground">
            <span className="text-term-green">$</span> echo &quot;© {year}{" "}
            {profile.name}&quot;
          </p>

          <div className="flex items-center gap-5">
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-term-green opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-term-green" />
              </span>
              all systems operational
            </p>

            <button
              onClick={scrollTop}
              data-cursor-label="back to top"
              aria-label="Back to top"
              className="group flex items-center gap-1.5 border border-term-green/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-all hover:border-term-green hover:text-term-green"
            >
              <ArrowUp className="size-3 transition-transform group-hover:-translate-y-0.5" />
              cd ~
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
