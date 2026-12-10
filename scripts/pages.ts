// Shared parts of every page, filled in at build and dev time:
//   <!--nav:ROOT:CURRENT-->   the header, with the professional and personal spaces
//   <!--footer:ROOT-->         the slim footer with resume, email, LinkedIn and GitHub
//   <!--projects:featured:HREF-->  project cards (home page)
//   <!--projects:studies-->    full case studies (projects page)
// ROOT is the path back to the site root from the page ("" or "../").
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";
import { PROJECTS, projectCard, projectStudy } from "../content/projects";

export const EMAIL = "lorelairaras@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/lorelai-raras";
export const GITHUB = "https://github.com/lorelairaras";

interface Link {
  key: string;
  label: string;
  href: (root: string) => string;
}

export const PROFESSIONAL: Link[] = [
  { key: "work", label: "Work", href: (r) => `${r}projects/` },
  { key: "samples", label: "Samples", href: (r) => `${r}samples/` },
  { key: "experience", label: "Experience", href: (r) => `${r}#experience` },
  { key: "about", label: "About", href: (r) => `${r}#about` },
  { key: "resume", label: "Resume", href: (r) => `${r}LorelaiRaras-Resume.pdf` },
];

export const PERSONAL: Link[] = [
  { key: "garden", label: "Garden", href: (r) => `${r}garden/` },
  { key: "learning", label: "Learning", href: (r) => `${r}learning/` },
];

const linkHtml = (l: Link, root: string, current: string): string => {
  const ext = l.key === "resume" ? ' target="_blank" rel="noopener"' : "";
  const cur = l.key === current ? ' aria-current="page"' : "";
  return `<li><a href="${l.href(root)}"${ext}${cur}>${l.label}</a></li>`;
};

export function nav(root: string, current: string, withMotion: boolean): string {
  const pro = PROFESSIONAL.map((l) => linkHtml(l, root, current)).join("");
  const per = PERSONAL.map((l) => linkHtml(l, root, current)).join("");
  const motion = withMotion
    ? `<button class="motion" type="button" data-motion-toggle><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Pause motion</span></button>`
    : "";
  return `<header class="nav">
  <div class="wrap">
    <a class="nav__logo" href="${root || "./"}" aria-label="Rory, home"><svg aria-hidden="true"><use href="#spark"/></svg>Rory</a>
    <nav class="nav__main" aria-label="Primary"><ul class="nav__links">${pro}</ul><ul class="nav__links nav__links--personal" aria-label="Personal space">${per}</ul></nav>
    ${motion}
    <a class="btn btn--rose nav__cta" href="${root}#contact">Contact</a>
    <details class="nav__menu">
      <summary><span class="sr-only">Menu</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></summary>
      <div class="nav__sheet">
        <p class="mono">Professional</p><ul>${pro}<li><a href="${root}#contact">Contact</a></li></ul>
        <p class="mono">Personal space</p><ul>${per}</ul>
      </div>
    </details>
  </div>
</header>`;
}

export function footer(root: string): string {
  return `<footer class="footer footer--slim">
  <div class="wrap">
    <div class="footer__row">
      <span>© 2026 Lorelai Mei Raras</span>
      <ul>
        <li><a href="${root}LorelaiRaras-Resume.pdf" target="_blank" rel="noopener">Resume (PDF)</a></li>
        <li><a href="mailto:${EMAIL}">Email</a></li>
        <li><a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a href="${GITHUB}" target="_blank" rel="noopener">GitHub</a></li>
        <li><a href="${root}garden/">Garden</a></li>
      </ul>
    </div>
  </div>
</footer>`;
}

export function fillPage(html: string): string {
  return html
    .replace(/<!--nav:([^:]*):([^:]*?)(:motion)?-->/g, (_m, root: string, cur: string, mo?: string) =>
      nav(root, cur, Boolean(mo)),
    )
    .replace(/<!--footer:([^-]*)-->/g, (_m, root: string) => footer(root))
    .replace(/<!--projects:featured:([^-]*)-->/g, (_m, href: string) =>
      PROJECTS.filter((p) => p.featured)
        .map((p, i) => projectCard(p, i, href))
        .join("\n"),
    )
    .replace("<!--projects:studies-->", () => PROJECTS.map((p, i) => projectStudy(p, i)).join("\n"))
    .replace("<!--projects:list-->", () =>
      PROJECTS.map(
        (p, i) =>
          `<li><a href="#${p.id}"><span class="mono">${String(i + 1).padStart(2, "0")}</span>${p.title}<span class="pcard__status is-${p.statusTone}">${p.status}</span></a></li>`,
      ).join(""),
    );
}

/** Fills the sprite (the partial is a complete <svg>) and every shared part. */
export function renderPage(root: string, html: string): string {
  const sprite = readFileSync(resolve(root, "partials/sprite.html"), "utf8");
  return fillPage(html.replace("<!--sprite-->", () => sprite));
}

export function pagesPlugin(root: string): Plugin {
  return {
    name: "rory-pages",
    transformIndexHtml: {
      order: "pre",
      handler: (html) => renderPage(root, html),
    },
  };
}
