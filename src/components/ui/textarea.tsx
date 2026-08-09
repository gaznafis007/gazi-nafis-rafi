import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[120px] w-full resize-none rounded-sm border border-term-green/25 bg-term-green/[0.03] px-4 py-3 font-mono text-sm text-foreground caret-term-green transition-colors placeholder:text-muted-foreground/60 focus-visible:border-term-green focus-visible:bg-term-green/[0.06] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
