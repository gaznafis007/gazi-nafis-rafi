"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useLenis } from "lenis/react";
import { Github, Linkedin, Menu, Terminal, X } from "lucide-react";
import { navItems, profile } from "@/content/profile";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [hovered, setHovered] = useState<string | null>(null);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll();
  // Driven straight off the motion value so scrolling never re-renders the nav.
  const progress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 40,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: the section closest to the top third of the viewport wins.
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape closes the mobile sheet.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector<HTMLElement>(href);
    if (!el) return;

    if (lenis) {
      lenis.scrollTo(el, { offset: -80, duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // The prompt doubles as a breadcrumb for the section you're reading.
  const currentPath = active === "home" ? "~" : `~/${active}`;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3"
      >
        <div
          className={cn(
            "container mx-auto flex items-center justify-between gap-4 rounded-md px-3 transition-all duration-500 sm:px-4",
            scrolled
              ? "border border-term-green/20 bg-background/75 py-2 shadow-[0_8px_40px_oklch(0.02_0.01_160/0.55)] backdrop-blur-xl"
              : "border border-transparent py-3"
          )}
        >
          {/* Logo + live path */}
          <button
            onClick={() => handleNav("#home")}
            data-cursor-label="home"
            className="group flex shrink-0 items-center gap-2 font-mono text-sm"
          >
            <span className="relative flex size-7 items-center justify-center border border-term-green/40 bg-term-green/10 text-term-green transition-colors group-hover:bg-term-green/20">
              <Terminal className="size-3.5" />
              <span className="absolute -inset-px animate-pulse border border-term-green/20" />
            </span>
            <span className="hidden items-baseline text-term-green-dim sm:flex">
              <span className="text-term-green">nafis</span>
              <span className="text-muted-foreground">@</span>
              <span className="text-term-cyan">dev</span>
              <span className="text-muted-foreground">:</span>
              {/* Path swaps as you scroll through sections */}
              <span className="relative inline-block min-w-[6.5ch] text-term-amber">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={currentPath}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="inline-block"
                  >
                    {currentPath}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="text-muted-foreground">$</span>
              <span className="ml-1 inline-block h-3 w-1.5 animate-blink bg-term-green" />
            </span>
          </button>

          {/* Desktop nav */}
          <nav
            className="hidden items-center gap-0.5 md:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {navItems.map((item, i) => {
              const isActive = active === item.id;
              const isHovered = hovered === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.href)}
                  onMouseEnter={() => setHovered(item.id)}
                  data-cursor-label={item.cmd}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative px-3 py-2 font-mono text-xs uppercase tracking-wider transition-colors duration-300",
                    isActive
                      ? "text-term-green"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="nav-hover"
                      className="absolute inset-0 -z-10 rounded-sm bg-term-green/[0.08]"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}

                  <span className="relative flex items-baseline gap-1.5">
                    <span
                      className={cn(
                        "text-[9px] tabular-nums transition-colors",
                        isActive ? "text-term-green/70" : "text-term-green/25"
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.name}
                  </span>

                  {/* Bracket pair marks the active section */}
                  {isActive && (
                    <>
                      <motion.span
                        layoutId="nav-bracket-l"
                        className="absolute left-0 top-1/2 -translate-y-1/2 text-term-green"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      >
                        [
                      </motion.span>
                      <motion.span
                        layoutId="nav-bracket-r"
                        className="absolute right-0 top-1/2 -translate-y-1/2 text-term-green"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      >
                        ]
                      </motion.span>
                    </>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Status + CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-2 border border-term-green/20 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-term-green/80 lg:flex">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-term-green opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-term-green" />
              </span>
              open to work
            </span>

            <a
              href={`mailto:${profile.email}`}
              data-cursor-label="send mail"
              className="group relative hidden overflow-hidden border border-term-green/40 px-4 py-2 font-mono text-xs uppercase tracking-wider text-term-green transition-colors hover:text-background sm:inline-flex"
            >
              <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-term-green transition-transform duration-300 ease-out group-hover:scale-x-100" />
              <span className="relative z-10">./contact</span>
            </a>

            <button
              className="flex size-9 items-center justify-center border border-term-green/25 text-term-green transition-colors hover:bg-term-green/10 md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          {/* Read progress hairline */}
          <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden rounded-b-md bg-term-green/10">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-term-green to-term-cyan shadow-[0_0_10px_var(--term-green)]"
              style={{ scaleX: progress }}
            />
          </div>
        </div>
      </motion.header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/96 backdrop-blur-xl md:hidden"
          >
            <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />

            <div className="relative flex h-full flex-col px-7 pb-8 pt-24">
              <p className="mb-6 font-mono text-[11px] text-muted-foreground">
                <span className="text-term-green">nafis@dev</span>
                <span className="text-muted-foreground">:~$</span> ls
                ./sections
              </p>

              <nav className="flex flex-col">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ delay: 0.05 * i, duration: 0.35 }}
                    onClick={() => handleNav(item.href)}
                    className="group flex items-baseline gap-3 border-b border-term-green/10 py-4 text-left"
                  >
                    <span className="font-mono text-xs text-term-green/45 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-2xl lowercase transition-colors",
                        active === item.id
                          ? "text-term-green text-glow"
                          : "text-foreground group-hover:text-term-green"
                      )}
                    >
                      {item.name}
                    </span>
                    {active === item.id && (
                      <span className="size-1.5 self-center rounded-full bg-term-green shadow-[0_0_8px_var(--term-green)]" />
                    )}
                    <span className="ml-auto font-mono text-[10px] text-muted-foreground">
                      {item.cmd}
                    </span>
                  </motion.button>
                ))}
              </nav>

              <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                <div className="flex gap-2">
                  {[
                    { icon: Github, href: profile.github, label: "GitHub" },
                    { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
                  ].map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex size-10 items-center justify-center border border-term-green/25 text-muted-foreground transition-colors hover:border-term-green hover:text-term-green"
                    >
                      <Icon className="size-4" />
                    </a>
                  ))}
                </div>

                <a
                  href={`mailto:${profile.email}`}
                  className="border border-term-green px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-term-green"
                >
                  ./contact
                </a>
              </div>

              <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                press esc to close
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
