import { describe, expect, it } from "vitest";
import { seededRandom } from "../src/lib/random";
import { litCount, scrollProgress } from "../src/lib/progress";

describe("seededRandom", () => {
  it("TC-001 gives the same sequence for the same seed", () => {
    const a = seededRandom(7);
    const b = seededRandom(7);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it("TC-002 stays inside (0, 1)", () => {
    const r = seededRandom(42);
    for (let i = 0; i < 1000; i++) {
      const v = r();
      expect(v).toBeGreaterThan(0);
      expect(v).toBeLessThan(1);
    }
  });

  it("TC-003 survives a zero or negative seed", () => {
    expect(seededRandom(0)()).toBeGreaterThan(0);
    expect(seededRandom(-5)()).toBeGreaterThan(0);
  });
});

describe("scrollProgress", () => {
  it("TC-004 is 0 before the element reaches 85% of the screen", () => {
    expect(scrollProgress(900, 200, 1000)).toBe(0);
  });

  it("TC-005 is 1 once the element is well past the middle", () => {
    expect(scrollProgress(-1000, 200, 1000)).toBe(1);
  });

  it("TC-006 grows as the element scrolls up", () => {
    const low = scrollProgress(600, 200, 1000);
    const high = scrollProgress(300, 200, 1000);
    expect(high).toBeGreaterThan(low);
  });
});

describe("litCount", () => {
  it("TC-007 lights none, some and all words", () => {
    expect(litCount(0, 20)).toBe(0);
    expect(litCount(0.5, 20)).toBe(10);
    expect(litCount(1, 20)).toBe(20);
  });

  it("TC-008 clamps progress outside 0..1", () => {
    expect(litCount(-1, 10)).toBe(0);
    expect(litCount(2, 10)).toBe(10);
  });
});
