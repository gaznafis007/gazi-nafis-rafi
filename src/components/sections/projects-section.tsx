"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ExternalLink,
  FileCode2,
  FolderOpen,
  Github,
  Search,
} from "lucide-react";
import { SectionHeading } from "@/components/motion/section-heading";
import { ScrollStage } from "@/components/motion/scroll-stage";
import { ProjectPreview } from "@/components/sections/project-preview";
import { SkillIcon, iconKeyForTag } from "@/components/skills/skill-icon";
import { projects } from "@/content/projects";
import { cn } from "@/lib/utils";

const slug = (title: string) => title.toLowerCase().replace(/\s+/g, "-");

/** Stable pseudo file size so the tree looks like a real listing. */
function sizeFor(title: string) {
  let h = 0;
  for (let i = 0; i < title.length; i++) h = (h * 31 + title.charCodeAt(i)) | 0;
  return `${(Math.abs(h) % 90) + 8}.${Math.abs(h) % 10}kb`;
}

export function ProjectsSection() {
  const [current, setCurrent] = useState(0);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"README.md" | "package.json">("README.md");
  const listRef = useRef<HTMLUListElement>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return projects.map((p, i) => ({ project: p, index: i }));
    return projects
      .map((p, i) => ({ project: p, index: i }))
      .filter(
        ({ project }) =>
          project.title.toLowerCase().includes(q) ||
          project.tags.some((t) => t.toLowerCase().includes(q))
      );
  }, [query]);

  const project = projects[current];

  const move = (delta: number) => {
    const positions = filtered.map((f) => f.index);
    if (!positions.length) return;
    const at = positions.indexOf(current);
    const next = positions[(at + delta + positions.length) % positions.length];
    setCurrent(next);
  };

  // Scoped to the file list so it never hijacks page-wide typing.
  const onListKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    if (e.key === "ArrowDown" || e.key === "j") {
      e.preventDefault();
      move(1);
    } else if (e.key === "ArrowUp" || e.key === "k") {
      e.preventDefault();
      move(-1);
    }
  };

  return (
    <section
      id="projects"
      className="section-padding scroll-mt-nav overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          index="04"
          command="ls -la ./builds"
          title="Selected Builds"
          description="Things I've shipped. Pick a file to inspect it."
        />

        <ScrollStage className="mx-auto max-w-6xl">
          <div data-anim className="terminal-panel overflow-hidden rounded-md">
            {/* Title bar */}
            <div className="flex items-center gap-2 border-b border-term-green/20 bg-term-green/[0.04] px-3 py-2">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-term-red/70" />
                <span className="size-2.5 rounded-full bg-term-amber/70" />
                <span className="size-2.5 rounded-full bg-term-green/70" />
              </div>
              <span className="ml-1 font-mono text-[11px] text-muted-foreground">
                ~/builds — {projects.length} entries
              </span>
              <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-widest text-term-green/50 sm:inline">
                {String(current + 1).padStart(2, "0")}/
                {String(projects.length).padStart(2, "0")}
              </span>
            </div>

            <div className="grid md:grid-cols-[minmax(0,260px)_1fr]">
              {/* ---------- Explorer ---------- */}
              <aside className="border-b border-term-green/15 md:border-b-0 md:border-r">
                {/* Filter */}
                <div className="flex items-center gap-2 border-b border-term-green/10 px-3 py-2">
                  <Search className="size-3 shrink-0 text-term-green/50" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="filter builds…"
                    spellCheck={false}
                    aria-label="Filter projects"
                    className="w-full bg-transparent font-mono text-[11px] text-foreground outline-none placeholder:text-muted-foreground/50"
                  />
                  {query && (
                    <button
                      onClick={() => setQuery("")}
                      className="font-mono text-[10px] text-muted-foreground hover:text-term-green"
                      aria-label="Clear filter"
                    >
                      esc
                    </button>
                  )}
                </div>

                <div className="p-3">
                  <p className="mb-2 flex items-center gap-2 px-2 font-mono text-[11px] text-muted-foreground">
                    <FolderOpen className="size-3.5 text-term-amber" />
                    builds
                    <span className="ml-auto text-term-green/40">
                      {filtered.length}
                    </span>
                  </p>

                  <ul
                    ref={listRef}
                    tabIndex={0}
                    onKeyDown={onListKeyDown}
                    aria-label="Project files. Use arrow keys to browse."
                    className="space-y-0.5 outline-none focus-visible:ring-1 focus-visible:ring-term-green/40"
                  >
                    {filtered.map(({ project: p, index }) => {
                      const isActive = index === current;
                      return (
                        <li key={p.title}>
                          <button
                            onClick={() => setCurrent(index)}
                            data-cursor-label="open"
                            className={cn(
                              "group flex w-full items-center gap-2 px-2 py-1.5 text-left font-mono text-xs transition-colors",
                              isActive
                                ? "bg-term-green/12 text-term-green"
                                : "text-muted-foreground hover:bg-term-green/[0.06] hover:text-foreground"
                            )}
                          >
                            <FileCode2
                              className={cn(
                                "size-3.5 shrink-0",
                                isActive
                                  ? "text-term-green"
                                  : "text-term-cyan/40"
                              )}
                            />
                            <span className="truncate">
                              {slug(p.title)}.tsx
                            </span>
                            <span className="ml-auto shrink-0 text-[10px] text-muted-foreground/60">
                              {sizeFor(p.title)}
                            </span>
                            {isActive && (
                              <motion.span
                                layoutId="file-marker"
                                className="size-1.5 shrink-0 rounded-full bg-term-green shadow-[0_0_6px_var(--term-green)]"
                              />
                            )}
                          </button>
                        </li>
                      );
                    })}

                    {!filtered.length && (
                      <li className="px-2 py-3 font-mono text-[11px] text-muted-foreground">
                        no matches for “{query}”
                      </li>
                    )}
                  </ul>

                  <p className="mt-3 border-t border-term-green/10 px-2 pt-2 font-mono text-[10px] text-muted-foreground/70">
                    <kbd className="text-term-green/60">↑↓</kbd> or{" "}
                    <kbd className="text-term-green/60">j/k</kbd> to browse
                  </p>
                </div>
              </aside>

              {/* ---------- Inspector ---------- */}
              <div className="relative min-h-[30rem] p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-5"
                  >
                    <ProjectPreview
                      title={project.title}
                      color={project.color}
                      index={current}
                      total={projects.length}
                    />

                    {/* Metadata strip */}
                    <dl className="grid grid-cols-2 gap-px overflow-hidden border border-term-green/12 bg-term-green/[0.06] font-mono text-[11px] sm:grid-cols-4">
                      {[
                        { k: "status", v: "deployed", tone: "text-term-green" },
                        {
                          k: "deps",
                          v: String(project.tags.length),
                          tone: "text-term-cyan",
                        },
                        { k: "type", v: "web app", tone: "text-foreground" },
                        { k: "license", v: "MIT", tone: "text-term-amber" },
                      ].map((m) => (
                        <div key={m.k} className="bg-background/80 px-3 py-2">
                          <dt className="text-[9px] uppercase tracking-widest text-muted-foreground">
                            {m.k}
                          </dt>
                          <dd className={m.tone}>{m.v}</dd>
                        </div>
                      ))}
                    </dl>

                    {/* Editor tabs */}
                    <div className="overflow-hidden rounded-sm border border-term-green/12">
                      <div className="flex border-b border-term-green/10 bg-term-green/[0.03]">
                        {(["README.md", "package.json"] as const).map((t) => {
                          const isActive = tab === t;
                          return (
                            <button
                              key={t}
                              onClick={() => setTab(t)}
                              data-cursor-label="open file"
                              className={cn(
                                "relative px-3 py-2 font-mono text-[11px] transition-colors",
                                isActive
                                  ? "text-term-green"
                                  : "text-muted-foreground hover:text-foreground"
                              )}
                            >
                              {t}
                              {isActive && (
                                <motion.span
                                  layoutId="project-tab"
                                  className="absolute inset-x-0 bottom-0 h-px bg-term-green shadow-[0_0_8px_var(--term-green)]"
                                  transition={{
                                    type: "spring",
                                    stiffness: 380,
                                    damping: 30,
                                  }}
                                />
                              )}
                            </button>
                          );
                        })}
                        <span className="ml-auto px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">
                          {slug(project.title)}
                        </span>
                      </div>

                      <AnimatePresence mode="wait">
                        {tab === "README.md" ? (
                          <motion.div
                            key="readme"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex font-mono text-sm"
                          >
                            <div className="select-none border-r border-term-green/10 bg-term-green/[0.02] px-2 py-3 text-right text-xs leading-relaxed text-term-green/25">
                              {["01", "02", "03"].map((n) => (
                                <div key={n}>{n}</div>
                              ))}
                            </div>
                            <div className="flex-1 px-3 py-3 leading-relaxed">
                              <p className="text-term-green/70"># {project.title}</p>
                              <p className="text-muted-foreground">
                                {project.description}
                              </p>
                              <p className="text-term-green-dim">
                                {"// "}shipped &amp; deployed
                              </p>
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="pkg"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="px-4 py-3 font-mono text-[12px] leading-relaxed"
                          >
                            <p className="text-muted-foreground">{"{"}</p>
                            <p className="pl-4">
                              <span className="text-term-cyan">
                                &quot;name&quot;
                              </span>
                              <span className="text-muted-foreground">: </span>
                              <span className="text-term-amber">
                                &quot;{slug(project.title)}&quot;
                              </span>
                              <span className="text-muted-foreground">,</span>
                            </p>
                            <p className="pl-4">
                              <span className="text-term-cyan">
                                &quot;homepage&quot;
                              </span>
                              <span className="text-muted-foreground">: </span>
                              <span className="text-term-amber">
                                &quot;{project.link.replace(/^https?:\/\//, "")}
                                &quot;
                              </span>
                              <span className="text-muted-foreground">,</span>
                            </p>
                            <p className="pl-4">
                              <span className="text-term-cyan">
                                &quot;dependencies&quot;
                              </span>
                              <span className="text-muted-foreground">: {"{"}</span>
                            </p>

                            <div className="flex flex-wrap gap-1.5 py-2 pl-8">
                              {project.tags.map((tag, i) => (
                                <motion.span
                                  key={tag}
                                  initial={{ opacity: 0, y: 6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{
                                    delay: i * 0.04,
                                    duration: 0.25,
                                  }}
                                  className="group flex items-center gap-1.5 border border-term-green/20 bg-term-green/[0.04] px-2 py-1 text-[11px] text-muted-foreground transition-colors hover:border-term-green/50 hover:text-term-green"
                                >
                                  <SkillIcon
                                    name={iconKeyForTag(tag)}
                                    className="size-3 text-term-green/60 transition-colors group-hover:text-term-green"
                                  />
                                  {tag}
                                </motion.span>
                              ))}
                            </div>

                            <p className="pl-4 text-muted-foreground">{"}"}</p>
                            <p className="text-muted-foreground">{"}"}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-label="live site"
                        className="group relative inline-flex items-center gap-2 overflow-hidden border border-term-green px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-term-green transition-colors hover:text-background"
                      >
                        <span className="absolute inset-0 origin-left scale-x-0 bg-term-green transition-transform duration-300 ease-out group-hover:scale-x-100" />
                        <ExternalLink className="relative z-10 size-3.5" />
                        <span className="relative z-10">run live</span>
                      </Link>

                      <Link
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-label="source"
                        className="inline-flex items-center gap-2 border border-term-green/25 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:border-term-cyan/60 hover:text-term-cyan"
                      >
                        <Github className="size-3.5" />
                        source
                      </Link>

                      <div className="ml-auto flex items-center gap-1.5">
                        <button
                          onClick={() => move(-1)}
                          data-cursor-label="previous"
                          aria-label="Previous project"
                          className="border border-term-green/20 px-2.5 py-2 font-mono text-[11px] text-muted-foreground transition-colors hover:border-term-green hover:text-term-green"
                        >
                          ‹ prev
                        </button>
                        <button
                          onClick={() => move(1)}
                          data-cursor-label="next"
                          aria-label="Next project"
                          className="border border-term-green/20 px-2.5 py-2 font-mono text-[11px] text-muted-foreground transition-colors hover:border-term-green hover:text-term-green"
                        >
                          next ›
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </ScrollStage>
      </div>
    </section>
  );
}
