import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-sm border border-term-green/25 bg-term-green/[0.03] px-4 py-2 font-mono text-sm text-foreground caret-term-green transition-colors placeholder:text-muted-foreground/60 focus-visible:border-term-green focus-visible:bg-term-green/[0.06] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
