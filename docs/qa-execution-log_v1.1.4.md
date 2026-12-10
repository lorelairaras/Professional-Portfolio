# QA execution log

**Version:** v1.1.4 · **Date:** 2026-12-10 · **Build:** Vite 6.4.6 production build, served by `vite preview` on port 4190

Covers site v2.2.0: five pages, shared nav and footer, project cards, work samples. Earlier runs are in `qa-execution-log_v1.0.0.md`.

| ID | Check | How | Result |
|---|---|---|---|
| QA-016 | TypeScript, strict | `npm run typecheck` | Pass, 0 errors |
| QA-017 | Lint | `npm run lint` | Pass, 0 problems |
| QA-018 | Unit tests TC-001 to TC-021 | `npm test` (Vitest 3.2.7) | Pass, 21 of 21 (after review fixes) |
| QA-019 | Production build, five pages | `npm run build` | Pass. Home, projects, samples, learning and garden built; 3D chunk still lazy |
| QA-020 | Placeholders filled | Fetch each built page; search for `<!--nav`, `footer`, `projects`, `samples`, `sprite` | Pass, none left |
| QA-021 | One h1 per page, no duplicate ids | DOM check of each built page | Pass |
| QA-022 | Links, images and anchors | HEAD request for every local link and image; every `#id` and cross-page `page/#id` resolved | Pass. 0 broken |
| QA-023 | No horizontal overflow | Each page in a frame at 320, 390, 768 and 1440 wide | Pass, 20 of 20 |
| QA-024 | Phone menu | 390x844: open, links listed in two spaces, `aria-current="page"` on the current page | Pass |
| QA-025 | Console errors | Browser console on home, projects, learning, garden | Pass, none |
| QA-026 | Independent review | Separate agent with no part in the build; read-only | 0 blockers, 12 findings (6 medium, 6 low). Privacy, links, headings, contrast and the phone menu passed |
| QA-027 | Review fixes | Sample cross-references (TC-003 branch, DL-03 refund rule, queue median, BR-005), softened case-study claims, one sprite svg, stronger tests TC-016, TC-020, TC-021, version 2.0.0 everywhere, finite preview animation, dead CSS removed | Fixed 1-5 and 7-12. Item 6 partly: labels reworded, owner to confirm |
| QA-028 | Full check after fixes | `npm run check` | Pass. Typecheck, lint, 21 of 21 tests, build |
| QA-029 | Owner corrections | Membership system shown as live client delivery; one Business Systems Analyst role from January 2026 | Pass. No "Intern" label left on the built pages; `npm run check` passes, 21 of 21 tests |
| QA-030 | Digital business card project | Card on home, case study on projects; five cards with the last one full width in two columns; overflow check at 320, 390, 768, 1440 on both pages; `npm run check` | Pass. 21 of 21 tests, no overflow |
| QA-031 | Experience update | Four client products as case studies, cross-product and AI-assisted delivery sections, eight competencies, eight-phase process, toolbox regrouped, "Resume" spelling; links, ids and overflow at 320, 390, 768, 1024, 1440 | Pass |
| QA-032 | Independent review | Separate agent checked claims against the owner's facts | 13 findings, 0 high. Fixed 1-6 and 8-13 (ongoing work no longer reads as finished, only the live-verified fix listed as verified, no invented progress bar, contrast on the Rawr card). Item 7 was not an issue: Hostinger and Bitbucket are in the owner's facts |
| QA-033 | Full check after fixes | `npm run check` | Pass, 21 of 21 tests |
| QA-034 | LifeOS project | Card on home (six cards, three even rows in two columns) linking to `projects/#lifeos`; case study with "Open LifeOS" and source links, both opening in a new tab with `rel="noopener"`; `npm run check` | Pass. 21 of 21 tests; links found in the built pages. Visual check in the preview pane not possible (pane hidden), so layout is checked from the built HTML only |

## Not yet verified

- Screen reader pass (NVDA or VoiceOver) by a person.
- The live GitHub Pages site after this push.
- The LifeOS card seen in a browser at 320, 390, 768 and 1440 wide.

## Changelog

| Version | Date | Change |
|---|---|---|
| v1.1.4 | 2026-12-10 | Added QA-034 for the LifeOS project card and case study |
| v1.1.3 | 2026-12-10 | Added QA-031 to QA-033 for the experience update |
| v1.1.2 | 2026-12-10 | Added QA-030 for the digital business card project |
| v1.1.1 | 2026-12-10 | Added QA-029 for the owner's corrections to role dates and the membership system status |
| v1.1.0 | 2026-12-10 | Checks for the five-page restructure, shared parts and project cards (QA-016 to QA-026) |
