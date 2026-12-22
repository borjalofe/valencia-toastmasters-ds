# Input: borde --input, foco --ring y estado inválido accesible

Tracker: borjalofe/valencia-toastmasters-ds issue #14 ([UPDATE] M2-01). Branch: `issue/14-input`.
Spec source: the issue body is canonical; `## Specs` quotes its observable strings verbatim.

## Specs

- S1: "`packages/ui/src/components/input.tsx`: `Input` de shadcn sin primitiva Radix (`<input>` HTML), `data-slot="input"`, borde `--input`, `--background`, `min-h-11` (44 px), foco `--ring`, `aria-invalid` con `--destructive`, `disabled` en `--muted`; exportado en `packages/ui/src/index.ts`."
- S2: "1. `input.tsx` enlaza `--input` y `--background`, no usa `--border`, y `disabled` aplica `--muted`."
- S3: "2. `aria-invalid=\"true\"` aplica `--destructive` y conserva el anillo `--ring`; `getByLabelText(\"Email\")` resuelve el campo."
- S4: "3. `min-h-11` es la única clase de altura; el test cierra con `expect(await axe(container)).toHaveNoViolations()`."
- S5: "4. `input.stories.tsx` declara `argTypes` con `control`, `options` y `description` en español por prop pública, y una story por estado."
- S6: "5. `tests/playwright/a11y/input.spec.ts`: axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`) sin violations, ARIA en `__snapshots__/aria/input.yml`, png por estado y tema en `__snapshots__/visual/` (`maxDiffPixelRatio: 0`), y teclado (`Tab`, `keyboard.type`, `Tab` sale)."
- S7: "`parameters.docs.description.component` en español; fila en `docs/components.md` con slug, primitivo `input HTML sin Radix`, variantes, tokens y suite."
- S8: "`pnpm vitest run packages/ui/src/components/input.test.tsx` → exit 0. `pnpm playwright test --project=a11y tests/playwright/a11y/input.spec.ts` → `violations: 0`. `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0."

Exclusions: "Validación y `aria-describedby` (`field` M4-01, `form` M4-02); `input-group` M4-03, `input-otp` M4-04, `native-select` M4-05."

## Tasks

- T1 (S1, S2, S3, S4): `packages/ui/src/components/input.tsx`, export in `index.ts`, `input.test.tsx` written first (vitest-axe).
- T2 (S5, S7): `input.stories.tsx` with reviewer controls and one story per state, Spanish component description.
- T3 (S6): Playwright a11y (`input.yml`), keyboard and visual specs; goldens `input-<state>-<theme>.png` generated inside the pinned Docker image.
- T4 (S7): row in `docs/components.md`.
- T5 (S8): local validation, work-unit commits, PR, CI.

## Log

- L1: user request verbatim: "implementa #14"
- L2: `Input` renders the native `<input>` with an authored class list, no Radix primitive and no class-merge library (same decision as #13). `aria-invalid` only turns the border destructive (`aria-invalid:border-destructive`) so the `--ring` focus ring stays; `disabled` adds `disabled:bg-muted`; `min-h-11` is the sole height utility, and the suite fails if any `h-*` class sneaks in.
- L3: stories ship four states (`Default`, `ConValor`, `Invalido`, `Deshabilitado`) and every public prop has an `argTypes` entry with `control`, `options` where the prop is a set and a Spanish `description`. The layout object lives in the module-level `STORY_LAYOUT` constant, though the `biome-quality` plugin still flags the `style` prop inside the `render` arrow, the same warning the existing Button stories carry.
- L4: S6 names a single `tests/playwright/a11y/input.spec.ts`, but the harness splits projects by directory, so axe plus `input.yml` live in `a11y/input.spec.ts`, the Tab/type/Tab path in `keyboard/input.spec.ts` and the goldens in `visual/input.spec.ts`. `waitForStorybookA11yRun` moved from `button.spec.ts` to `utils/axe.ts` so both specs share one wait, and `checkA11y` now logs `axe violations: N` to give the count as evidence.
- L5: the six `input-<state>-<theme>.png` goldens (default, invalid, disabled times claro and oscuro) were generated only inside `mcr.microsoft.com/playwright:v1.49.0-noble` with `pnpm playwright:visual:docker`, and measure 288x45 px, 8-bit RGB.
- L6: evidence: `pnpm vitest run packages/ui/src/components/input.test.tsx` 5 passed; `pnpm playwright test --project=a11y --project=keyboard` 13 passed with `axe violations: 0` on both axe specs; `pnpm playwright:visual:docker` 6 passed against the stored goldens; `pnpm biome ci` 0 errors; `pnpm tsc --noEmit` clean.
- Scope limit: the slice of #14 changes 434 authored lines across 2 commits, slightly above the ~400 that protect review; the overshoot is the documented Playwright split (a11y, keyboard, visual) plus the shared axe wait, and M2-01 is one atomic backlog unit with no cut that keeps the suites green.
