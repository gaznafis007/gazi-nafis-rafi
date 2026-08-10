"use client";

import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  className?: string;
  speed?: number;
};

export function Marquee({ items, className, speed = 30 }: MarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        className="animate-marquee flex w-max gap-8 motion-reduce:animate-none"
        style={{ "--marquee-speed": `${speed}s` } as React.CSSProperties}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-8 whitespace-nowrap font-mono text-sm uppercase tracking-widest text-muted-foreground"
          >
            {item}
            <span className="text-term-green/50">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
