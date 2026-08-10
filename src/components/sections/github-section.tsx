import Link from "next/link";
import { Github } from "lucide-react";
import { SectionHeading } from "@/components/motion/section-heading";
import { ScrollStage } from "@/components/motion/scroll-stage";
import {
  buildContributionGrid,
  fetchGitHubStats,
  getContributionColor,
} from "@/lib/github";

export async function GithubSection() {
  const stats = await fetchGitHubStats();

  if (!stats) return null;

  const { weeks, months } = buildContributionGrid(stats.contributions);

  const summary = [
    { label: "contributions", value: stats.totalContributions },
    { label: "repositories", value: stats.repositories },
    { label: "followers", value: stats.followers },
  ];

  return (
    <section className="section-padding">
      <div className="container mx-auto px-4">
        <SectionHeading
          command={`git log --author=${stats.username} --stat`}
          title="Commit Activity"
          description="A year of pushes, fixes and late-night refactors."
        />

        <ScrollStage className="mx-auto max-w-4xl">
          <div data-anim className="terminal-panel overflow-hidden rounded-md">
            <div className="flex items-center gap-2 border-b border-term-green/20 bg-term-green/[0.04] px-3 py-2">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-term-red/70" />
                <span className="size-2.5 rounded-full bg-term-amber/70" />
                <span className="size-2.5 rounded-full bg-term-green/70" />
              </div>
              <span className="ml-1 font-mono text-[11px] text-muted-foreground">
                github.com/{stats.username} — contribution graph
              </span>
            </div>

            <div className="p-5">
              {/* Summary counters */}
              <div className="mb-6 grid grid-cols-3 gap-3">
                {summary.map((s) => (
                  <div
                    key={s.label}
                    className="border border-term-green/15 bg-term-green/[0.02] p-3 text-center"
                  >
                    <p className="font-mono text-xl font-bold text-term-green tabular-nums">
                      {s.value}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Contribution grid */}
              <div className="overflow-x-auto pb-2">
                <div className="inline-flex min-w-full flex-col">
                  <div className="mb-1.5 flex gap-1 pl-9 font-mono text-[10px] text-muted-foreground">
                    {months.map((m, i) => (
                      <span key={i} className="min-w-[12px] flex-1 text-center">
                        {m}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-1">
                    <div className="flex flex-col gap-1 pr-2 font-mono text-[10px] text-muted-foreground">
                      {["Mon", "", "Wed", "", "Fri", "", ""].map((d, i) => (
                        <span key={i} className="h-3 leading-3">
                          {d}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-1">
                      {weeks.map((week, wi) => (
                        <div key={wi} className="flex flex-col gap-1">
                          {week.map((day, di) => (
                            <div
                              key={`${wi}-${di}`}
                              className="size-3 rounded-[2px] transition-transform hover:scale-125"
                              style={{
                                backgroundColor: day
                                  ? getContributionColor(day.count)
                                  : "transparent",
                              }}
                              title={
                                day
                                  ? `${day.count} contributions on ${day.date}`
                                  : undefined
                              }
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Legend + link */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  less
                  {[0, 2, 5, 9, 15].map((n) => (
                    <span
                      key={n}
                      className="size-3 rounded-[2px]"
                      style={{ backgroundColor: getContributionColor(n) }}
                    />
                  ))}
                  more
                </div>

                <Link
                  href={`https://github.com/${stats.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="open github"
                  className="inline-flex items-center gap-2 border border-term-green/25 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-term-green hover:text-term-green"
                >
                  <Github className="size-3.5" />
                  view profile
                </Link>
              </div>
            </div>
          </div>
        </ScrollStage>
      </div>
    </section>
  );
}
