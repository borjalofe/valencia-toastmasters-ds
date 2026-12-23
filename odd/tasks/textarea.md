# Textarea: misma capa de borde que input y redimensión vertical

Tracker: borjalofe/valencia-toastmasters-ds issue #16 ([UPDATE] M2-03). Branch: `issue/16-textarea`.

## Specs

- S1: "`packages/ui/src/components/textarea.tsx`: shadcn sin primitiva Radix (`<textarea>` HTML), `data-slot=\"textarea\"`, misma capa de borde que `input` (`--input`, `--ring`, `--destructive`, `--muted`), `min-h-22`, `resize-y` sin `resize-x` ni `resize`; exportado en `packages/ui/src/index.ts`."
- S2: "1. `textarea.tsx` comparte con `input.tsx` los tokens `--input`, `--ring`, `--destructive` y `--muted`."
- S3: "2. Las clases incluyen `min-h-22` y `resize-y`; no aparecen `resize-x`, `resize`, `overflow-hidden` ni altura fija."
- S4: "3. Un valor largo hace scroll interno: `scrollHeight` mayor que `clientHeight`; el test cierra con `expect(await axe(container)).toHaveNoViolations()`."
- S5: "4. `textarea.stories.tsx` declara `argTypes` con `control` y `description` en español por prop, y una story por estado."
- S6: "5. `tests/playwright/a11y/textarea.spec.ts`: axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`) sin violations, ARIA en `__snapshots__/aria/textarea.yml`, png por estado y tema en `__snapshots__/visual/` (`maxDiffPixelRatio: 0`), y teclado (`Tab`, `Enter` y `Tab` sale)."
- S7: "`parameters.docs.description.component` en español; fila en `docs/components.md` con slug, primitivo `textarea sin Radix`, variantes, tokens y suite."
- S8: "`pnpm vitest run packages/ui/src/components/textarea.test.tsx` → exit 0. `pnpm playwright test --project=a11y tests/playwright/a11y/textarea.spec.ts` → `violations: 0`. `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0."

Exclusions: "Autosize, contador y `aria-describedby` (`field` M4-01); no se reimplementa `input` (M2-01)."

## Tasks

- T1 (S1, S2, S3, S4): `textarea.tsx`, export in `index.ts`, `textarea.test.tsx` written first (vitest-axe, token parity with `input.tsx`).
- T2 (S5, S7): `textarea.stories.tsx` with Spanish `argTypes` and one story per state plus the Spanish component description.
- T3 (S6): Playwright a11y (`textarea.yml`), keyboard and visual specs; goldens inside the pinned Docker image; the internal-scroll proof runs in the browser because jsdom has no layout.
- T4 (S7): row in `docs/components.md`.
- T5 (S8): local validation, work-unit commit, PR, CI.

Scope limit: 433 authored changed lines in one commit, above the ~400-line review slice. The slice stays together because component, stories, tests, goldens and the docs row describe one behavior.

## Log

- L1: user request verbatim: "mergeada, continúa con #16"
- L2: Playwright split by directory (`a11y/`, `keyboard/`, `visual/`) as in #13, #14 and #15, although the issue names only `a11y/textarea.spec.ts`. The internal-scroll proof (`scrollHeight > clientHeight`) runs in `a11y/textarea.spec.ts` against the `ValorLargo` story, because jsdom has no layout; the unit test keeps the long value and the axe check.
- L3: visual goldens cover four states (`default`, `valorlargo`, `invalido`, `deshabilitado`) times two themes, generated only inside `mcr.microsoft.com/playwright:v1.49.0-noble`.
- L4: evidence on `issue/16-textarea`: `pnpm vitest run packages/ui/src/components/textarea.test.tsx` 4 passed; `pnpm playwright test --project=a11y --project=keyboard` 4 passed with `axe violations: 0`; `pnpm playwright:visual:docker tests/playwright/visual/textarea.spec.ts` 8 passed after generating the eight goldens; `pnpm tsc --noEmit` exit 0; `pnpm biome ci` 0 errors (25 warnings, all pre-existing rules in the new files).
