"use client";

import dynamic from "next/dynamic";

/**
 * Three.js is heavy and useless on the server, so both scenes are client-only
 * and code-split. The fallbacks are the same CSS stand-ins used when WebGL is
 * unavailable, which keeps the layout stable while the chunk downloads.
 */

export const BotSceneLazy = dynamic(
  () => import("@/components/three/bot-scene").then((m) => m.BotScene),
  {
    ssr: false,
    loading: () => <SceneSkeleton label="booting unit-01" />,
  }
);

export const SkillsSceneLazy = dynamic(
  () => import("@/components/three/skills-scene").then((m) => m.SkillsScene),
  {
    ssr: false,
    loading: () => <SceneSkeleton label="mapping stack graph" />,
  }
);

function SceneSkeleton({ label }: { label: string }) {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-3"
      aria-hidden="true"
    >
      <div className="size-16 animate-spin rounded-full border border-term-green/20 border-t-term-green/80" />
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-term-green/50">
        {label}
      </p>
    </div>
  );
}
