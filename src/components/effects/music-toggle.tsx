"use client";

import { useEffect, useRef } from "react";
import { Pause, Play } from "lucide-react";
import { useMusic, TRACK_NAME } from "@/components/providers/music-provider";
import { useReducedMotion } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

const BARS = 5;

/** Navbar control: play/pause + beat bars synced to playback. */
export function MusicToggle() {
  const { playing, ready, toggle, onAnalyserFrame } = useMusic();
  const reducedMotion = useReducedMotion();
  const barRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    return onAnalyserFrame((data) => {
      for (let i = 0; i < BARS; i++) {
        const el = barRefs.current[i];
        if (!el) continue;
        const bin = Math.floor((i / BARS) * (data.length * 0.6));
        const level = Math.max(0.14, data[bin] / 255);
        el.style.transform = `scaleY(${level.toFixed(3)})`;
      }
    });
  }, [onAnalyserFrame]);

  useEffect(() => {
    if (playing) return;
    for (let i = 0; i < BARS; i++) {
      barRefs.current[i]?.style.setProperty("transform", "scaleY(0.12)");
    }
  }, [playing]);

  return (
    <button
      onClick={() => void toggle()}
      data-cursor-label={playing ? "pause track" : "play track"}
      aria-label={playing ? `Pause ${TRACK_NAME}` : `Play ${TRACK_NAME}`}
      title={TRACK_NAME}
      className={cn(
        "group flex items-center gap-2 border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-colors",
        playing
          ? "border-term-green/40 bg-term-green/[0.06] text-term-green"
          : "border-term-green/20 text-muted-foreground hover:text-term-green",
        !ready && "opacity-70"
      )}
    >
      <span className="flex h-3.5 items-end gap-[2px]">
        {Array.from({ length: BARS }).map((_, i) => (
          <span
            key={i}
            ref={(el) => {
              barRefs.current[i] = el;
            }}
            className={cn(
              "w-[2px] origin-bottom rounded-[1px] transition-colors",
              playing ? "bg-term-green" : "bg-muted-foreground/40"
            )}
            style={{
              height: "100%",
              transform: "scaleY(0.12)",
              willChange: "transform",
              transitionProperty: reducedMotion ? "none" : undefined,
            }}
          />
        ))}
      </span>

      <span className="hidden max-w-[9rem] truncate lg:inline">{TRACK_NAME}</span>

      <span className="text-term-green/70">
        {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
      </span>
    </button>
  );
}
