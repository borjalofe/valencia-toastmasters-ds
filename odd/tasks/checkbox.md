# Checkbox: estados marcado, indeterminado y área táctil de 44 px

Tracker: borjalofe/valencia-toastmasters-ds issue #18 ([UPDATE] M2-05). Branch: `issue/18-checkbox`.

## Specs

- S1: "`packages/ui/src/components/checkbox.tsx` sobre `@radix-ui/react-checkbox`, `data-slot="checkbox"`: raíz `size-11` (44 px) con caja de 18 px dentro, borde `--input`, relleno `--primary` con glifo `--primary-foreground` en marcado e indeterminado, foco `--ring`, `disabled` en `--muted`/`--muted-foreground` sin opacidad; exportado en `packages/ui/src/index.ts`."
- S2: "1. `checked="indeterminate"` llega al DOM como `aria-checked="mixed"` y `checkbox.tsx` no escribe `aria-checked`."
- S3: "2. Marcado y guion son iconos distintos; la raíz lleva `size-11` y la caja 18 px."
- S4: "3. Con `Label htmlFor` e `id` el nombre accesible coincide, con `gap-2` (8 px)."
- S5: "4. El test cierra con `expect(await axe(container)).toHaveNoViolations()`; las stories declaran `argTypes` con `control` y `description` en español."
- S6: "5. `tests/playwright/a11y/checkbox.spec.ts`: axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`) sin violations, ARIA en `__snapshots__/aria/checkbox.yml`, png por estado y tema en `__snapshots__/visual/` (`maxDiffPixelRatio: 0`), y teclado (`Tab`, `Space` alterna, `Tab` sale)."
- S7: "`parameters.docs.description.component` en español; fila en `docs/components.md` con slug, primitivo `@radix-ui/react-checkbox`, variantes, tokens y suite."
- S8: "`pnpm vitest run packages/ui/src/components/checkbox.test.tsx` → exit 0. `pnpm playwright test --project=a11y tests/playwright/a11y/checkbox.spec.ts` → `violations: 0`. `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0."

Exclusions: "No escribe `aria-checked` propio; `radio-group` es M2-06."

## Tasks

- T1 (S1, S2, S3, S4, S5): add `@radix-ui/react-checkbox`, write `checkbox.tsx`, export from `index.ts`, and `checkbox.test.tsx` first.
- T2 (S5, S7): `checkbox.stories.tsx` with Spanish `argTypes` (`control`, `description`) and one story per state.
- T3 (S6): Playwright a11y (`checkbox.yml`), keyboard (`Tab`, `Space`, `Tab`), visual goldens inside the pinned Docker image.
- T4 (S7): row in `docs/components.md`.
- T5 (S8): validation, work-unit commit, PR, CI, plus the independent verification of the new dependency (Risk item 5).

## Log

- L1: user request verbatim: "mergeada, continúa con #18"
- L2: `data-slot` lives on the rendered parts: `checkbox` on the Radix root, plus `checkbox-box` and `checkbox-indicator`.
- L3: the component writes no `aria-checked`; the test pins `aria-checked="mixed"` for `checked="indeterminate"`, a value only Radix publishes, and `checkbox.tsx` writes no `aria-checked` attribute in JSX (the word appears only in its doc comment).
- L4: the two glyphs (check and dash) are distinct paths rendered inside the Radix indicator and toggled with `group-data-[state=indeterminate]`; jsdom applies no CSS, so the test pins the two paths and the visibility classes.
- L5: the focus ring sits on the 18 px box through `group-focus-visible`, because the focusable button is the 44 px root.
- L6: `indeterminate` can only be controlled, while the checked story stays uncontrolled so Space can toggle it; the `unchecked` story is the one the keyboard spec drives.
- L7: Playwright split by directory (`a11y/`, `keyboard/`, `visual/`) as in #13-#17. `checkbox.yml` was written by the runner on the first pass and the rerun passed.
- L8: the disabled state drops opacity entirely and uses `--muted` with `--muted-foreground`, as the issue requires.
- L9: evidence: `pnpm vitest run packages/ui/src/components/checkbox.test.tsx` 5 passed; `pnpm vitest run` 12 files, 124 tests, no type errors; `pnpm playwright test --project=a11y --project=keyboard` on the checkbox specs 3 passed with `axe violations: 0`; `pnpm playwright:visual:docker tests/playwright/visual/checkbox.spec.ts` 8 passed after generating the eight goldens; `pnpm tsc --noEmit` exit 0; `pnpm biome ci` 0 errors.
- L10: independent `gentle-ai-verify` marked S1 to S8 met (the four commands exit 0 in the repository root; `axe violations: 0`, 3 passed) and confirmed Risk item 5: declared in `packages/ui/package.json`, lockfile importer specifier `^1.4.6`, resolved 1.4.6, no other manifest changed, lockfile diff 47 insertions and 0 deletions. It could not run the Docker visual suite, which stays parent-owned: 8 goldens passed there without updates. It repeated the #17 finding that a copied scratch tree aborts on the pnpm workspace state check, and needed `PLAYWRIGHT_BROWSERS_PATH` for its clean `HOME`.

## Scope limit

450 authored changed lines outside `pnpm-lock.yaml`, above the ~400-line review slice. One work-unit commit carries the primitive, stories, suites, goldens and documentation.
