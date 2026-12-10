# Lorelai Raras (Rory): portfolio

**Version:** v2.2.0 · **Live:** https://lorelairaras.github.io/Professional-Portfolio/

A portfolio for a business systems analyst, in two spaces: professional (home, projects, work samples) and personal (learning, garden). The look is dark gothic: an interactive 3D pearl cross, channel tiles, a spec sheet that pitches me like a product, and a cat that says rawr.

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Build | [Vite 6](https://vite.dev) | Fast dev server; outputs a static `dist/` for GitHub Pages |
| Language | TypeScript 5.7 (strict, `noUncheckedIndexedAccess`) | Type safety with no runtime cost |
| 3D | [three.js](https://threejs.org) r170 | Loaded in its own chunk only when WebGL2 is available and the page is idle |
| Styles | Plain CSS with custom properties (`src/styles/`) | No framework is needed for a small static site |
| Tests | Vitest | Unit tests for the pure helpers in `src/lib` and the samples renderer |
| Shared parts | Vite plugin (`scripts/pages.ts`) | One nav, footer and project list, filled into every page at build |
| Samples | [marked](https://marked.js.org) (MIT), at build time only | Renders the markdown work samples into `samples/index.html`; no runtime cost |
| Quality | ESLint 9 (typescript-eslint), Prettier 3 | Run with `npm run lint` and `npm run format` |
| Hosting | GitHub Pages via GitHub Actions | Free. Every push to `main` is checked, then deployed |
| Fonts | Google Fonts: UnifrakturMaguntia, Instrument Serif, Hanken Grotesk | The only third-party request |

Every tool above is free. There are no paid services, analytics or tracking.

## File structure

```
├── index.html               home: hero, competencies, selected work, roles, experience
├── projects/index.html      case studies and proposals
├── samples/index.html       the work samples page (filled in at build)
├── learning/index.html      toolbox by competency and all courses
├── garden/index.html        field notes, the site's release notes, interests
├── content/projects.ts      project data: cards on home, case studies on projects/
├── partials/sprite.html     shared SVG ornaments, including the sigil
├── scripts/pages.ts         Vite plugin for the shared nav, footer and project parts
├── scripts/samples.ts       Vite plugin that renders the samples from markdown
├── public/                  copied to the site as-is
│   ├── 404.html
│   ├── favicon.svg
│   ├── share.png            social preview image (1200x630)
│   ├── LorelaiRaras-Resume.pdf
│   ├── samples/             six work samples (*_vMAJOR.MINOR.PATCH.md) and two BPMN diagrams
│   └── img/                 profile photo and tool icons
├── src/
│   ├── main.ts              home page entry: starts every feature, lazy-loads the 3D scene
│   ├── page.ts              entry for the other pages
│   ├── lib/                 pure helpers (motion state, DOM queries, random, scroll progress)
│   ├── features/            page behaviour (stars, reveal and nav spy, interactions, rawr, phone menu)
│   ├── scene/pearlCross.ts  the three.js hero scene
│   └── styles/              main.css, components.css, pages.css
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
- The work samples describe a fictional company (Pearl & Paw Tea). No client or employer material is used.



## Credits

- Tool icons: [gilbarbara/logos](https://github.com/gilbarbara/logos) by Gil Barbara (CC0-1.0). The logos are trademarks of their owners. See `public/img/icons/icons-credits.json`.
- 3D: three.js (MIT).
- The drawings (sparkles, moons, sigils, butterfly, cat) are original to this site.

## Changelog

| Version | Date | Change |
|---|---|---|
| v2.2.0 | 2026-12-10 | Experience update: four client products as case studies, cross-product and AI-assisted delivery, eight competencies and an eight-phase delivery process. Toolbox regrouped; "Resume" spelling. |
| v2.1.0 | 2026-12-10 | Added the digital business card onboarding project (internship) as a card and case study. |
| v2.0.1 | 2026-12-10 | Corrections: the membership system is live client work, and the analyst role runs from January 2026. |
| v2.0.0 | 2026-12-10 | Restructure into professional and personal spaces: new hero, core competencies, project cards with role and phase, a projects page with case studies, learning and garden pages, a phone menu, and a redrawn sigil. Sample fixes from an independent review. |
| v1.1.0 | 2026-12-10 | Added the work samples page (six documents written to recognised standards), a Where I fit section, Field notes, analyst and delivery role cards, and an availability call to action. |
| v1.0.1 | 2026-12-10 | Copy update: target roles (product, project, BA and BSA) and personal details. |
| v1.0.0 | 2026-12-09 | First release. Vite and TypeScript build, 3D pearl cross hero, spec sheet, release notes, ways to work with me, pause-motion control, GitHub Pages workflow. |
