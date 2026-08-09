"use client";

import { MotionProvider } from "@/components/providers/motion-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { GsapProvider } from "@/components/providers/gsap-provider";
import type { ReactNode } from "react";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <GsapProvider>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </GsapProvider>
    </MotionProvider>
  );
}
