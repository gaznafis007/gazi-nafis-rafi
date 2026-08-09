"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/providers/motion-provider";

type CursorMode = "default" | "pointer" | "text" | "hidden";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="pointer"]';

const TRAIL_LENGTH = 6;

/** Chrome-inspector-style descriptor for the element under the cursor. */
function describe(el: HTMLElement) {
  const tag = el.tagName.toLowerCase();
  const cls = el.classList[0] ? `.${el.classList[0]}` : "";
  return `<${tag}${cls ? ` ${cls}` : ""}>`;
}

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<Array<HTMLDivElement | null>>([]);

  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");
  const [tagName, setTagName] = useState("");

  // Everything the RAF loop touches lives in refs so it never re-renders.
  const target = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const trail = useRef(
    Array.from({ length: TRAIL_LENGTH }, () => ({ x: 0, y: 0 }))
  );
  const hovered = useRef<HTMLElement | null>(null);
  const pressed = useRef(false);
  // Mirrors `mode` so the RAF loop can read it without the effect re-running
  // (and re-binding every listener) on each hover change.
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
        setTagName("");
        return;
      }

      const tag = el.tagName.toLowerCase();
      if (tag === "input" || tag === "textarea") {
        applyMode("text");
        setLabel("");
        setTagName("");
        return;
      }

      applyMode("pointer");
      setLabel(el.dataset.cursorLabel ?? "");
      setTagName(describe(el));
    };

    const onDown = () => (pressed.current = true);
    const onUp = () => (pressed.current = false);
    const onLeave = () => applyMode("hidden");
    const onEnter = () => applyMode("default");

    const render = () => {
      const t = target.current;

      ring.current.x += (t.x - ring.current.x) * 0.18;
      ring.current.y += (t.y - ring.current.y) * 0.18;

      // Each trail node chases the one in front of it.
      let prev = ring.current;
      for (let i = 0; i < trail.current.length; i++) {
        const node = trail.current[i];
        node.x += (prev.x - node.x) * 0.32;
        node.y += (prev.y - node.y) * 0.32;
        const el = trailRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${node.x}px, ${node.y}px, 0) translate(-50%, -50%)`;
        }
        prev = node;
      }

      const squeeze = pressed.current ? 0.72 : 1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${t.x}px, ${t.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%) scale(${squeeze})`;
      }
      if (hudRef.current) {
        hudRef.current.style.transform = `translate3d(${t.x + 18}px, ${t.y + 18}px, 0)`;
        hudRef.current.textContent = `x:${String(Math.round(t.x)).padStart(4, "0")} y:${String(Math.round(t.y)).padStart(4, "0")}`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${ring.current.x + 26}px, ${ring.current.y + 20}px, 0)`;
      }

      // Inspector outline tracks the hovered element, re-measured each frame
      // so it stays glued during smooth scrolling.
      const box = boxRef.current;
      const el = hovered.current;
      if (box) {
        if (el && modeRef.current === "pointer") {
          const r = el.getBoundingClientRect();
          box.style.opacity = "1";
          box.style.transform = `translate3d(${r.left}px, ${r.top}px, 0)`;
          box.style.width = `${r.width}px`;
          box.style.height = `${r.height}px`;
        } else {
          box.style.opacity = "0";
        }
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
      {/* Element inspector outline */}
      <div
        ref={boxRef}
        className="absolute left-0 top-0 border border-dashed border-term-cyan/70 bg-term-cyan/[0.06] opacity-0 transition-opacity duration-150"
      >
        <span className="absolute -top-[18px] left-0 whitespace-nowrap bg-term-cyan px-1.5 py-px font-mono text-[9px] font-medium lowercase text-background">
          {tagName}
        </span>
      </div>

      {/* Fading trail */}
      {Array.from({ length: TRAIL_LENGTH }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className="absolute left-0 top-0 rounded-full bg-term-green"
          style={{
            width: 4 - i * 0.4,
            height: 4 - i * 0.4,
            opacity: hidden ? 0 : (1 - i / TRAIL_LENGTH) * 0.35,
          }}
        />
      ))}

      {/* Core dot */}
      <div
        ref={dotRef}
        className="absolute left-0 top-0 size-1.5 rounded-full bg-term-green transition-opacity duration-200"
        style={{
          opacity: hidden || isText ? 0 : 1,
          boxShadow: "0 0 10px var(--term-green), 0 0 20px var(--term-green)",
        }}
      />

      {/* Reticle */}
      <div
        ref={ringRef}
        className="absolute left-0 top-0 transition-[width,height,opacity,border-radius,background,border-color] duration-300 ease-out"
        style={{
          width: isPointer ? 40 : isText ? 3 : 28,
          height: isPointer ? 40 : isText ? 24 : 28,
          opacity: hidden ? 0 : 1,
          border: isText
            ? "none"
            : `1px solid ${isPointer ? "var(--term-cyan)" : "oklch(0.86 0.24 148 / 0.45)"}`,
          background: isText
            ? "var(--term-green)"
            : isPointer
              ? "oklch(0.84 0.15 195 / 0.06)"
              : "transparent",
          borderRadius: isPointer ? 2 : isText ? 1 : 999,
        }}
      >
        {/* Corner brackets on interactive targets */}
        {isPointer && (
          <>
            <span className="absolute -left-px -top-px size-2 border-l-2 border-t-2 border-term-cyan" />
            <span className="absolute -right-px -top-px size-2 border-r-2 border-t-2 border-term-cyan" />
            <span className="absolute -bottom-px -left-px size-2 border-b-2 border-l-2 border-term-cyan" />
            <span className="absolute -bottom-px -right-px size-2 border-b-2 border-r-2 border-term-cyan" />
          </>
        )}

        {/* Idle crosshair */}
        {mode === "default" && (
          <>
            <span className="absolute left-1/2 top-1/2 h-px w-2 -translate-x-1/2 -translate-y-1/2 bg-term-green/30" />
            <span className="absolute left-1/2 top-1/2 h-2 w-px -translate-x-1/2 -translate-y-1/2 bg-term-green/30" />
          </>
        )}
      </div>

      {/* Coordinate readout */}
      <div
        ref={hudRef}
        className="absolute left-0 top-0 whitespace-nowrap font-mono text-[9px] tabular-nums tracking-wider text-term-green/45 transition-opacity duration-200"
        style={{ opacity: hidden || isPointer ? 0 : 1 }}
      />

      {/* Contextual action label */}
      {label && !hidden && (
        <div
          ref={labelRef}
          className="absolute left-0 top-0 whitespace-nowrap border border-term-cyan/40 bg-background/85 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-term-cyan backdrop-blur"
        >
          {label}
        </div>
      )}
    </div>
  );
}
