import { $, $$ } from "../lib/dom";
import { burst } from "./interactions";

/** Lines the cat says. Microcopy only: the personality lives here, not in headings. */
export const RAWR_LINES = [
  "Rawr! (=^･ω･^=)",
  "You found the cat. It approves of your taste. ฅ^•ﻌ•^ฅ",
  "Meow means: please email Rory. (,,>﹏<,,)",
  "This cat has reviewed your requirements. They pass. ✧",
  "Rawr is cat for 'hire Rory'. (=①ω①=)",
] as const;

let timer = 0;

export function say(text: string): void {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add("is-on");
  clearTimeout(timer);
  timer = window.setTimeout(() => toast.classList.remove("is-on"), 2800);
}

export function initRawr(): void {
  let i = 0;
  for (const b of $$("[data-rawr]")) {
    b.addEventListener("click", (e) => {
      say(RAWR_LINES[i++ % RAWR_LINES.length] ?? "Rawr!");
      const r = b.getBoundingClientRect();
      burst(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, 14);
    });
  }

  // the floating cat waits until the hero has scrolled away
  const cat = $(".cat");
  const hero = $(".hero");
  if (cat && hero) {
    new IntersectionObserver((entries) => cat.classList.toggle("is-shown", !(entries.at(-1)?.isIntersecting ?? true)), {
      threshold: 0.15,
    }).observe(hero);
  }

  // copy the email address
  for (const b of $$<HTMLButtonElement>("[data-copy]")) {
    b.addEventListener("click", async () => {
      const text = b.dataset.copy ?? "";
      try {
        await navigator.clipboard.writeText(text);
        say("Copied. Talk soon ✧");
      } catch {
        say(`Couldn't copy. The address is ${text}`);
      }
    });
  }
}
