"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { useReducedMotion } from "@/components/providers/motion-provider";
import { experiences } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { cn } from "@/lib/utils";

type Line = {
  id: number;
  kind: "input" | "out" | "ok" | "warn" | "dim" | "link";
  text: string;
  href?: string;
};

const BOOT: Array<Omit<Line, "id">> = [
  { kind: "dim", text: "portfolio.sh v2.0 — type `help` for commands" },
  { kind: "ok", text: "✓ node v22.x · next 16.3 · ai agents online" },
];

let lineId = 0;
const mkLine = (line: Omit<Line, "id">): Line => ({ ...line, id: lineId++ });

export function HeroTerminal() {
  const reducedMotion = useReducedMotion();
  const [lines, setLines] = useState<Line[]>(() => BOOT.map(mkLine));
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [busy, setBusy] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const print = useCallback((next: Array<Omit<Line, "id">>) => {
    setLines((prev) => [...prev, ...next.map(mkLine)]);
  }, []);

  const commands = useMemo(() => {
    const featured = skills.filter((s) => s.featured).map((s) => s.name);

    const registry: Record<
      string,
      { help: string; run: (args: string[]) => Array<Omit<Line, "id">> }
    > = {
      help: {
        help: "list every command",
        run: () => [
          { kind: "dim", text: "available commands:" },
          ...Object.entries(registry).map(([name, def]) => ({
            kind: "out" as const,
            text: `  ${name.padEnd(11)} ${def.help}`,
          })),
          { kind: "dim", text: "tip: ↑/↓ for history, Tab to autocomplete" },
        ],
      },
      whoami: {
        help: "who is behind the keyboard",
        run: () => [
          { kind: "ok", text: profile.name },
          { kind: "out", text: `${profile.title} · ${profile.location}` },
          { kind: "dim", text: profile.tagline },
        ],
      },
      about: {
        help: "the longer version",
        run: () => profile.about.map((p) => ({ kind: "out" as const, text: p })),
      },
      skills: {
        help: "core stack, grouped",
        run: () => [
          { kind: "dim", text: `${featured.length} core modules loaded` },
          { kind: "ok", text: featured.join("  ·  ") },
          { kind: "dim", text: "run `open skills` for the full map" },
        ],
      },
      stack: {
        help: "alias of skills",
        run: () => registry.skills.run([]),
      },
      projects: {
        help: "things I have shipped",
        run: () =>
          projects.slice(0, 5).map((p) => ({
            kind: "out" as const,
            text: `▸ ${p.title} — ${p.description.slice(0, 62)}…`,
          })),
      },
      experience: {
        help: "work history, newest first",
        run: () =>
          experiences.map((e) => ({
            kind: "out" as const,
            text: `${e.duration.padEnd(22)} ${e.position} @ ${e.company}`,
          })),
      },
      contact: {
        help: "how to reach me",
        run: () => [
          { kind: "ok", text: `email    ${profile.email}` },
          { kind: "out", text: `phone    ${profile.phone}` },
          { kind: "out", text: `location ${profile.location}` },
          { kind: "link", text: "github   " + profile.github, href: profile.github },
          {
            kind: "link",
            text: "linkedin " + profile.linkedin,
            href: profile.linkedin,
          },
        ],
      },
      resume: {
        help: "open the CV in a new tab",
        run: () => {
          window.open(profile.resumeUrl, "_blank", "noopener,noreferrer");
          return [{ kind: "ok", text: "opening resume.pdf…" }];
        },
      },
      open: {
        help: "jump to a section, e.g. `open projects`",
        run: (args) => {
          const target = args[0];
          const valid = [
            "about",
            "experience",
            "skills",
            "projects",
            "contact",
            "github",
          ];
          if (!target || !valid.includes(target)) {
            return [
              { kind: "warn", text: `usage: open <${valid.join("|")}>` },
            ];
          }
          document
            .getElementById(target)
            ?.scrollIntoView({ behavior: "smooth" });
          return [{ kind: "ok", text: `navigating to #${target}…` }];
        },
      },
      neofetch: {
        help: "system readout",
        run: () => [
          { kind: "ok", text: `${profile.name.toLowerCase().replace(/ /g, "")}@dev` },
          { kind: "dim", text: "─────────────────────────────" },
          { kind: "out", text: `OS       Next.js 16.3 (App Router)` },
          { kind: "out", text: `Shell    TypeScript 5.7` },
          { kind: "out", text: `DE       Tailwind v4 · Motion · GSAP` },
          { kind: "out", text: `GPU      three.js / react-three-fiber` },
          { kind: "out", text: `Uptime   3+ years shipping` },
          { kind: "out", text: `Memory   ${skills.length} technologies loaded` },
        ],
      },
      sudo: {
        help: "nice try",
        run: (args) => [
          {
            kind: "warn",
            text: `${profile.name.split(" ")[1]?.toLowerCase() ?? "user"} is not in the sudoers file. This incident has been reported.`,
          },
          ...(args.length
            ? [{ kind: "dim" as const, text: `(and no, you may not \`${args.join(" ")}\`)` }]
            : []),
        ],
      },
      date: {
        help: "current time",
        run: () => [{ kind: "out", text: new Date().toString() }],
      },
      echo: {
        help: "say something back",
        run: (args) => [{ kind: "out", text: args.join(" ") || "" }],
      },
      clear: {
        help: "wipe the screen",
        run: () => [],
      },
    };

    return registry;
  }, []);

  const commandNames = useMemo(() => Object.keys(commands), [commands]);

  const execute = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      print([{ kind: "input", text: trimmed }]);

      if (!trimmed) return;
      setHistory((h) => [trimmed, ...h].slice(0, 40));

      const [name, ...args] = trimmed.split(/\s+/);
      const cmd = commands[name.toLowerCase()];

      if (name.toLowerCase() === "clear") {
        setLines([]);
        return;
      }

      if (!cmd) {
        print([
          { kind: "warn", text: `command not found: ${name}` },
          { kind: "dim", text: "type `help` to see what is available" },
        ]);
        return;
      }

      setBusy(true);
      // A beat of latency sells the illusion of a real shell.
      window.setTimeout(
        () => {
          print(cmd.run(args));
          setBusy(false);
        },
        reducedMotion ? 0 : 140
      );
    },
    [commands, print, reducedMotion]
  );

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      execute(input);
      setInput("");
      setHistoryIndex(-1);
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(historyIndex + 1, history.length - 1);
      if (next >= 0) {
        setHistoryIndex(next);
        setInput(history[next]);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setInput(next >= 0 ? history[next] : "");
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const match = commandNames.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
      return;
    }

    if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  // Keep the newest output in view without scrolling the page itself.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const toneClass: Record<Line["kind"], string> = {
    input: "text-foreground",
    out: "text-muted-foreground",
    ok: "text-term-green",
    warn: "text-term-amber",
    dim: "text-term-green-dim",
    link: "text-term-cyan",
  };

  return (
    <div
      className="terminal-panel overflow-hidden rounded-md"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-term-green/20 bg-term-green/[0.04] px-3 py-2">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-term-red/70" />
          <span className="size-2.5 rounded-full bg-term-amber/70" />
          <span className="size-2.5 rounded-full bg-term-green/70" />
        </div>
        <span className="ml-1 truncate font-mono text-[11px] text-muted-foreground">
          nafis@dev: ~/portfolio
        </span>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-widest text-term-green/60">
          interactive
        </span>
      </div>

      {/* Output */}
      <div
        ref={scrollRef}
        className="h-56 space-y-1 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed sm:h-64"
      >
        {lines.map((line) =>
          line.kind === "input" ? (
            <p key={line.id} className="text-foreground">
              <Prompt />
              {line.text}
            </p>
          ) : line.kind === "link" && line.href ? (
            <p key={line.id}>
              <a
                href={line.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-term-cyan underline-offset-2 hover:underline"
                onClick={(e) => e.stopPropagation()}
              >
                {line.text}
              </a>
            </p>
          ) : (
            <p
              key={line.id}
              className={cn("whitespace-pre-wrap", toneClass[line.kind])}
            >
              {line.text}
            </p>
          )
        )}

        {busy && (
          <p className="text-term-green-dim">
            <span className="inline-block animate-pulse">▍</span> working…
          </p>
        )}
      </div>

      {/* Input row */}
      <div className="flex items-center gap-1 border-t border-term-green/15 bg-term-green/[0.03] px-4 py-2.5 font-mono text-xs">
        <Prompt />
        <div className="relative flex-1">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal input. Type help for a list of commands."
            className="w-full bg-transparent text-foreground caret-transparent outline-none placeholder:text-muted-foreground/50"
            placeholder="type a command…"
          />
          {/* Block caret positioned after the typed text */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 inline-block h-[1.05em] w-[0.55ch] -translate-y-1/2 animate-blink bg-term-green"
            style={{ left: `${input.length}ch` }}
          />
        </div>
      </div>

      {/* Quick-run chips */}
      <div className="flex flex-wrap gap-1.5 border-t border-term-green/10 px-4 py-2.5">
        {["help", "whoami", "skills", "projects", "neofetch", "sudo rm -rf /"].map(
          (c) => (
            <button
              key={c}
              onClick={(e) => {
                e.stopPropagation();
                execute(c);
                inputRef.current?.focus();
              }}
              data-cursor-label="run"
              className="border border-term-green/20 px-2 py-1 font-mono text-[10px] text-muted-foreground transition-colors hover:border-term-green/60 hover:bg-term-green/10 hover:text-term-green"
            >
              {c}
            </button>
          )
        )}
      </div>
    </div>
  );
}

function Prompt() {
  return (
    <span className="mr-1.5 select-none whitespace-nowrap">
      <span className="text-term-green">nafis</span>
      <span className="text-muted-foreground">@</span>
      <span className="text-term-cyan">dev</span>
      <span className="text-muted-foreground">:</span>
      <span className="text-term-amber">~</span>
      <span className="text-muted-foreground">$ </span>
    </span>
  );
}
