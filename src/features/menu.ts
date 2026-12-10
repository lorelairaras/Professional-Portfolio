import { $ } from "../lib/dom";

/** The phone menu is a <details>: close it on Escape (focus back on its button) or on a click outside it. */
export function initMenu(): void {
  const menu = $<HTMLDetailsElement>(".nav__menu");
  if (!menu) return;
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary")?.focus();
  });
  document.addEventListener("click", (e) => {
    if (menu.open && !menu.contains(e.target as Node)) menu.open = false;
  });
  // a link to a section on the same page should close the sheet too
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) menu.open = false;
  });
}
