/**
 * One place that decides whether things may move: the OS "reduce motion" setting starts the
 * page paused, and the "Pause motion" button in the nav toggles it (remembered on this device).
 */
type Listener = (paused: boolean) => void;

const KEY = "rory-motion";
export const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = matchMedia("(pointer: fine)").matches;

let paused = prefersReducedMotion;
try {
  paused = paused || localStorage.getItem(KEY) === "paused";
} catch {
  /* storage may be blocked; motion then follows the OS setting only */
}

const listeners = new Set<Listener>();

export const isPaused = (): boolean => paused;

export function setPaused(next: boolean, remember = false): void {
  paused = next;
  document.documentElement.classList.toggle("is-paused", next);
  if (remember) {
    try {
      localStorage.setItem(KEY, next ? "paused" : "playing");
    } catch {
      /* ignore */
    }
  }
  listeners.forEach((fn) => fn(next));
}

export function onMotionChange(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
