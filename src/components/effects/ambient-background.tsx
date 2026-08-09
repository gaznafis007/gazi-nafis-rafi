"use client";

import { useEffect, useRef } from "react";
import { GlyphMatrix } from "@/components/effects/glyph-matrix";
import { useReducedMotion } from "@/components/providers/motion-provider";

/**
 * A mutating glyph field is the backdrop. Everything layered over it — a light
 * wash, a perspective grid floor, a mouse-follow glow and a vignette — exists
 * only to keep foreground copy readable.
 */
export function AmbientBackground() {
  const glowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const el = glowRef.current;
    if (!el) return;

    let frame = 0;
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { ...pos };

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
    };

    const render = () => {
      current.x += (pos.x - current.x) * 0.06;
      current.y += (pos.y - current.y) * 0.06;
      el.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reducedMotion]);

  return (
    <>
      <GlyphMatrix opacity={0.55} />

      <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
        {/* Just enough wash to keep body copy legible over the rain */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/45 to-background/70" />

        {/* Perspective grid floor */}
        <div
          className="absolute inset-x-0 bottom-0 h-[38vh] grid-bg opacity-35"
          style={{
            maskImage:
              "linear-gradient(to top, black 0%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to top, black 0%, transparent 100%)",
            transform: "perspective(420px) rotateX(58deg)",
            transformOrigin: "bottom center",
          }}
        />

        {/* Mouse-follow radial glow */}
        <div
          ref={glowRef}
          className="absolute left-0 top-0 size-[38rem] rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.86 0.24 148 / 0.1) 0%, transparent 65%)",
          }}
        />

        {/* Corner vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 45%, oklch(0.06 0.01 160 / 0.85) 100%)",
          }}
        />
      </div>
    </>
  );
}
