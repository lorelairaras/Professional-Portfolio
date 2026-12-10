import { seededRandom } from "../lib/random";

/** The star field behind the page: four-point sparkles and two moons, the same on every visit. */
export function initStars(): void {
  const svg = document.getElementById("stars");
  if (!svg) return;
  const W = 1000;
  const H = 1000;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  const rnd = seededRandom(7);
  let out = "";
  for (let i = 0; i < 46; i++) {
    const x = rnd() * W;
    const y = rnd() * H;
    const s = 4 + rnd() * (i % 9 === 0 ? 26 : 9);
    const o = (0.25 + rnd() * 0.6).toFixed(2);
    out += `<use href="#spark" x="${(x - s / 2).toFixed(1)}" y="${(y - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" style="color:#e39ab4;opacity:${o}"/>`;
  }
  out += `<use href="#moon" x="880" y="120" width="34" height="34" style="color:#cfc6cb;opacity:.5"/>`;
  out += `<use href="#moon" x="70" y="760" width="22" height="22" style="color:#cfc6cb;opacity:.4"/>`;
  svg.innerHTML = out;
}
