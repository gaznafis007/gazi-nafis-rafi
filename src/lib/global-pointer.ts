/**
 * A single window-level pointer tracker shared by every 3D scene.
 *
 * R3F's built-in `pointer` only updates while the cursor is over that specific
 * canvas. The scenes here are small panels, so they would stop reacting the
 * moment you moved away from them. This keeps normalised (-1..1) coordinates
 * for the whole viewport so the bot can keep following you across the page.
 */
export const globalPointer = { x: 0, y: 0 };

let listening = false;

export function startGlobalPointer() {
  if (listening || typeof window === "undefined") return () => {};
  listening = true;

  const onMove = (e: PointerEvent) => {
    globalPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    globalPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
  };

  window.addEventListener("pointermove", onMove, { passive: true });

  return () => {
    window.removeEventListener("pointermove", onMove);
    listening = false;
  };
}
