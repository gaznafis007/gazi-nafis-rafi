"use client";

import Image from "next/image";
import { useReducedMotion } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

type GlitchImageProps = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Portrait with an RGB-split glitch.
 *
 * Three stacked copies of the same image: a base layer, plus magenta and cyan
 * channel layers that stay hidden most of the time and burst into offset
 * horizontal slices on their own cycles. Because both extra layers are
 * `aria-hidden` decoration, only the base copy carries the alt text.
 */
export function GlitchImage({
  src,
  alt,
  sizes,
  priority,
  className,
}: GlitchImageProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={cn("relative size-full overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover grayscale-[0.4] transition-all duration-700 group-hover:grayscale-0"
      />

      {!reducedMotion && (
        <>
          {/* Displaced band of the untouched image */}
          <div className="glitch-layer glitch-tear" aria-hidden="true">
            <Image
              src={src}
              alt=""
              fill
              sizes={sizes}
              className="object-cover"
            />
          </div>

          {/* Magenta channel */}
          <div className="glitch-layer glitch-layer-r" aria-hidden="true">
            <Image
              src={src}
              alt=""
              fill
              sizes={sizes}
              className="object-cover"
              style={{
                filter: "sepia(1) saturate(6) hue-rotate(265deg)",
              }}
            />
          </div>

          {/* Cyan channel */}
          <div className="glitch-layer glitch-layer-c" aria-hidden="true">
            <Image
              src={src}
              alt=""
              fill
              sizes={sizes}
              className="object-cover"
              style={{
                filter: "sepia(1) saturate(6) hue-rotate(130deg)",
              }}
            />
          </div>
        </>
      )}

      {/* Static CRT lines over the whole stack */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0 2px, rgba(0,0,0,0.4) 3px 4px)",
        }}
        aria-hidden="true"
      />
    </div>
  );
}
