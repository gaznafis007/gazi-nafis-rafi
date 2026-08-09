"use client";

import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      theme="dark"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "terminal-panel !rounded-md !font-mono !text-sm text-foreground",
          description: "text-muted-foreground !font-mono",
          success: "!text-term-green",
          error: "!text-term-red",
        },
      }}
    />
  );
}
