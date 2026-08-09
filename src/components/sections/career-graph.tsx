"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { experiences } from "@/content/experience";
import { useReducedMotion } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

const TONE: Record<string, string> = {
  green: "var(--term-green)",
  cyan: "var(--term-cyan)",
  amber: "var(--term-amber)",
};

const W = 760;
const H = 210;
const PAD_L = 64;
const PAD_R = 700;
const TRUNK_Y = 176;
const LANES = [40, 84, 128];

const toIndex = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

/**
 * The career drawn the way git would draw it: every role forks off `main`,
 * runs for its duration, and merges back — except the current one, which
 * stays open and ends at HEAD.
 */
export function CareerGraph() {
  const reducedMotion = useReducedMotion();
  const [focus, setFocus] = useState<string | null>(null);

  const { branches, ticks } = useMemo(() => {
    const chronological = [...experiences].sort(
      (a, b) => toIndex(a.start) - toIndex(b.start)
    );

    const now = new Date();
    const first = toIndex(chronological[0].start);
    const last = now.getFullYear() * 12 + now.getMonth();
    const span = Math.max(1, last - first);
    const x = (i: number) => PAD_L + ((i - first) / span) * (PAD_R - PAD_L);

    const list = chronological.map((exp, lane) => {
      const startIdx = toIndex(exp.start);
      const open = exp.end === null;
      const endIdx = open ? last : toIndex(exp.end!);

      const x0 = x(startIdx);
      const x1 = open ? PAD_R : x(endIdx);
      const y = LANES[lane % LANES.length];
      const r = Math.min(28, Math.max(10, (x1 - x0) / 2));

      const fork = `M ${x0} ${TRUNK_Y} C ${x0 + r * 0.7} ${TRUNK_Y}, ${x0} ${y}, ${x0 + r} ${y}`;
      const run = ` L ${open ? x1 : x1 - r} ${y}`;
      const merge = open
        ? ""
        : ` C ${x1} ${y}, ${x1 - r * 0.7} ${TRUNK_Y}, ${x1} ${TRUNK_Y}`;

      return { exp, open, x0, x1, y, r, d: fork + run + merge };
    });

    // A tick for every January inside the range, plus the very first month.
    const tickList: { x: number; label: string }[] = [];
    for (let i = first; i <= last; i++) {
      if (i % 12 === 0 || i === first) {
        tickList.push({ x: x(i), label: String(Math.floor(i / 12)) });
      }
    }

    return { branches: list, ticks: tickList };
  }, []);

  return (
    <div className="terminal-panel mx-auto mb-10 max-w-3xl rounded-md p-4">
      <p className="mb-1 font-mono text-[11px] text-muted-foreground">
        <span className="text-term-green">$</span> git log --graph --all
        --date-order
      </p>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full min-w-[620px]"
          role="img"
          aria-label="Career history drawn as a git branch graph"
        >
          {/* Year ticks */}
          {ticks.map((t) => (
            <g key={t.label} className="text-muted-foreground">
              <line
                x1={t.x}
                y1={TRUNK_Y - 6}
                x2={t.x}
                y2={TRUNK_Y + 6}
                stroke="currentColor"
                strokeOpacity={0.3}
              />
              <text
                x={t.x}
                y={TRUNK_Y + 22}
                textAnchor="middle"
                className="fill-current font-mono"
                fontSize={10}
                opacity={0.55}
              >
                {t.label}
              </text>
            </g>
          ))}

          {/* main trunk */}
          <line
            x1={PAD_L - 34}
            y1={TRUNK_Y}
            x2={PAD_R + 26}
            y2={TRUNK_Y}
            stroke="var(--term-green)"
            strokeOpacity={0.3}
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />
          <text
            x={PAD_L - 40}
            y={TRUNK_Y + 4}
            textAnchor="end"
            className="fill-current font-mono text-term-green"
            fontSize={10}
            opacity={0.7}
          >
            main
          </text>

          {branches.map(({ exp, open, x0, x1, y, r, d }, i) => {
            const color = TONE[exp.tone] ?? TONE.green;
            const dimmed = focus !== null && focus !== exp.company;

            return (
              <g
                key={exp.company}
                onMouseEnter={() => setFocus(exp.company)}
                onMouseLeave={() => setFocus(null)}
                style={{
                  opacity: dimmed ? 0.22 : 1,
                  transition: "opacity 240ms ease",
                }}
              >
                {/* Wide invisible hit area so hovering the lane is easy */}
                <path d={d} stroke="transparent" strokeWidth={22} fill="none" />

                <motion.path
                  d={d}
                  fill="none"
                  stroke={color}
                  strokeWidth={2}
                  strokeLinecap="round"
                  initial={reducedMotion ? undefined : { pathLength: 0 }}
                  whileInView={reducedMotion ? undefined : { pathLength: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 1.1,
                    delay: 0.15 + i * 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ filter: `drop-shadow(0 0 5px ${color}66)` }}
                />

                {/* Fork + merge points on the trunk */}
                <circle cx={x0} cy={TRUNK_Y} r={3.5} fill={color} />
                {!open && <circle cx={x1} cy={TRUNK_Y} r={3.5} fill={color} />}

                {/* Commit node on the lane */}
                <circle
                  cx={x0 + r}
                  cy={y}
                  r={4.5}
                  fill="var(--background)"
                  stroke={color}
                  strokeWidth={2}
                />

                {open && (
                  <>
                    <motion.circle
                      cx={x1}
                      cy={y}
                      r={5}
                      fill={color}
                      animate={
                        reducedMotion
                          ? undefined
                          : { opacity: [1, 0.35, 1], r: [5, 6.5, 5] }
                      }
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <text
                      x={x1 + 12}
                      y={y + 4}
                      className="fill-current font-mono text-term-green"
                      fontSize={10}
                    >
                      HEAD
                    </text>
                  </>
                )}

                {/* Branch label above the lane */}
                <text
                  x={x0 + r + 8}
                  y={y - 10}
                  className="fill-current font-mono"
                  fontSize={11}
                  fill={color}
                >
                  {exp.branch}
                </text>
                <text
                  x={x0 + r + 8}
                  y={y + 16}
                  className="fill-current font-mono text-muted-foreground"
                  fontSize={9.5}
                  opacity={0.8}
                >
                  {exp.company} · {exp.duration}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-term-green/10 pt-2.5 font-mono text-[10px] text-muted-foreground">
        {experiences.map((e) => (
          <button
            key={e.company}
            onMouseEnter={() => setFocus(e.company)}
            onMouseLeave={() => setFocus(null)}
            className={cn(
              "flex items-center gap-1.5 transition-colors",
              focus === e.company ? "text-foreground" : "hover:text-foreground"
            )}
          >
            <span
              className="size-2 rounded-full"
              style={{ background: TONE[e.tone] }}
            />
            {e.branch}
          </button>
        ))}
        <span className="ml-auto">
          {branches.length} branches · {experiences.length} merged commits
        </span>
      </div>
    </div>
  );
}
