"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

/**
 * Scroll-driven stage. Any descendant tagged with `data-anim` is revealed on a
 * stagger; `data-parallax="<speed>"` gets a scrub-linked vertical offset.
 */
export function ScrollStage({
  children,
  className,
  stagger = 0.08,
  id,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !ref.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const items = ref.current.querySelectorAll("[data-anim]");
      if (items.length) {
        gsap.fromTo(
          items,
          {
            opacity: 0,
            y: 44,
            filter: "blur(8px)",
            clipPath: "inset(0 0 14% 0)",
          },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            clipPath: "inset(0 0 0% 0)",
            duration: 0.95,
            stagger,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 78%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      const parallaxItems =
        ref.current.querySelectorAll<HTMLElement>("[data-parallax]");
      parallaxItems.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.15");
        gsap.to(el, {
          yPercent: -speed * 100,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: ref, dependencies: [reducedMotion] }
  );

  return (
    <div ref={ref} id={id} className={cn(className)}>
      {children}
    </div>
  );
}
