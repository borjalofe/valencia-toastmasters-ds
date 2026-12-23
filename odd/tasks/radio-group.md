# RadioGroup: nombre obligatorio y selección por flechas

Tracker: borjalofe/valencia-toastmasters-ds issue #19 ([UPDATE] M2-06). Branch: `issue/19-radio-group`.

## Specs

- S1: "`packages/ui/src/components/radio-group.tsx` sobre `@radix-ui/react-radio-group`: `RadioGroup` con `role="radiogroup"` y `RadioGroupItem`, con `data-slot`; el tipo exige `aria-label` o `aria-labelledby`; ítem de 44 px, borde `--input`, `--primary` en borde y punto cuando está elegido, foco `--ring`; exportado en `packages/ui/src/index.ts`."
- S2: "1. El tipo exige `aria-label` o `aria-labelledby`: `@ts-expect-error` sobre un grupo sin nombre falla si se relaja."
- S3: "2. Las flechas mueven foco y selección; `Tab` entra y sale en una parada."
- S4: "3. Un ítem `disabled` no se selecciona ni recibe foco; el test cierra con `expect(await axe(container)).toHaveNoViolations()`."
- S5: "4. `radio-group.stories.tsx` declara `argTypes` con `control`, `options` y `description` en español."
- S6: "5. `tests/playwright/a11y/radio-group.spec.ts`: axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`) sin violations, ARIA en `__snapshots__/aria/radio-group.yml`, png por estado y tema en `__snapshots__/visual/` (`maxDiffPixelRatio: 0`), y teclado (`Tab`, `ArrowDown`, `Tab` sale)."
- S7: "`parameters.docs.description.component` en español; fila en `docs/components.md` con slug, primitivo `radio-group de Radix`, variantes, tokens y suite."
- S8: "`pnpm vitest run packages/ui/src/components/radio-group.test.tsx` → exit 0. `pnpm playwright test --project=a11y tests/playwright/a11y/radio-group.spec.ts` → `violations: 0`. `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0. Evidencia esperada: salida de Vitest y Playwright con `violations: 0` y rutas `radio-group.yml`, `radio-group-*.png`."

Exclusions: "Tarjetas seleccionables, `checkbox` (M2-05) y `onKeyDown` propio."

## Tasks

- T1 (S1, S2, S3, S4): add `@radix-ui/react-radio-group`, write `radio-group.tsx`, export from `index.ts`, and the unit and type tests first.
- T2 (S5, S7): `radio-group.stories.tsx` with Spanish `argTypes` (`control`, `options`, `description`) and one story per state.
- T3 (S6): Playwright a11y (`radio-group.yml`), keyboard (`Tab`, `ArrowDown`, `Tab`) and visual goldens inside the pinned Docker image.
- T4 (S7): row in `docs/components.md`.
- T5 (S8): validation, work-unit commit, PR, CI, plus the independent verification of the new dependency (Risk item 5).

## Log

- L1: user request verbatim: "mergeada, continúa con #19"
- L2: the name requirement is a union: `RadioGroupProps` omits Radix's `aria-label` and `aria-labelledby` and adds `{ "aria-label": string; "aria-labelledby"?: string } | { "aria-label"?: string; "aria-labelledby": string }`, so a group with neither fails at compile time; `radio-group.test-d.ts` keeps the `@ts-expect-error` case.
- L3: Radix already renders `role="radiogroup"` on the root; the component restates it so the role is visible in the source, and keeps `data-slot` on the rendered parts: `radio-group`, `radio-group-item`, `radio-group-circle`, `radio-group-indicator`, `radio-group-dot`.
- L4: as in Checkbox, the 44 px root (`size-11`) receives the focus while the 18 px circle paints the states: `border-input`, checked `group-data-[state=checked]:border-primary`, focus ring `group-focus-visible:ring-ring/50`, disabled `--muted`/`--muted-foreground` with no opacity class, and the dot in `bg-primary`.
- L5: upstream finding: `@radix-ui/react-radio-group` defers the roving-focus move with `setTimeout` and clicks the focused item only while the arrow key is still down, so a synthetic press with no delay moves focus without changing the selection (radix-ui/primitives issue 4094). The unit test holds the key across a 20 ms tick and the Playwright keyboard spec presses with `delay: 80`; both then observe focus and selection moving together. No `onKeyDown` of our own was added.
- L6: the story args include `"aria-label"` because `Meta` type-checks the component props against the args, and `RadioGroupProps` now requires a name; the story also keeps the group uncontrolled (`defaultValue`) so the arrow keys and `Tab` behave as in production.
- L7: Playwright split by directory (`a11y/`, `keyboard/`, `visual/`) as in #13-#18. `radio-group.yml` was written by the runner on the first pass (`radiogroup "Canal"` with the three radios and their labels) and the rerun passed.
- L8: evidence: `pnpm vitest run packages/ui/src/components/radio-group.test.tsx` 5 passed; `pnpm playwright test --project=a11y --project=keyboard` on the radio-group specs 4 passed with `axe violations: 0`; `pnpm playwright:visual:docker tests/playwright/visual/radio-group.spec.ts` 8 passed after generating the eight goldens; `pnpm tsc --noEmit` exit 0; `pnpm biome ci` 0 errors.

## Scope limit

526 authored changed lines outside `pnpm-lock.yaml` (479 of them code, tests, stories, goldens and docs), above the ~400-line review slice. One work-unit commit carries the primitive, stories, suites, goldens and documentation.
