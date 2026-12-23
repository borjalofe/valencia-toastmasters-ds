# Switch: estado anunciado, pista de marca y área táctil de 44 px

Tracker: borjalofe/valencia-toastmasters-ds issue #20 ([UPDATE] M2-07). Branch: `issue/20-switch`.

## Specs

- S1: "`packages/ui/src/components/switch.tsx` sobre `@radix-ui/react-switch`, `data-slot="switch"`, con `role="switch"`; raíz `size-11` (44 px) con pista de 40×24 px y pulgar de 16 px de recorrido; foco `--ring`; `disabled` en `--muted`/`--muted-foreground`; exportado en `packages/ui/src/index.ts`."
- S2: "1. `Space` y el click alternan `aria-checked`; `switch.tsx` no escribe `aria-checked` propio."
- S3: "2. La pista apagada es `--brand-surface-500` y la encendida `--primary`; el pulgar pasa de `--brand-ink-900` a `--primary-foreground`."
- S4: "3. El nombre accesible viene de `Label htmlFor`; el test cierra con `expect(await axe(container)).toHaveNoViolations()`."
- S5: "4. `switch.stories.tsx` declara `argTypes` con `control` y `description` en español."
- S6: "5. `tests/playwright/a11y/switch.spec.ts`: axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`) sin violations, ARIA en `__snapshots__/aria/switch.yml`, png por estado y tema en `__snapshots__/visual/` (`maxDiffPixelRatio: 0`), y teclado (`Tab`, `Space`, `Tab` sale)."
- S7: "`parameters.docs.description.component` en español con la diferencia frente a `checkbox`; fila en `docs/components.md` con slug, primitivo `@radix-ui/react-switch`, variantes, tokens y suite."
- S8: "`pnpm vitest run packages/ui/src/components/switch.test.tsx` → exit 0. `pnpm playwright test --project=a11y tests/playwright/a11y/switch.spec.ts` → `violations: 0`. `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0. Evidencia esperada: salida de Vitest y Playwright con `violations: 0` y rutas `switch.yml`, `switch-*.png`."

Exclusions: "No sustituye a `checkbox` (M2-05); `toggle` es M4-08."

## Tasks

- T1 (S1, S2, S3, S4): add `@radix-ui/react-switch`, write `switch.tsx`, export from `index.ts`, and `switch.test.tsx` first.
- T2 (S5, S7): `switch.stories.tsx` with Spanish `argTypes` (`control`, `description`), a component description that names the difference from `checkbox`, and one story per state.
- T3 (S6): Playwright a11y (`switch.yml`), keyboard (`Tab`, `Space`, `Tab`), visual goldens inside the pinned Docker image.
- T4 (S7): row in `docs/components.md`.
- T5 (S8): validation, work-unit commit, PR, CI, plus the independent verification of the new dependency (Risk item 5).

## Log

- L1: user request verbatim: "mergeada, continúa con #20"
- L2: `@theme inline` exports only `--color-brand-surface-200`, so the off track and the off thumb read the brand swatches through arbitrary values: `bg-[var(--brand-surface-500)]` and `bg-[var(--brand-ink-900)]`, the same shape the select content uses for `max-h-[var(--radix-select-content-available-height)]`. The tokens package stays untouched.
- L3: the component writes no `aria-checked`: Radix publishes it on the `role="switch"` root, and the test only reads it. `data-slot` covers the rendered parts: `switch`, `switch-track`, `switch-thumb`.
- L4: the focus ring draws around the 40×24 track while the focusable element is the 44 px root, so the ring sits inside the touch target, as in Checkbox.
- L5: the 16 px travel is `data-[state=checked]:translate-x-4` on the Radix thumb, which carries its own `data-state`.
- L6: the unit test clicks the switch first, which leaves the focus on it; the Space assertions read that focus instead of tabbing away. The first draft tabbed after the click and Space went to the next element, so it never toggled.
- L7: Playwright split by directory (`a11y/`, `keyboard/`, `visual/`) as in #13-#19. `switch.yml` was written by the runner on the first pass (`switch "Recibir recordatorios"` plus its label text) and the rerun passed. Four visual states: `default`, `encendido`, `deshabilitado`, `deshabilitadoencendido`.
- L8: evidence: `pnpm vitest run packages/ui/src/components/switch.test.tsx` 4 passed; `pnpm playwright test --project=a11y --project=keyboard` on the switch specs 3 passed with `axe violations: 0`; `pnpm playwright:visual:docker tests/playwright/visual/switch.spec.ts` 8 passed after generating the eight goldens, and 8 passed again without updates; `pnpm tsc --noEmit` exit 0; `pnpm biome ci` 0 errors.
