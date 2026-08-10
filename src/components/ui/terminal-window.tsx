import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TerminalWindowProps = {
  title?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  /** Show the traffic-light dots on the left of the title bar */
  dots?: boolean;
};

export function TerminalWindow({
  title = "bash",
  children,
  className,
  bodyClassName,
  dots = true,
}: TerminalWindowProps) {
  return (
    <div className={cn("terminal-panel overflow-hidden rounded-md", className)}>
      <div className="flex items-center gap-2 border-b border-term-green/20 bg-term-green/[0.04] px-3 py-2">
        {dots && (
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-term-red/70" />
            <span className="size-2.5 rounded-full bg-term-amber/70" />
            <span className="size-2.5 rounded-full bg-term-green/70" />
          </div>
        )}
        <span className="ml-1 truncate font-mono text-[11px] text-muted-foreground">
          {title}
        </span>
      </div>
      <div className={cn("p-4 font-mono text-sm", bodyClassName)}>{children}</div>
    </div>
  );
}

export function Prompt({
  user = "nafis",
  host = "dev",
  path = "~",
}: {
  user?: string;
  host?: string;
  path?: string;
}) {
  return (
    <span className="select-none">
      <span className="text-term-green">{user}</span>
      <span className="text-muted-foreground">@</span>
      <span className="text-term-cyan">{host}</span>
      <span className="text-muted-foreground">:</span>
      <span className="text-term-amber">{path}</span>
      <span className="text-muted-foreground">$ </span>
    </span>
  );
}
