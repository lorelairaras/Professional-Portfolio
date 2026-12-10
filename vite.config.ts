import { resolve } from "node:path";
import { defineConfig } from "vitest/config";
import { pagesPlugin } from "./scripts/pages";
import { samplesPlugin } from "./scripts/samples";

const root = import.meta.dirname;

// GitHub Pages serves the site from /Professional-Portfolio/.
export default defineConfig({
  base: "/Professional-Portfolio/",
  plugins: [samplesPlugin(root), pagesPlugin(root)],
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 700, // the three.js chunk loads after the page is usable
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        samples: resolve(root, "samples/index.html"),
        projects: resolve(root, "projects/index.html"),
        learning: resolve(root, "learning/index.html"),
        garden: resolve(root, "garden/index.html"),
      },
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
});
