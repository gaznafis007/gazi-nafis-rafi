"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { experiences } from "@/content/experience";
import { cn } from "@/lib/utils";

const TONE_CLASS: Record<string, string> = {
  green: "bg-term-green",
  cyan: "bg-term-cyan",
  amber: "bg-term-amber",
};

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

type Cell = {
  key: string;
  year: number;
  month: number;
  tone: string | null;
  company: string | null;
};

/** Inclusive month index since year 0, so ranges are trivial to compare. */
const toIndex = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

/**
 * GitHub-contributions-style strip of the whole career: one square per month,
 * tinted by whichever role was active.
 */
export function CareerHeatmap() {
  const { cells, years } = useMemo(() => {
    const starts = experiences.map((e) => toIndex(e.start));
    const first = Math.min(...starts);
    const now = new Date();
    const last = now.getFullYear() * 12 + now.getMonth();

    const list: Cell[] = [];
    for (let i = first; i <= last; i++) {
      const year = Math.floor(i / 12);
      const month = i % 12;

      const role = experiences.find((e) => {
        const s = toIndex(e.start);
        const en = e.end ? toIndex(e.end) : last;
        return i >= s && i <= en;
      });

      list.push({
        key: `${year}-${month}`,
        year,
        month,
        tone: role?.tone ?? null,
        company: role?.company ?? null,
      });
    }

    const uniqueYears = Array.from(new Set(list.map((c) => c.year)));
    return { cells: list, years: uniqueYears };
  }, []);

  return (
    <div className="terminal-panel mx-auto mb-10 max-w-3xl rounded-md p-4">
      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="font-mono text-[11px] text-muted-foreground">
          <span className="text-term-green">$</span> git log --since=
          {years[0]}-01 --format=%ad
        </p>
        <div className="ml-auto flex flex-wrap items-center gap-3 font-mono text-[10px] text-muted-foreground">
          {experiences.map((e) => (
            <span key={e.company} className="flex items-center gap-1.5">
              <span className={cn("size-2", TONE_CLASS[e.tone])} />
              {e.company}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-1">
        {years.map((year) => {
          const yearCells = cells.filter((c) => c.year === year);
          return (
            <div key={year} className="shrink-0">
              <div className="flex gap-[3px]">
                {yearCells.map((cell, i) => (
                  <motion.span
                    key={cell.key}
                    initial={{ opacity: 0, scale: 0.4 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: i * 0.012,
                      duration: 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    title={
                      cell.company
                        ? `${MONTHS[cell.month]} ${cell.year} — ${cell.company}`
                        : `${MONTHS[cell.month]} ${cell.year}`
                    }
                    className={cn(
                      "size-3 rounded-[2px] transition-transform hover:scale-125",
                      cell.tone
                        ? `${TONE_CLASS[cell.tone]} opacity-80`
                        : "bg-term-green/10"
                    )}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-center font-mono text-[9px] tracking-widest text-muted-foreground">
                {year}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
