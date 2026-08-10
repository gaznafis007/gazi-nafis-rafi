"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/providers/motion-provider";

const GLYPHS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロ0123456789<>[]{}()/\\|=+-*&^%$#@!?;:";

/** Cell pitch in CSS pixels. Small enough to read as texture, not text. */
const CELL = 14;
const FONT = 11;
/** Frames per second. Stepped mutation looks better than smooth interpolation. */
const FPS = 12;
/** Fraction of the grid that re-rolls its glyph each tick. */
const MUTATION_RATE = 0.045;
/** Alpha is quantised into this many buckets so fillStyle changes stay cheap. */
const BUCKETS = 7;

/**
 * A full-screen field of tiny glyphs that continuously mutate in place.
 *
 * Unlike falling matrix rain, nothing moves vertically: each cell holds a
 * character and periodically re-rolls it, flaring brighter for a moment before
 * decaying back to its resting level. The cursor lights up the cells around it.
 *
 * Rendering is batched by alpha bucket — with ~10k cells on a 1080p viewport,
 * setting `fillStyle` per cell would dominate the frame budget.
 */
export function GlyphMatrix({ opacity = 0.55 }: { opacity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let cols = 0;
    let rows = 0;
    let count = 0;
    let width = 0;
    let height = 0;

    let glyph = new Uint8Array(0);
    let alpha = new Float32Array(0);
    let base = new Float32Array(0);
    /** 0 = green, 1 = cyan, 2 = pale highlight */
    let hue = new Uint8Array(0);

    let frame = 0;
    let last = 0;
    let running = true;
    const interval = 1000 / FPS;

    const pointer = { x: -9999, y: -9999 };
    // Allocated once and emptied per frame; rebuilding these every tick would
    // churn the GC at ~10k entries.
    const buckets: number[][] = Array.from({ length: BUCKETS * 3 }, () => []);

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${FONT}px ui-monospace, "JetBrains Mono", monospace`;
      ctx.textBaseline = "top";

      cols = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      count = cols * rows;

      glyph = new Uint8Array(count);
      alpha = new Float32Array(count);
      base = new Float32Array(count);
      hue = new Uint8Array(count);

      for (let i = 0; i < count; i++) {
        glyph[i] = Math.floor(Math.random() * GLYPHS.length);
        // Most cells rest very dim; a minority sit brighter to give the field
        // some structure instead of uniform noise.
        const r = Math.random();
        base[i] = r < 0.55 ? 0 : r < 0.85 ? 0.16 : 0.34;
        alpha[i] = base[i];
        hue[i] = r > 0.94 ? 1 : 0;
      }
    };

    const step = () => {
      // Re-roll a random slice of the grid and flare those cells.
      const mutations = Math.floor(count * MUTATION_RATE);
      for (let n = 0; n < mutations; n++) {
        const i = Math.floor(Math.random() * count);
        glyph[i] = Math.floor(Math.random() * GLYPHS.length);
        alpha[i] = 0.55 + Math.random() * 0.45;
        hue[i] = Math.random() > 0.9 ? 2 : Math.random() > 0.82 ? 1 : 0;
      }

      // Everything decays back toward its resting level.
      for (let i = 0; i < count; i++) {
        if (alpha[i] > base[i]) {
          alpha[i] -= (alpha[i] - base[i]) * 0.28;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const pcx = pointer.x / CELL;
      const pcy = pointer.y / CELL;
      const radius = 7;
      const radiusSq = radius * radius;

      // Bucket cells by quantised alpha, then draw one bucket at a time.
      for (let b = 0; b < buckets.length; b++) buckets[b].length = 0;

      for (let i = 0; i < count; i++) {
        let a = alpha[i];
        if (a < 0.04) continue;

        const cx = i % cols;
        const cy = (i / cols) | 0;

        // Cursor proximity lift.
        const dx = cx - pcx;
        const dy = cy - pcy;
        const dSq = dx * dx + dy * dy;
        if (dSq < radiusSq) {
          a = Math.min(1, a + (1 - dSq / radiusSq) * 0.7);
        }

        const level = Math.min(BUCKETS - 1, (a * BUCKETS) | 0);
        buckets[hue[i] * BUCKETS + level].push(i);
      }

      for (let h = 0; h < 3; h++) {
        for (let level = 0; level < BUCKETS; level++) {
          const cells = buckets[h * BUCKETS + level];
          if (!cells.length) continue;

          const a = ((level + 0.5) / BUCKETS).toFixed(2);
          ctx.fillStyle =
            h === 0
              ? `rgba(46, 210, 128, ${a})`
              : h === 1
                ? `rgba(52, 224, 224, ${a})`
                : `rgba(205, 255, 226, ${a})`;

          for (let k = 0; k < cells.length; k++) {
            const i = cells[k];
            ctx.fillText(
              GLYPHS[glyph[i]],
              (i % cols) * CELL,
              ((i / cols) | 0) * CELL
            );
          }
        }
      }
    };

    const tick = (time: number) => {
      if (!running) return;
      frame = requestAnimationFrame(tick);
      if (time - last < interval) return;
      last = time;
      step();
      draw();
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const onVisibility = () => {
      running = !document.hidden;
      if (running) {
        last = 0;
        frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
      }
    };

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setup();
        draw();
      }, 200);
    };

    setup();

    if (reducedMotion) {
      draw();
      return;
    }

    frame = requestAnimationFrame(tick);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-20"
      style={{ opacity }}
      aria-hidden="true"
    />
  );
}
