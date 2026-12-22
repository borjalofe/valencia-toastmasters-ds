# Lighthouse audit of the Storybook sheet and the smoke route with explicit thresholds

Tracker: borjalofe/valencia-toastmasters-ds issue #11 ([UPDATE] M1-11). Branch: `issue/11-lighthouse-audit`.
Spec source: the issue body is canonical; `## Specs` quotes its observable strings verbatim.

## Specs

- S1: `tests/playwright/utils/lighthouse.ts` with the threshold table per page and `tests/playwright/a11y/lighthouse.spec.ts` inside the `a11y` project, auditing two URLs: the Storybook sheet served by `webServer` and the smoke route `/` of `apps/web`.
- S2: Thresholds: `accessibility` 100, `performance` >= 90, `best-practices` >= 95, `seo` >= 95, `largest-contentful-paint` <= 2500 ms, `cumulative-layout-shift` <= 0.1.
- S3: `lighthouse.ts` exports the six thresholds and fails with a message naming the URL and the failing metric.
- S4: The spec runs in `--project=a11y` and audits the two URLs in one test each.
- S5: `accessibility` is 100 on both URLs and the other five metrics meet their threshold.
- S6: Removing an `aria-label` from the smoke story makes the Lighthouse spec fail.
- S7: Expected evidence: Playwright output with the six values per URL and `tests/playwright/utils/lighthouse.ts` in the diff.
- S8: Documentation: Lighthouse section with the threshold table and why it is measured per page and never per component, in the Playwright test policy ADR (`docs/adr/0002-politica-de-tests.md` in the issue; the file on main is `docs/adr/0005-politica-de-tests.md`).
- S9: Validation: `pnpm playwright test --project=a11y tests/playwright/a11y/lighthouse.spec.ts` exit 0 and `pnpm tsc --noEmit` exit 0.

Exclusions: audits per component (Lighthouse is never run on an isolated component); the rest of the axe suite (M1-08); page performance budgets (M10).

## Tasks

- T1 (S1-S3): `tests/playwright/utils/lighthouse.ts` with the threshold table, the Lighthouse runner and the failure message naming URL and metric; add the Lighthouse devDependencies.
- T2 (S1, S4-S6): smoke story served by the Storybook sheet, `tests/playwright/a11y/lighthouse.spec.ts` with one test per URL, ARIA golden if the harness golden changes.
- T3 (S8): Lighthouse section in the test policy ADR (number deviation recorded) and README updates if a user action changed.
- T4 (S7, S9): local validation (Lighthouse spec, mutation check, `tsc`, `biome`, `vitest`), work-unit commit, PR, native review.

## Log

- L1: user request verbatim: "implementa #11"
