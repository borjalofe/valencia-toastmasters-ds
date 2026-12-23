# Select: Radix accesible por teclado con las variantes de marca

Tracker: borjalofe/valencia-toastmasters-ds issue #17 ([UPDATE] M2-04). Branch: `issue/17-select`.

## Specs

- S1: "`packages/ui/src/components/select.tsx` sobre `@radix-ui/react-select` con las partes `Select`, `SelectTrigger`, `SelectContent`, `SelectItem` y `SelectSeparator` con `data-slot`. Trigger `--input`, `min-h-11`, foco `--ring`, `aria-invalid` con `--destructive`; popup `--popover` con `--border`; ítem activo `--accent`/`--accent-foreground`; exportado en `packages/ui/src/index.ts`."
- S2: "1. Las partes se re-exportan; el trigger expone `aria-expanded` `false` cerrado y `true` al abrir."
- S3: "2. Teclado: `ArrowDown` mueve, `Enter` selecciona, `Esc` cierra sin cambiar el valor, `Home`/`End` a los extremos; un ítem deshabilitado no se selecciona."
- S4: "3. El test cierra con `expect(await axe(container)).toHaveNoViolations()`."
- S5: "4. `select.stories.tsx` declara `argTypes` con `control`, `options` y `description` en español, y stories por estado."
- S6: "5. `tests/playwright/a11y/select.spec.ts`: axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`) sin violations, ARIA en `__snapshots__/aria/select.yml`, png por estado y tema en `__snapshots__/visual/` (`maxDiffPixelRatio: 0`), y el teclado del punto 2."
- S7: "`parameters.docs.description.component` en español; fila en `docs/components.md` con slug, primitivo `@radix-ui/react-select`, variantes, tokens y suite."
- S8: "`pnpm vitest run packages/ui/src/components/select.test.tsx` → exit 0. `pnpm playwright test --project=a11y tests/playwright/a11y/select.spec.ts` → `violations: 0`. `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0."

Exclusions: "`native-select` (M4-05), `combobox` (M5-12) y sin `onKeyDown` propio."

## Tasks

- T1 (S1, S2, S3, S4): add `@radix-ui/react-select`, write `select.tsx` with the five parts, export from `index.ts`, and `select.test.tsx` first.
- T2 (S5, S7): `select.stories.tsx` with Spanish `argTypes` (`control`, `options`, `description`) and one story per state.
- T3 (S6): Playwright a11y (`select.yml`), keyboard of point 2 in the browser, visual goldens inside the pinned Docker image.
- T4 (S7): row in `docs/components.md`.
- T5 (S8): validation, work-unit commit, PR, CI, plus the independent verification of the new dependency (Risk item 5).

## Log

- L1: user request verbatim: "mergeada, continúa con #17"
- L2: `Select` is the Radix root and renders no DOM node, so it cannot carry `data-slot`; the slot lives on the rendered parts (`select-trigger`, `select-value`, `select-content`, `select-viewport`, `select-item`, `select-separator`).
- L3: the issue's scope names no variant prop, so the trigger keeps one class list like `Input` and `Textarea`; the "variantes de marca" are the token-backed states (invalid, disabled) and the accented active item. No size variants were invented.
- L4: `SelectValue` is exported in addition to the five requested parts because the trigger needs it to show the placeholder, as shadcn does.
- L5: no animation classes on the popup: `tailwindcss-animate` is not installed, so `animate-in`/`animate-out` would be inert names.
- L6: Playwright split by directory (`a11y/`, `keyboard/`, `visual/`) as in #13-#16. While the popup is open Radix hides the trigger value from the accessible name, so the open-state assertions address the trigger by `data-slot`.
- L7: jsdom needs pointer-capture, `scrollIntoView` and `ResizeObserver` stubs for the real Radix behavior; they live in `select.test.tsx` only.
- L8: visual goldens cover four states (`default`, `convalor`, `invalido`, `deshabilitado`) times two themes, generated only inside `mcr.microsoft.com/playwright:v1.49.0-noble`.
- L9: evidence: `pnpm vitest run packages/ui/src/components/select.test.tsx` 5 passed; `pnpm vitest run` 11 files, 119 tests; `pnpm playwright test --project=a11y --project=keyboard` 4 passed with `axe violations: 0`; `pnpm playwright:visual:docker tests/playwright/visual/select.spec.ts` 8 passed; `pnpm tsc --noEmit` exit 0; `pnpm biome ci` 0 errors.
- L10: scope limit: authored changed lines outside the lockfile, which adds 541 more.
- L11: the change landed in one work-unit commit of 658 authored changed lines outside the lockfile; the slice limit is recorded above.
- L12: independent `gentle-ai-verify` confirmed Risk item 5 (the dependency is declared in `packages/ui/package.json`, the lockfile importer matches `^2.5.1`, resolves to 2.5.1, no other manifest changed) and marked S1 to S7 as met. Its scratch runs of the four validation commands were blocked by the pnpm workspace-state check on a copied tree, so the parent repeated the commands at the workspace root: `pnpm vitest run packages/ui/src/components/select.test.tsx` 5 passed, `pnpm tsc --noEmit` exit 0, `pnpm playwright test --project=a11y --project=keyboard` on the select specs 4 passed with `axe violations: 0`, `pnpm playwright:visual:docker tests/playwright/visual/select.spec.ts` 8 passed without updating goldens. Its advisory about the unused `opciones` argType was fixed: the story now renders the items from `args.opciones` and keeps the separator before the last one, and the pixels did not change. A leftover Storybook dev server from this session was holding port 6007 and was stopped.

## Scope limit

645 authored changed lines outside `pnpm-lock.yaml`, above the ~400-line review slice. One work-unit commit carries the primitive, stories, suites, goldens and documentation.
