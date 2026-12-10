# QA execution log

**Version:** v1.0.0 · **Date:** 2026-12-09 · **Build:** Vite 6.4.6 production build, served by `vite preview`

| ID | Check | How | Result |
|---|---|---|---|
| QA-001 | TypeScript, strict | `npm run typecheck` | Pass, 0 errors |
| QA-002 | Lint | `npm run lint` (ESLint 9 + typescript-eslint) | Pass, 0 problems |
| QA-003 | Unit tests TC-001 to TC-008 | `npm test` (Vitest 3.2.7) | Pass, 8 of 8 |
| QA-004 | Production build | `npm run build` | Pass. Main JS 7.8 kB, CSS 23.9 kB, 3D chunk 512 kB (132 kB gzip), loaded lazily |
| QA-005 | Page loads with 3D scene | Built-in browser, 1440 wide | Pass. Canvas mounted, hero renders |
| QA-006 | Console errors | Browser console, errors only | Pass, none |
| QA-007 | Images, resume, favicon, share image resolve under the base path | Script check of all 16 images plus HEAD requests | Pass. 0 broken images, PDF/favicon/share image return 200 |
| QA-008 | Pause motion toggle | Click toggle; read class, `aria-pressed` and label | Pass. `is-paused` set, `aria-pressed="true"`, label "Play motion" |
| QA-009 | Rawr channel | Click CH 08 | Pass. The toast shows its first line |
| QA-010 | No horizontal overflow | `scrollWidth` vs viewport at 1440 | Pass |
| QA-011 | Spec sheet and plans on a phone | Built-in browser at 390x844, `#specs` and `#hire` | Pass. Single column, readable, cat button clear of the content |
| QA-012 | Independent review (separate agent, no part in the build) | Read-only review of code, build and content | 0 blockers, 11 should-fix. Fixed 1-10; item 11 waits on the owner (see below) |
| QA-013 | Review fixes re-verified | Browser at 390x844 on the rebuilt page | Pass. `aria-current="location"` follows the section and clears on unlinked ones; the motion button has no `aria-pressed`; paused shows all content; drag hint hidden on phones; release dates correct; share image 1200x630 PNG |
| QA-014 | Full check after fixes | `npm run check` | Pass. Typecheck, lint, 8 of 8 tests, build |
| QA-015 | tasteskill finish gate | `gate.mjs` on `dist/index.html` | 78 FAIL, mostly its one-section-per-screen and no-neighbour rules. These are deliberate for a long scrolling portfolio, so they are reported, not "fixed" |

## Not yet verified

- The live GitHub Pages URL (checked after the first deploy).
- Screen reader pass (NVDA or VoiceOver) by a person.
- Owner decision: whether offering project work ("Untangle a project") is allowed alongside a full-time role.

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.0.0 | 2026-12-09 | First log, for the Vite + TypeScript release |
