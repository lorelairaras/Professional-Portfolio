import { defineConfig } from "vitest/config";

// GitHub Pages serves the site from /Professional-Portfolio/.
export default defineConfig({
  base: "/Professional-Portfolio/",
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 700, // the three.js chunk loads after the page is usable
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
});
