import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { PROJECTS, projectCard, projectStudy } from "../content/projects";
import { footer, nav, renderPage } from "../scripts/pages";
import { fillSamples } from "../scripts/samples";

const PAGES = ["index.html", "samples/index.html", "projects/index.html", "learning/index.html", "garden/index.html"];
const build = (f: string): string => fillSamples(".", renderPage(".", readFileSync(f, "utf8")));

describe("shared page parts", () => {
  it("TC-014: nav marks the current page and splits professional and personal links", () => {
    const html = nav("../", "learning", false);
    expect(html).toContain('href="../learning/" aria-current="page"');
    expect(html).toContain("nav__links--personal");
    expect(html).toContain('href="../projects/"');
    expect(html).not.toContain("data-motion-toggle");
    expect(nav("", "home", true)).toContain("data-motion-toggle");
  });

  it("TC-015: footer links resume, email, LinkedIn and GitHub", () => {
    const html = footer("../");
    for (const s of [
      "LorelaiRaras-Resume.pdf",
      "mailto:lorelairaras@gmail.com",
      "linkedin.com/in/",
      "github.com/lorelairaras",
    ])
      expect(html).toContain(s);
  });

  it("TC-016: every placeholder in every page is filled, and the sprite is one svg", () => {
    for (const f of PAGES) {
      const out = build(f);
      expect(out, f).not.toMatch(/<!--(nav|footer|projects|samples|sprite)/);
      expect(out.match(/<svg width="0"/g) ?? [], f).toHaveLength(1);
    }
  });

  it("TC-020: no built page or project content uses ruled-out words or client product names", () => {
    const ruledOut = [
      ["block", "chain"],
      ["distributed", " ledger"],
      ["decentralized", " record"],
      ["member", "fied"],
      ["event", "fied"],
      ["email", "fied"],
      ["dbiz", "card"],
    ].map((p) => p.join(""));
    const texts = [...PAGES.map(build), readFileSync("content/projects.ts", "utf8")].map((t) => t.toLowerCase());
    for (const t of texts) for (const w of ruledOut) expect(t).not.toContain(w);
  });
});

describe("projects", () => {
  it("TC-017: project ids are unique and every card links to its case study", () => {
    const ids = PROJECTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    PROJECTS.forEach((p, i) => {
      expect(projectCard(p, i, "projects/")).toContain(`href="projects/#${p.id}"`);
      expect(projectStudy(p, i)).toContain(`id="${p.id}"`);
    });
  });

  it("TC-018: cards state the role and phase, and previews are hidden from screen readers", () => {
    for (const [i, p] of PROJECTS.entries()) {
      const html = projectCard(p, i, "");
      expect(p.role.length).toBeGreaterThan(0);
      expect(p.phase.length).toBeGreaterThan(0);
      expect(html).toContain('class="pcard__preview" aria-hidden="true"');
    }
  });

  it("TC-019: no client product names appear in project content", () => {
    const all = JSON.stringify(PROJECTS).toLowerCase();
    for (const w of [
      ["member", "fied"],
      ["event", "fied"],
    ].map((p) => p.join("")))
      expect(all).not.toContain(w);
  });
});
