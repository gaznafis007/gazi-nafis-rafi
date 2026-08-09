"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { useWebGLCapability } from "@/hooks/use-webgl-capability";

type SceneFrameProps = {
  children: ReactNode;
  /** Rendered when WebGL is unavailable. */
  fallback?: ReactNode;
  camera?: CanvasProps["camera"];
  className?: string;
};

/**
 * A self-contained WebGL surface scoped to one section.
 *
 * Each scene owns its own <Canvas> rather than sharing one global canvas via
 * drei's <View>. The shared-canvas approach silently renders nothing as soon
 * as a root-level <EffectComposer> is added, because the composer draws the
 * (empty) root scene over every tracked view. Separate canvases cost a little
 * more memory but always render, and they only run while on screen.
 */
export function SceneFrame({
  children,
  fallback = null,
  camera = { position: [0, 0, 6], fov: 42 },
  className,
}: SceneFrameProps) {
  const { canRender, checked, tier } = useWebGLCapability();
  const hostRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <div ref={hostRef} className={className}>
      {checked && canRender ? (
        <Canvas
          className="size-full"
          dpr={tier === "low" ? 1 : [1, 2]}
          gl={{
            antialias: tier === "high",
            alpha: true,
            powerPreference: "high-performance",
          }}
          camera={camera}
          frameloop={onScreen && tabVisible ? "always" : "never"}
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      ) : (
        fallback
      )}
    </div>
  );
}
