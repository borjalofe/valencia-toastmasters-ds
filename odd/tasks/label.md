# Label: htmlFor obligatorio y marcador de obligatorio accesible

Tracker: borjalofe/valencia-toastmasters-ds issue #15 ([UPDATE] M2-02). Branch: `issue/15-label`.
Spec source: the issue body is canonical; `## Specs` quotes its observable strings verbatim.

## Specs

- S1: "`packages/ui/src/components/label.tsx`: `Label` sin primitiva Radix (`<label>` HTML), `data-slot="label"`, `--foreground` y `htmlFor: string` obligatorio en el tipo; `required` pinta `*` en `--destructive` con `aria-hidden="true"` más `sr-only` \"(obligatorio)\"; variante `row`; exportado en `packages/ui/src/index.ts`."
- S2: "1. `@ts-expect-error` sobre un `<Label>` sin `htmlFor` falla si el tipo deja de exigirlo."
- S3: "2. Con `required`, el `*` lleva `aria-hidden="true"`, existe `sr-only` \"(obligatorio)\", sin entrar en el nombre accesible."
- S4: "3. `row` conserva la asociación `htmlFor`/`id` y 8 px de separación; el test cierra con `expect(await axe(container)).toHaveNoViolations()`."
- S5: "4. `label.stories.tsx` declara `argTypes` con `description` en español para `htmlFor`, `required`, `children` y `variant` (`select`: `default`, `row`)."
- S6: "5. `tests/playwright/a11y/label.spec.ts`: axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`) sin violations, ARIA en `__snapshots__/aria/label.yml`, png por tema en `__snapshots__/visual/` (`maxDiffPixelRatio: 0`), y `Tab` enfoca el control asociado."
- S7: "`parameters.docs.description.component` en español; fila en `docs/components.md` con slug, primitivo `label HTML sin Radix`, variantes, tokens y suite."
- S8: "`pnpm vitest run packages/ui/src/components/label.test.tsx` → exit 0. `pnpm playwright test --project=a11y tests/playwright/a11y/label.spec.ts` → `violations: 0`. `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0."

Exclusions: "Labels flotantes y animación; `field` (M4-01) agrupa label, descripción y error."

## Tasks

- T1 (S1, S2, S3, S4): `packages/ui/src/components/label.tsx`, export in `index.ts`, `label.test-d.ts` and `label.test.tsx` written first (vitest-axe).
- T2 (S5, S7): `label.stories.tsx` with Spanish `argTypes` and one story per state, Spanish component description.
- T3 (S6): Playwright a11y (`label.yml`), keyboard and visual specs; goldens `label-<theme>.png` generated inside the pinned Docker image.
- T4 (S7): row in `docs/components.md`.
- T5 (S8): local validation, work-unit commits, PR, CI.

## Log

- L1: user request verbatim: "implementa #15"
- L2: `required` renders a space text node before the marker: the accessible name computed from contents concatenates children without separators, so without it the field was announced as `Email(obligatorio)` instead of `Email (obligatorio)`. Test pins the spaced name and asserts the `*` stays out of it.
- L3: `label.stories.tsx` ships `Default`, `Obligatorio` and `Fila`; the visual suite covers the three states in both themes (six `label-<state>-<theme>.png`), a superset of the "png por tema" the issue names.
- L4: the harness splits Playwright projects by directory, so the issue's `a11y/label.spec.ts` became `a11y/label.spec.ts` (axe + `label.yml`), `keyboard/label.spec.ts` (Tab focuses the associated control) and `visual/label.spec.ts` (goldens).
- L5: `waitForStorybookA11yRun` first lived locally in `a11y/label.spec.ts` while PR #125 (issue #14) was open; after #125 merged into main the copy was replaced by the import from `tests/playwright/utils/axe.ts`.
- L8: PR #125 merged into main as `bbf4e7f` before this branch was published, so #126 came out in conflict. `packages/ui/src/index.ts` now exports both `input` and `label` and the `docs/components.md` table keeps both rows. History was not rewritten: main was merged into `issue/15-label` because the shell guard blocks rewriting a published branch.
- L6: evidence — vitest `label.test.tsx` 5 passed, `label.test-d.ts` 2 passed (typecheck clean); `pnpm playwright test --project=a11y tests/playwright/a11y/label.spec.ts` 2 passed with `axe violations: 0`; `keyboard/label.spec.ts` 1 passed; `pnpm playwright:visual:docker tests/playwright/visual/label.spec.ts` 6 passed; `pnpm biome ci` 0 errors (22 pre-existing warnings); `pnpm tsc --noEmit` exit 0.
- L7: scope limit — the unit lands as one commit of 418 authored lines, above the ~400-line review line. Boundary chosen: component, unit and type suites, stories, the three Playwright specs with their six goldens and the docs row travel together because the issue's acceptance ties them to one M2-02 unit; there is no smaller independent behavior to split out.
