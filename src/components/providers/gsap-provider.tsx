"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useEffect } from "react";

let registered = false;

export function GsapProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger, useGSAP);
      registered = true;
    }
  }, []);

  return <>{children}</>;
}

export { gsap, ScrollTrigger };
