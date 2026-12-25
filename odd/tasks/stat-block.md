# stat-block

Issue #28 (gate-key M3-03, `epic:brand-blocks`), milestone v1.2. Rama `issue/28-stat-block`.
Rutas: `packages/ui/src/components/stat-block.tsx`, `stat-block.stories.tsx`, `stat-block.test.tsx`, `tests/playwright/a11y/stat-block.spec.ts`, `tests/playwright/visual/stat-block.spec.ts`.

## Specs

- S1: `packages/ui/src/components/stat-block.tsx`: `StatBlock` con celdas sobre `Card` (M2-09), cifra `--text-7xl` con `--font-display`, etiqueta `--text-sm` con `--tracking-wide` y filete superior `--primary`; variantes `left` (`stat-block-l`) y `right` (`stat-block-r`); rejilla `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`, celda `min-w-0` y etiqueta `break-words`.
- S2: Sin animación de conteo ni formateo: el valor es texto; el fondo navy es de `Card` (M2-09) y `typography` (M8-01) no entra.
- S3: 1. `getAllByRole('listitem')` cuenta las celdas de `stats` y cada cifra y etiqueta es texto literal.
- S4: 2. `align="left"` pinta `text-left` y `align="right"` `text-right`; la raíz lleva `md:grid-cols-2`, `lg:grid-cols-3`, celda `min-w-0` y etiqueta `break-words` con `+12.000`.
- S5: 3. `argTypes` con `description` en español para `stats` y `align` y stories de 1, 2 y 3 celdas; test con `expect(await axe(container)).toHaveNoViolations()`.
- S6: 4. `tests/playwright/a11y/stat-block.spec.ts` (`blocks-stat-block--default`): axe `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa` sin violaciones, ARIA `__snapshots__/aria/stat-block/` (`light.yml`, `dark.yml`), png `__snapshots__/visual/stat-block/` `maxDiffPixelRatio: 0`, sin enfocables.
- S7: `description.component` en español (mapeo a `.stat-block-l`/`-r`); fila `stat-block` en `docs/components.md`.
- S8: `pnpm vitest run packages/ui/src/components/stat-block.test.tsx` → exit 0; `pnpm playwright test --project=a11y tests/playwright/a11y/stat-block.spec.ts` → `violations` vacío; `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0.

## Tasks

- T1 — Componente `StatBlock` y export (S1, S2): inline, commit `feat(ui): add the StatBlock brand block`.
- T2 — Stories con `argTypes` en español y celdas de 1, 2 y 3 (S5, S7): inline, mismo commit.
- T3 — Vitest con axe (S3, S4, S5): inline, mismo commit.
- T4 — Specs Playwright a11y y visual, ARIA y goldens (S6): inline, mismo commit.
- T5 — Fila en `docs/components.md` (S7): inline, mismo commit.
- T6 — Validación completa, commit, push y PR con `Closes #28` (S8): inline.

## Log

- L1 (2026-12-26, pedido del humano): «mergeada, continúa con #28»
- L2 (decisión): la rejilla va en el `ul` dentro del `Card` y no en la raíz. `cardVariants` es CVA sin `tailwind-merge`, así que su `flex flex-col` base y un `grid` en el mismo elemento pelearían por `display` y ganaría el orden del CSS. La raíz es el `Card` (`data-slot="stat-block"`, con `data-align`), y `md:grid-cols-2`/`lg:grid-cols-3` y `text-left`/`text-right` viven en la lista de celdas; el test los afirma ahí.
- L3 (desviación): los snapshots van planos (`aria/stat-block.yml` y `visual/stat-block-{default,dos-cifras,una-cifra,navy}-{claro,oscuro}.png`) por convención del repo, en lugar de los directorios `aria/stat-block/{light,dark}.yml` y `visual/stat-block/` que nombra la issue. Los nombres E1 `stat-block-l`/`stat-block-r` no se emiten como clase: la alineación es `text-left`/`text-right` y el mapeo queda documentado en la story y en `docs/components.md`.
- L4 (desviación): la aceptación 2 dice «etiqueta `break-words` con `+12.000`»; `+12.000` es la cifra de la primera celda, así que el test afirma las dos cosas por separado: la etiqueta lleva `text-sm tracking-wide break-words` y la celda contiene el texto literal `+12.000` en `font-display text-7xl`.
- L5 (verificación): `pnpm vitest run` → 25 archivos, 188 tests, `Type Errors: no errors` (`stat-block.test.tsx`: 4 tests, uno con axe). `pnpm exec playwright test tests/playwright/a11y/stat-block.spec.ts` → 3 passed, `axe violations: 0` en `default` y en `navy`, y `aria/stat-block.yml` escrito. `pnpm playwright:visual:docker` sobre `stat-block.spec.ts` → 8 goldens nuevos (cuatro stories por dos temas), todos en verde. `pnpm biome ci --diagnostic-level=error` → 0 errores; `pnpm tsc --noEmit` → exit 0; `grep -nE '#[0-9a-fA-F]{3,8}|rgb\('` sobre `stat-block.tsx` y su story → 0 líneas. No se corrió la suite completa de Playwright: el cambio es aditivo (componente nuevo, export nuevo y fila de docs) y ninguna suite existente toca `StatBlock`.
