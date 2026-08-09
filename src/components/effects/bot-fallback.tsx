/**
 * CSS stand-in for the 3D bot, shown when WebGL is unavailable so the hero
 * never renders an empty frame.
 */
export function BotFallback() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      aria-hidden="true"
    >
      <div className="relative">
        {/* Head */}
        <div className="relative mx-auto flex h-24 w-32 items-center justify-center rounded-xl border border-term-green/40 bg-surface-1 shadow-[0_0_30px_oklch(0.86_0.24_148/0.2)]">
          <div className="flex gap-4">
            <span className="h-4 w-2.5 rounded-full bg-term-green shadow-[0_0_10px_var(--term-green)]" />
            <span className="h-4 w-2.5 rounded-full bg-term-green shadow-[0_0_10px_var(--term-green)]" />
          </div>
          <span className="absolute -top-6 left-1/2 h-6 w-px -translate-x-1/2 bg-term-green/50" />
          <span className="absolute -top-8 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-term-cyan shadow-[0_0_10px_var(--term-cyan)]" />
          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[10px] text-term-cyan">
            {"< / >"}
          </span>
        </div>

        {/* Body */}
        <div className="relative mx-auto mt-2 flex h-24 w-28 items-center justify-center rounded-lg border border-term-green/30 bg-surface-1">
          <span className="size-6 rounded-full border-2 border-term-green bg-term-green/20 shadow-[0_0_14px_var(--term-green)]" />
          <span className="absolute -left-5 top-3 h-14 w-2 rounded-full border border-term-green/25 bg-surface-2" />
          <span className="absolute -right-5 top-3 h-14 w-2 rounded-full border border-term-green/25 bg-surface-2" />
        </div>

        {/* Hover glow */}
        <div className="mx-auto mt-3 h-2 w-24 rounded-[50%] bg-term-green/25 blur-md" />
      </div>
    </div>
  );
}
