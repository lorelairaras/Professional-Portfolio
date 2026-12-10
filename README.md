# Lorelai Raras (Rory): portfolio

**Version:** v1.0.1 · **Live:** https://lorelairaras.github.io/Professional-Portfolio/

A one-page portfolio for a business systems analyst. The look is dark gothic: an interactive 3D pearl cross, channel tiles, a spec sheet that pitches me like a product, and a cat that says rawr.

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Build | [Vite 6](https://vite.dev) | Fast dev server; outputs a static `dist/` for GitHub Pages |
| Language | TypeScript 5.7 (strict, `noUncheckedIndexedAccess`) | Type safety with no runtime cost |
| 3D | [three.js](https://threejs.org) r170 | Loaded in its own chunk only when WebGL2 is available and the page is idle |
| Styles | Plain CSS with custom properties (`src/styles/main.css`) | No framework is needed for one page |
| Tests | Vitest | Unit tests for the pure helpers in `src/lib` |
| Quality | ESLint 9 (typescript-eslint), Prettier 3 | Run with `npm run lint` and `npm run format` |
| Hosting | GitHub Pages via GitHub Actions | Free. Every push to `main` is checked, then deployed |
| Fonts | Google Fonts: UnifrakturMaguntia, Instrument Serif, Hanken Grotesk | The only third-party request |

Every tool above is free. There are no paid services, analytics or tracking.

## File structure

```
├── index.html               the page: markup and content
├── public/                  copied to the site as-is
│   ├── 404.html
│   ├── favicon.svg
│   ├── share.png            social preview image (1200x630)
│   ├── LorelaiRaras-Resume.pdf
│   └── img/                 profile photo and tool icons
├── src/
│   ├── main.ts              entry: starts every feature, lazy-loads the 3D scene
│   ├── lib/                 pure helpers (motion state, DOM queries, random, scroll progress)
│   ├── features/            page behaviour (stars, reveal and nav spy, interactions, rawr)
│   ├── scene/pearlCross.ts  the three.js hero scene
│   └── styles/main.css
├── tests/                   Vitest unit tests
├── docs/                    QA log
└── .github/workflows/deploy.yml
```

## Run it locally

```powershell
npm install
```

```powershell
npm run dev
```

Before you push, run all the checks: typecheck, lint, tests and build.

```powershell
npm run check
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`. It typechecks, lints, tests and builds the site, then publishes `dist/` to GitHub Pages. One-time setup: go to the repo's **Settings → Pages → Source** and choose **GitHub Actions**.

## Accessibility and motion

- A **Pause motion** button in the nav stops every animation and the 3D loop. The choice is remembered on that device (WCAG 2.2.2).
- `prefers-reduced-motion` starts the page paused.
- Without WebGL2 the hero shows a drawn cross instead of the 3D scene.

## Privacy

- No analytics, cookies or trackers.
- The public contact is `lorelairaras@gmail.com`.
- Client work is described in general terms only. The small screens in the case studies are illustrations, not client data.

## Credits

- Tool icons: [gilbarbara/logos](https://github.com/gilbarbara/logos) by Gil Barbara (CC0-1.0). The logos are trademarks of their owners. See `public/img/icons/icons-credits.json`.
- 3D: three.js (MIT).
- The drawings (sparkles, moons, sigils, butterfly, cat) are original to this site.

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.0.1 | 2026-12-10 | Copy update: target roles (product, project, BA and BSA) and personal details. |
| v1.0.0 | 2026-12-09 | First release. Vite and TypeScript build, 3D pearl cross hero, spec sheet, release notes, ways to work with me, pause-motion control, GitHub Pages workflow. |
