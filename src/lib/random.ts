/** A small seeded random generator (Park–Miller), so the star field looks the same on every visit. */
export function seededRandom(seed: number): () => number {
  let s = Math.abs(Math.trunc(seed)) % 2147483647 || 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}
