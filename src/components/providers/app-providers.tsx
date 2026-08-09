"use client";

import { MotionProvider } from "@/components/providers/motion-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { GsapProvider } from "@/components/providers/gsap-provider";
import { MusicProvider } from "@/components/providers/music-provider";
import type { ReactNode } from "react";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <MusicProvider>
        <GsapProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </GsapProvider>
      </MusicProvider>
    </MotionProvider>
  );
}
