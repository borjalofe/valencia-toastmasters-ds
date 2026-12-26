# expander-list

Issue #30 (gate-key M3-05, `epic:brand-blocks`), milestone v1.2. Rama `issue/30-expander-list`.
Rutas: `packages/ui/src/components/expander-list.tsx`, `expander-list.stories.tsx`, `expander-list.test.tsx`, `tests/playwright/a11y/expander-list.spec.ts`, `tests/playwright/keyboard/expander-list.spec.ts`, `tests/playwright/visual/expander-list.spec.ts`.

## Specs

- S1: `packages/ui/src/components/expander-list.tsx`, derivado de `.expanderList` del brief: `ExpanderList` con filas `<li>` y un `<button type="button">` por fila con `aria-expanded` y `aria-controls` hacia el `id` del panel, panel `hidden` al cerrar, `--shadow-list`/`--shadow-list-hover`, `Separator` (M2-11) decorativo y contenido anidado. Props `items` y `defaultOpen`.
- S2: Sin `accordion` (M6-02) ni `collapsible` (M6-03), sin expansión por URL y sin animación de altura con `prefers-reduced-motion: reduce`.
- S3: 1. Cada fila es `getByRole('button', { name: '<título>' })` con `aria-expanded` y `aria-controls` hacia el panel.
- S4: 2. Click, `Enter` y `Space` alternan `aria-expanded` y el panel cerrado lleva `hidden`.
- S5: 3. `argTypes` con `description` en español para `items` y `defaultOpen` y stories colapsada, una abierta y todas abiertas; test con `expect(await axe(container)).toHaveNoViolations()`.
- S6: 4. `tests/playwright/a11y/expander-list.spec.ts` (`blocks-expander-list--default`): axe `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa` sin violaciones, ARIA `__snapshots__/aria/expander-list/` (`light.yml`, `dark.yml`), png `__snapshots__/visual/expander-list/` `maxDiffPixelRatio: 0`, teclado.
- S7: `description.component` en español (disclosure propio, `accordion` en M6); fila `expander-list` en `docs/components.md`.
- S8: `pnpm vitest run packages/ui/src/components/expander-list.test.tsx` → exit 0; `pnpm playwright test --project=a11y tests/playwright/a11y/expander-list.spec.ts` → `violations` vacío; `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0.

## Tasks

- T1 — Componente `ExpanderList` con disclosure propio y export (S1, S2): inline, commit `feat(ui): add the ExpanderList brand block`.
- T2 — Stories colapsada, una abierta y todas abiertas con `argTypes` en español (S5, S7): inline, mismo commit.
- T3 — Vitest con axe (S3, S4, S5): inline, mismo commit.
- T4 — Specs Playwright a11y, teclado y visual, ARIA y goldens (S6): inline, mismo commit.
- T5 — Fila en `docs/components.md` (S7): inline, mismo commit.
- T6 — Validación completa, commit, push y PR con `Closes #30` (S8): inline.

## Log

- L1 (2026-12-26, pedido del humano): «continúa con #30»
- L2 (decisión): el panel no lleva utilidad de `display`. El atributo `hidden` solo aplica `display: none` desde la hoja del navegador, así que un `flex` en el mismo elemento lo pisaría y el panel cerrado seguiría visible; el panel es un `div` en bloque con `space-y-2` para el ritmo interno. El spec de teclado lo cubre con `toBeHidden()`, que jsdom no puede comprobar porque no aplica CSS.
- L3 (decisión): `defaultOpen` es una lista de índices (`readonly number[]`), no un booleano, para que las stories «una abierta» y «todas abiertas» sean datos y no variantes de API. El estado es un `Set<number>` en cliente con `"use client"`, porque `packages/ui` se compila del lado del servidor por Next.
- L4 (desviación): snapshots planos (`aria/expander-list.yml`, `visual/expander-list-<story>-{claro,oscuro}.png`) por convención del repo, en lugar de los directorios que nombra la issue. Los ids de panel y botón salen de `useId()`, así que el árbol ARIA no fija ids.
- L5 (verificación): `pnpm vitest run packages/ui/src/components/expander-list.test.tsx` → 5 passed; suite completa `pnpm vitest run` → 27 archivos, 198 tests, `Type Errors: no errors`. `pnpm exec playwright test tests/playwright/a11y/expander-list.spec.ts tests/playwright/keyboard/expander-list.spec.ts` → 6 passed, `axe violations: 0` en `default`, `una-abierta` y `todas-abiertas`; el spec de teclado confirma que Enter abre, Space cierra y el panel cerrado está oculto de verdad. `pnpm playwright:visual:docker` sobre `expander-list.spec.ts` → 6 goldens nuevos con alturas 166 / 198 / 314 según el estado. `pnpm biome ci --diagnostic-level=error` → 0 errores; `pnpm tsc --noEmit` → exit 0; grep de colores literales → 0 líneas.
- L6 (corrección): el primer `pnpm biome ci` falló con `lint/a11y/useAriaPropsSupportedByRole` porque el panel (`div` sin rol) llevaba `aria-labelledby`. Se quitó el atributo en vez de darle `role="region"`: el panel no necesita nombre accesible, el botón ya lo referencia con `aria-controls`. Tras el cambio se repitieron a11y y teclado contra los snapshots ya escritos → 6 passed.
