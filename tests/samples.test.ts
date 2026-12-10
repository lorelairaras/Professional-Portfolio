import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { SAMPLES, renderSample } from "../scripts/samples";

const dir = resolve(import.meta.dirname, "../public/samples");

describe("work samples", () => {
  it("TC-009 every listed sample file exists and carries a version in its name", () => {
    for (const s of SAMPLES) {
      expect(existsSync(resolve(dir, s.file)), s.file).toBe(true);
      expect(s.file).toMatch(/_v\d+\.\d+\.\d+\.md$/);
    }
  });

  it("TC-010 ids are unique, so each anchor link lands on one sample", () => {
    expect(new Set(SAMPLES.map((s) => s.id)).size).toBe(SAMPLES.length);
  });

  it("TC-011 rendering moves headings down a level and labels the article", () => {
    const s = SAMPLES[0]!;
    const html = renderSample(s, "# Title\n\n## Part\n\ntext");
    expect(html).toContain(`<h2 id="${s.id}-h">Title</h2>`);
    expect(html).toContain("<h3>Part</h3>");
    expect(html).not.toContain("<h1");
    expect(html).toContain(`href="${s.file}" download`);
  });

  it("TC-021 tables scroll in a labelled region, diagrams link full size, checklists are text", () => {
    const s = SAMPLES[0]!;
    const md = "# T\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\n![Map](process-after.svg)\n\n- [ ] Signed off";
    const html = renderSample(s, md);
    expect(html).toMatch(/<div class="table-scroll" role="region" tabindex="0" aria-label="[^"]+, table 1"><table>/);
    expect(html).toContain('<a class="doc__figure" href="process-after.svg"');
    expect(html).toContain('width="960" height="400"');
    expect(html).toContain("☐ Signed off");
    expect(html).not.toContain('type="checkbox"');
  });

  it("TC-012 every sample is labelled fictional and has a version history", () => {
    for (const s of SAMPLES) {
      const md = readFileSync(resolve(dir, s.file), "utf8");
      expect(md, s.file).toContain("fictional scenario");
      expect(md, s.file).toContain("## Version History");
    }
  });

  it("TC-013 no sample uses words the organisation has ruled out", () => {
    for (const s of SAMPLES) {
      const md = readFileSync(resolve(dir, s.file), "utf8").toLowerCase();
      // built from parts so this file doesn't itself contain the ruled-out terms
      const ruledOut = [
        ["block", "chain"],
        ["distributed", " ledger"],
        ["decentralized", " record"],
      ].map((p) => p.join(""));
      for (const w of ruledOut) expect(md).not.toContain(w);
    }
  });
});
