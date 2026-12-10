import { $$ } from "../lib/dom";

/** Fades sections in as they reach the screen, and marks the nav word of the section in view. */
export function initReveal(): void {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  $$(".rv, .case").forEach((el) => io.observe(el));
}

export function initNavSpy(): void {
  const links = $$<HTMLAnchorElement>(".nav__links a");
  const spy = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        for (const a of links) {
          if (a.getAttribute("href") === `#${e.target.id}`) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        }
      }
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  // watch every section, so a section with no nav link clears the highlight
  $$("main > section[id]").forEach((s) => spy.observe(s));
}
