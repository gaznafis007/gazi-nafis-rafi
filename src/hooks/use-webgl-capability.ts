"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/components/providers/motion-provider";

/**
 * Decides whether a WebGL canvas should mount. The bar is deliberately low —
 * the 3D scenes are the centerpiece of the page, so anything with a working
 * WebGL context gets them. Weak devices render at a lower pixel ratio instead
 * of being dropped entirely (see `tier`).
 *
 * Reduced motion still mounts the scene; the individual meshes freeze
 * themselves, which keeps the composition intact without any movement.
 */
export function useWebGLCapability() {
  const reducedMotion = useReducedMotion();
  const [canRender, setCanRender] = useState(false);
  const [checked, setChecked] = useState(false);
  const [tier, setTier] = useState<"low" | "high">("high");

  useEffect(() => {
    const hasWebGL = (() => {
      try {
        const canvas = document.createElement("canvas");
        return Boolean(
          canvas.getContext("webgl2") || canvas.getContext("webgl")
        );
      } catch {
        return false;
      }
    })();

    const cores = navigator.hardwareConcurrency ?? 4;
    const deviceMemory =
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
    const isSmall = window.matchMedia("(max-width: 640px)").matches;

    setTier(cores <= 4 || deviceMemory < 4 || isSmall ? "low" : "high");
    setCanRender(hasWebGL);
    setChecked(true);
  }, []);

  return { canRender, checked, tier, reducedMotion };
}
