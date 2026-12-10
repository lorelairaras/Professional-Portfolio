import { $, $$ } from "../lib/dom";
import { finePointer, isPaused, onMotionChange, prefersReducedMotion, setPaused } from "../lib/motion";
import { litCount, scrollProgress } from "../lib/progress";

/**
 * The motion button in the nav. Its label says what pressing it does ("Pause motion" or
 * "Play motion"), so it carries no aria-pressed: a changing label and a pressed state together
 * would read as "Play motion, pressed".
 */
export function initMotionToggle(): void {
  const toggle = $<HTMLButtonElement>("[data-motion-toggle]");
  const label = toggle?.querySelector("span");
  toggle?.removeAttribute("aria-pressed");
  const paint = (p: boolean): void => {
    if (label) label.textContent = p ? "Play motion" : "Pause motion";
    toggle?.classList.toggle("is-on", p);
  };
  onMotionChange(paint);
  setPaused(isPaused());
  toggle?.addEventListener("click", () => setPaused(!isPaused(), true));
}

/** Channels tilt toward the pointer and flash static when you tune in; buttons lean toward it. */
export function initChannels(): void {
  const tune = $("#tune");
  for (const ch of $$(".ch")) {
    if (finePointer && !prefersReducedMotion) {
      ch.addEventListener("pointermove", (e) => {
        if (isPaused()) return;
        const r = ch.getBoundingClientRect();
        ch.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
        ch.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 10}deg`);
      });
      ch.addEventListener("pointerleave", () => {
        ch.style.setProperty("--rx", "0deg");
        ch.style.setProperty("--ry", "0deg");
      });
    }
    if (tune && ch.hasAttribute("data-tune")) {
      ch.addEventListener("click", () => {
        if (isPaused()) return;
        tune.classList.remove("is-on");
        void tune.offsetWidth; // restart the animation
        tune.classList.add("is-on");
      });
    }
  }

  if (!finePointer || prefersReducedMotion) return;
  for (const b of $$(".btn")) {
    b.addEventListener("pointermove", (e) => {
      if (isPaused()) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty("--mx", `${(e.clientX - r.left - r.width / 2) * 0.18}px`);
      b.style.setProperty("--my", `${(e.clientY - r.top - r.height / 2) * 0.25}px`);
    });
    b.addEventListener("pointerleave", () => {
      b.style.setProperty("--mx", "0px");
      b.style.setProperty("--my", "0px");
    });
  }
}

/** The statement lights up word by word as it crosses the screen. */
export function initHighlight(): void {
  const st = $("[data-highlight]");
  if (!st) return;
  const words: HTMLSpanElement[] = [];
  const walk = (node: Node, hi: boolean): void => {
    for (const n of [...node.childNodes]) {
      if (n.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const t of (n.textContent ?? "").split(/(\s+)/)) {
          if (!t.trim()) {
            frag.append(t);
            continue;
          }
          const s = document.createElement("span");
          s.className = hi ? "w hi" : "w";
          s.textContent = t;
          words.push(s);
          frag.append(s);
        }
        n.replaceWith(frag);
      } else if (n instanceof Element) {
        walk(n, hi || n.classList.contains("hi"));
      }
    }
  };
  walk(st, false);
  const paint = (): void => {
    const r = st.getBoundingClientRect();
    const p = isPaused() ? 1 : scrollProgress(r.top, r.height, innerHeight);
    const n = litCount(p, words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < n));
  };
  let queued = false;
  const schedule = (): void => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      paint();
    });
  };
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule, { passive: true });
  onMotionChange(paint);
  paint();
}

/** Sparkles from the pointer, and bursts for the cat. */
export function burst(x: number, y: number, n = 1): void {
  if (isPaused()) return;
  for (let i = 0; i < n; i++) {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", "spark");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("viewBox", "0 0 24 24");
    s.innerHTML = '<use href="#spark"/>';
    const a = Math.random() * Math.PI * 2;
    const d = n > 1 ? 30 + Math.random() * 60 : 10 + Math.random() * 16;
    s.style.left = `${x - 6}px`;
    s.style.top = `${y - 6}px`;
    s.style.setProperty("--dx", `${Math.cos(a) * d}px`);
    s.style.setProperty("--dy", `${Math.sin(a) * d + (n > 1 ? 0 : 14)}px`);
    document.body.append(s);
    setTimeout(() => s.remove(), 950);
  }
}

export function initSparkleTrail(): void {
  if (!finePointer || prefersReducedMotion) return;
  let last = 0;
  addEventListener(
    "pointermove",
    (e) => {
      const t = performance.now();
      if (t - last < 70) return;
      last = t;
      burst(e.clientX, e.clientY);
    },
    { passive: true },
  );
}
