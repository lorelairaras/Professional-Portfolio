/**
 * How far an element has travelled through the viewport, from 0 (its top has just reached
 * 85% of the screen) to 1 (it has scrolled well past the middle). Used by the statement
 * that lights up word by word.
 */
export function scrollProgress(top: number, height: number, viewport: number): number {
  const span = height + viewport * 0.35;
  if (span <= 0) return 1;
  const p = (viewport * 0.85 - top) / span;
  return Math.min(1, Math.max(0, p));
}

/** How many of `total` words are lit at progress `p`. */
export function litCount(p: number, total: number): number {
  return Math.round(Math.min(1, Math.max(0, p)) * total);
}
