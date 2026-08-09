"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/providers/motion-provider";
import { useMusic } from "@/components/providers/music-provider";
import { profile } from "@/content/profile";

/** Boot progress runs for exactly 1.7 s, then a 0.15 s fade — 1.85 s total. */
const DURATION = 1700;
const EXIT_MS = 150;
const TICK_MS = 32;

const LINES = [
  { at: 0, text: "> booting portfolio.sys", tone: "text-muted-foreground" },
  { at: 180, text: "> mounting /dev/skills ......... ok", tone: "text-term-green" },
  { at: 380, text: "> loading neural_bot.unit01 .... ok", tone: "text-term-green" },
  { at: 580, text: "> establishing uplink .......... ok", tone: "text-term-green" },
  { at: 780, text: "> decrypting identity .......... ok", tone: "text-term-cyan" },
  { at: 980, text: "$ whoami", tone: "text-foreground" },
];

export function BootScreen() {
  const reducedMotion = useReducedMotion();
  const { play } = useMusic();
  const [done, setDone] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setDone(true);
      return;
    }

    if (sessionStorage.getItem("boot-complete")) {
      setDone(true);
      void play();
      return;
    }

    document.body.style.overflow = "hidden";
    const start = performance.now();
    let exitTimer = 0;

    const id = window.setInterval(() => {
      const t = performance.now() - start;

      if (t >= DURATION) {
        setElapsed(DURATION);
        sessionStorage.setItem("boot-complete", "1");
        void play();
        window.clearInterval(id);
        exitTimer = window.setTimeout(() => setDone(true), EXIT_MS);
        return;
      }

      setElapsed(t);
    }, TICK_MS);

    return () => {
      window.clearInterval(id);
      window.clearTimeout(exitTimer);
      document.body.style.overflow = "";
    };
  }, [reducedMotion, play]);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  const progressPct = Math.min(100, Math.round((elapsed / DURATION) * 100));
  const progressWidth = Math.min(100, (elapsed / DURATION) * 100);
  const visible = LINES.filter((l) => elapsed >= l.at);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="boot"
          exit={{ opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: EXIT_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
          onPointerDown={() => void play()}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background"
          role="progressbar"
          aria-label="Loading portfolio"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-25" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,oklch(0.06_0.01_160/0.9)_100%)]" />

          <div className="relative w-full max-w-md px-6 font-mono text-xs sm:text-sm">
            <div className="mb-6 flex items-center gap-2 text-term-green">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-term-green opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-term-green" />
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em]">
                system init
              </span>
            </div>

            <div className="min-h-[7.5rem] space-y-1.5">
              {visible.map((line) => (
                <motion.p
                  key={line.text}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.12 }}
                  className={line.tone}
                >
                  {line.text}
                </motion.p>
              ))}

              {elapsed >= 1100 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="pt-2 text-lg font-bold text-term-green text-glow sm:text-xl"
                >
                  {profile.name.toUpperCase()}
                  <span className="ml-1 inline-block h-[1em] w-[0.5ch] animate-blink bg-term-green align-middle" />
                </motion.p>
              )}
            </div>

            <div className="mt-6">
              <div className="mb-1.5 flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
                <span>loading</span>
                <span className="tabular-nums text-term-cyan">{progressPct}%</span>
              </div>
              <div className="h-1 w-full overflow-hidden bg-term-green/10">
                <div
                  className="h-full bg-gradient-to-r from-term-green to-term-cyan shadow-[0_0_10px_var(--term-green)]"
                  style={{ width: `${progressWidth}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
