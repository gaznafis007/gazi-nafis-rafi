"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/providers/motion-provider";

type CursorMode = "default" | "pointer" | "text" | "hidden";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="pointer"]';

const TRAIL_LENGTH = 7;

/**
 * Terminal-flavoured pointer: a glowing caret dot, a slowly rotating scanner
 * ring with an orbiting satellite, and a decaying trail. Hovering a control
 * snaps the ring into a bracketed target box with the action label underneath.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<Array<HTMLDivElement | null>>([]);

  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");

  // Everything the RAF loop touches lives in refs so it never re-renders.
  const target = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const trail = useRef(
    Array.from({ length: TRAIL_LENGTH }, () => ({ x: 0, y: 0 }))
  );
  const hovered = useRef<HTMLElement | null>(null);
  const pressed = useRef(false);
  const modeRef = useRef<CursorMode>("default");

  const applyMode = (next: CursorMode) => {
    modeRef.current = next;
    setMode(next);
  };

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || reducedMotion) {
      setEnabled(false);
      document.body.classList.remove("custom-cursor-active");
      return;
    }

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    return () => {
      document.body.classList.remove("custom-cursor-active");
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let frame = 0;

    const onMove = (e: PointerEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;

      const el = (e.target as HTMLElement)?.closest?.(INTERACTIVE_SELECTOR) as
        | HTMLElement
        | null;

      if (el === hovered.current) return;
      hovered.current = el;

      if (!el) {
        applyMode("default");
        setLabel("");
        return;
      }

      const tag = el.tagName.toLowerCase();
      if (tag === "input" || tag === "textarea") {
        applyMode("text");
        setLabel("");
        return;
      }

      applyMode("pointer");
      setLabel(el.dataset.cursorLabel ?? "");
    };

    const onDown = () => (pressed.current = true);
    const onUp = () => (pressed.current = false);
    const onLeave = () => applyMode("hidden");
    const onEnter = () => applyMode("default");

    const render = () => {
      const t = target.current;

      ring.current.x += (t.x - ring.current.x) * 0.16;
      ring.current.y += (t.y - ring.current.y) * 0.16;

      // Each trail node chases the one in front of it.
      let prev = ring.current;
      for (let i = 0; i < trail.current.length; i++) {
        const node = trail.current[i];
        node.x += (prev.x - node.x) * 0.3;
        node.y += (prev.y - node.y) * 0.3;
        const el = trailRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${node.x}px, ${node.y}px, 0) translate(-50%, -50%)`;
        }
        prev = node;
      }

      const squeeze = pressed.current ? 0.7 : 1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${t.x}px, ${t.y}px, 0) translate(-50%, -50%) scale(${pressed.current ? 1.8 : 1})`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%) scale(${squeeze})`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y + 30}px, 0) translate(-50%, 0)`;
      }

      frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hidden = mode === "hidden";
  const isPointer = mode === "pointer";
  const isText = mode === "text";

  return (
    <div className="pointer-events-none fixed inset-0 z-[10000]" aria-hidden="true">
      {/* Fading trail */}
      {Array.from({ length: TRAIL_LENGTH }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className="absolute left-0 top-0 rounded-full bg-term-green"
          style={{
            width: 5 - i * 0.5,
            height: 5 - i * 0.5,
            opacity: hidden ? 0 : (1 - i / TRAIL_LENGTH) * 0.3,
          }}
        />
      ))}

      {/* Caret dot */}
      <div
        ref={dotRef}
        className="absolute left-0 top-0 size-1.5 rounded-full bg-term-green transition-[opacity,background-color] duration-200"
        style={{
          opacity: hidden || isText ? 0 : 1,
          boxShadow: "0 0 10px var(--term-green), 0 0 22px var(--term-green)",
        }}
      />

      {/* Scanner ring / target box */}
      <div
        ref={ringRef}
        className="absolute left-0 top-0 transition-[width,height,opacity,border-radius,background-color] duration-300 ease-out"
        style={{
          width: isPointer ? 44 : isText ? 3 : 30,
          height: isPointer ? 44 : isText ? 24 : 30,
          opacity: hidden ? 0 : 1,
          background: isText
            ? "var(--term-green)"
            : isPointer
              ? "oklch(0.84 0.15 195 / 0.05)"
              : "transparent",
          borderRadius: isPointer ? 3 : isText ? 1 : 999,
        }}
      >
        {/* Idle: two counter-rotating dashed rings + an orbiting satellite */}
        {mode === "default" && (
          <>
            <span className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-term-green/40" />
            <span className="animate-spin-rev absolute inset-[5px] rounded-full border border-term-cyan/20" />
            <span className="animate-spin-slow absolute inset-0">
              <span className="absolute -top-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-term-cyan shadow-[0_0_6px_var(--term-cyan)]" />
            </span>
          </>
        )}

        {/* Hover: bracketed target */}
        {isPointer && (
          <>
            <span className="absolute -left-px -top-px size-2.5 border-l-2 border-t-2 border-term-cyan" />
            <span className="absolute -right-px -top-px size-2.5 border-r-2 border-t-2 border-term-cyan" />
            <span className="absolute -bottom-px -left-px size-2.5 border-b-2 border-l-2 border-term-cyan" />
            <span className="absolute -bottom-px -right-px size-2.5 border-b-2 border-r-2 border-term-cyan" />
            <span className="absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-term-cyan/40" />
            <span className="absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-term-cyan/40" />
          </>
        )}
      </div>

      {/* Contextual action label */}
      <div
        ref={labelRef}
        className="absolute left-0 top-0 whitespace-nowrap border border-term-cyan/40 bg-background/85 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-term-cyan backdrop-blur transition-opacity duration-200"
        style={{ opacity: label && !hidden ? 1 : 0 }}
      >
        {label || "\u00A0"}
      </div>
    </div>
  );
}
