"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useLenis } from "lenis/react";
import { Menu, Terminal, X } from "lucide-react";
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

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-term-green/20 bg-background/80 py-2.5 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-4"
        )}
      >
        <div className="container mx-auto flex items-center justify-between gap-4 px-4">
          {/* Logo / prompt */}
          <button
            onClick={() => handleNav("#home")}
            data-cursor-label="home"
            className="group flex shrink-0 items-center gap-2 font-mono text-sm"
          >
            <span className="flex size-7 items-center justify-center border border-term-green/40 bg-term-green/10 text-term-green transition-colors group-hover:bg-term-green/20">
              <Terminal className="size-3.5" />
            </span>
            <span className="hidden text-term-green-dim sm:inline">
              <span className="text-term-green">nafis</span>
              <span className="text-muted-foreground">@</span>
              <span className="text-term-cyan">dev</span>
              <span className="text-muted-foreground">:~$</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.href)}
                  onMouseEnter={() => setHovered(item.id)}
                  onMouseLeave={() => setHovered(null)}
                  data-cursor-label={item.cmd}
                  className={cn(
                    "relative px-3 py-2 font-mono text-xs uppercase tracking-wider transition-colors duration-300",
                    isActive
                      ? "text-term-green"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {/* Sliding highlight follows the hovered item */}
                  {hovered === item.id && (
                    <motion.span
                      layoutId="nav-hover"
                      className="absolute inset-0 -z-10 border border-term-green/25 bg-term-green/[0.07]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">
                    <span
                      className={cn(
                        "mr-1 transition-opacity",
                        isActive ? "opacity-100" : "opacity-0"
                      )}
                    >
                      /
                    </span>
                    {item.name}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-0.5 h-px bg-term-green shadow-[0_0_8px_var(--term-green)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Status readout + CTA */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground lg:flex">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-term-green opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-term-green" />
              </span>
              available
            </div>

            <a
              href={`mailto:${profile.email}`}
              data-cursor-label="send mail"
              className="group relative hidden overflow-hidden border border-term-green/40 px-4 py-2 font-mono text-xs uppercase tracking-wider text-term-green transition-colors hover:text-background sm:inline-flex"
            >
              <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-term-green transition-transform duration-300 ease-out group-hover:scale-x-100" />
              <span className="relative z-10">./contact</span>
            </a>

            <button
              className="text-term-green md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Scroll progress rail */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-term-green/10">
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-term-green to-term-cyan shadow-[0_0_10px_var(--term-green)]"
            style={{ scaleX: progress }}
          />
        </div>
      </motion.header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <nav className="flex h-full flex-col justify-center gap-2 px-8">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: 0.06 * i, duration: 0.4 }}
                  onClick={() => handleNav(item.href)}
                  className="group flex items-baseline gap-3 border-b border-term-green/10 py-4 text-left"
                >
                  <span className="font-mono text-xs text-term-green/50">
                    0{i + 1}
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
                  <span className="ml-auto font-mono text-[10px] text-muted-foreground">
                    {item.cmd}
                  </span>
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
