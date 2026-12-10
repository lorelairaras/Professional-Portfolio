// Renders the work samples (public/samples/*.md) into samples/index.html at build and dev time,
// so the markdown files stay the single source and remain downloadable as they are.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { marked } from "marked";
import type { Plugin } from "vite";

export interface Sample {
  id: string;
  file: string;
  title: string;
  shows: string;
  standard: string;
}

/** Order on the page. File names carry the document version (MAJOR.MINOR.PATCH). */
export const SAMPLES: Sample[] = [
  {
    id: "spec",
    file: "functional-spec_v1.0.0.md",
    title: "User stories and acceptance criteria",
    shows: "Requirements a developer can build and QA can test",
    standard: "IIBA BABOK v3 · ISO/IEC/IEEE 29148",
  },
  {
    id: "process",
    file: "process-map_v1.0.0.md",
    title: "Process map, before and after",
    shows: "How the work really happens, and what changes",
    standard: "BPMN 2.0",
  },
  {
    id: "uat",
    file: "uat-test-plan_v1.0.0.md",
    title: "UAT test plan and a defect ticket",
    shows: "Planning and running acceptance testing",
    standard: "ISO/IEC/IEEE 29119-3",
  },
  {
    id: "plan",
    file: "project-plan_v1.0.0.md",
    title: "Project plan, RACI and risk log",
    shows: "Coordinating a team to a date",
    standard: "PMBOK 7",
  },
  {
    id: "prd",
    file: "prd_v1.0.0.md",
    title: "One-page PRD",
    shows: "Product thinking: problem, goals, scope, metrics",
    standard: "Product practice · MoSCoW",
  },
  {
    id: "release",
    file: "release-handover_v1.0.0.md",
    title: "Release checklist and handover guide",
    shows: "Shipping safely and handing over",
    standard: "ITIL 4 release management",
  },
];

const shiftHeadings = (md: string): string => md.replace(/^(#{1,5}) /gm, "#$1 ");

/** Checklist items become plain text boxes, so no unlabelled form controls reach the page. */
const textCheckboxes = (md: string): string => md.replace(/^(\s*)- \[ \] /gm, "$1- ☐ ");

/** Makes the rendered HTML easier to use: scrollable, labelled tables and full-size diagrams. */
function enhance(html: string, title: string): string {
  let n = 0;
  return html
    .replace(
      /<table>/g,
      () => `<div class="table-scroll" role="region" tabindex="0" aria-label="${title}, table ${++n}"><table>`,
    )
    .replace(/<\/table>/g, "</table></div>")
    .replace(
      /<img src="([^"]+\.svg)" alt="([^"]*)">/g,
      (_m, src: string, alt: string) =>
        `<a class="doc__figure" href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${alt}" width="960" height="400" loading="lazy"><span class="mono">Open the diagram full size</span></a>`,
    );
}

/** Turns one sample's markdown into an article: headings move down one level under the page h1. */
export function renderSample(s: Sample, md: string): string {
  const body = marked.parse(shiftHeadings(textCheckboxes(md)), { async: false, gfm: true });
  return `<article class="doc" id="${s.id}" aria-labelledby="${s.id}-h">
  <p class="doc__meta mono"><span>${s.standard}</span><a href="${s.file}" download>Download .md<span class="sr-only">: ${s.title}</span></a><a href="#list">Back to the list</a></p>
  ${enhance(body, s.title).replace("<h2>", `<h2 id="${s.id}-h">`)}
</article>`;
}

/** Fills the samples list and the six rendered documents into the samples page. */
export function fillSamples(root: string, html: string): string {
  const docs = SAMPLES.map((s) => renderSample(s, readFileSync(resolve(root, "public/samples", s.file), "utf8"))).join(
    "\n",
  );
  const list = SAMPLES.map(
    (s, i) =>
      `<li><a class="sample-card" href="#${s.id}"><span class="mono">${String(i + 1).padStart(2, "0")} · ${s.standard}</span><strong>${s.title}</strong><span>${s.shows}</span></a></li>`,
  ).join("\n");
  return html.replace("<!--samples:list-->", () => list).replace("<!--samples:docs-->", () => docs);
}

export function samplesPlugin(root: string): Plugin {
  return {
    name: "rory-samples",
    transformIndexHtml: {
      order: "pre",
      handler: (html, ctx) => (ctx.path.includes("samples") ? fillSamples(root, html) : html),
    },
  };
}
