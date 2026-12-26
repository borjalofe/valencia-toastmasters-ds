# callout

Issue #29 (gate-key M3-04, `epic:brand-blocks`), milestone v1.2. Rama `issue/29-callout`.
Rutas: `packages/ui/src/components/callout.tsx`, `callout.stories.tsx`, `callout.test.tsx`, `tests/playwright/a11y/callout.spec.ts`, `tests/playwright/visual/callout.spec.ts`.

## Specs

- S1: `packages/ui/src/components/callout.tsx`: `Callout` con filete izquierdo `border-l-4` sobre superficie clara, título, cuerpo y CTA opcional con `Button` (M1-13) `tertiary`. Cuatro variantes con las parejas de `alert` (M2-08): `info` (`--info`/`--info-surface`), `success` (`--success-surface-foreground`), `warning` (`--warning-foreground`/`--warning`) y `highlight` (`--highlight-strong` con `--highlight-foreground`).
- S2: No es `alert` (M2-08): no se descarta y no se anuncia en región viva.
- S3: 1. `queryByRole('alert')` es null y la raíz no lleva `aria-live`.
- S4: 2. Cada variante pinta su pareja; `highlight` nunca pinta blanco sobre `--highlight-strong`.
- S5: 3. El filete es `border-l-4` y la superficie conserva su borde de 1 px.
- S6: 4. `argTypes` con `variant` (`select`), `title`, `children`, `ctaLabel` y `ctaHref` con `description` en español y una story por variante; test con `expect(await axe(container)).toHaveNoViolations()`.
- S7: 5. `tests/playwright/a11y/callout.spec.ts` (`blocks-callout--info`): axe `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa` sin violaciones, ARIA `__snapshots__/aria/callout/` (`light.yml`, `dark.yml`), png `__snapshots__/visual/callout/` `maxDiffPixelRatio: 0`, sin enfocables salvo el CTA.
- S8: `description.component` en español (diferencia con `alert`); fila `callout` en `docs/components.md`.
- S9: `pnpm vitest run packages/ui/src/components/callout.test.tsx` → exit 0; `pnpm playwright test --project=a11y tests/playwright/a11y/callout.spec.ts` → `violations` vacío; `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0.

## Tasks

- T1 — Componente `Callout`, variantes y export (S1, S2): inline, commit `feat(ui): add the Callout brand block`.
- T2 — Stories por variante con `argTypes` en español y story con CTA (S6, S8): inline, mismo commit.
- T3 — Vitest con axe (S3, S4, S5, S6): inline, mismo commit.
- T4 — Specs Playwright a11y y visual, ARIA y goldens (S7): inline, mismo commit.
- T5 — Fila en `docs/components.md` (S8): inline, mismo commit.
- T6 — Validación completa, commit, push y PR con `Closes #29` (S9): inline.

## Log

- L1 (2026-12-26, pedido del humano): «continúa con #29»
- L2 (decisión): el título es un `p` con `font-semibold` y no un heading. La capa base del tema pinta `h1`-`h4` con `--brand-ink-800` y esa regla directa gana sobre la tinta heredada de la superficie; con `h3` habría que pisar el color en cada variante. Aprendido en #27 (`odd/tasks/hero-banner.md`, L2).
- L3 (decisión): el borde de 1 px y el filete de 4 px comparten color: `border border-l-4` más la utilidad de borde de la variante (`border-info`, `border-success-surface-foreground`, `border-warning-foreground`, `border-highlight`). Un `border-border` neutral con `border-l-<acento>` pondría dos utilidades de `border-color` sobre los mismos lados y sin `tailwind-merge` el orden del CSS decidiría; `highlight` lleva el filete en `--highlight` (amarillo) porque `--highlight-strong` (oro) ya es la superficie.
- L4 (desviación): snapshots planos (`aria/callout.yml`, `visual/callout-<story>-{claro,oscuro}.png`) por convención del repo, en lugar de los directorios `aria/callout/` y `visual/callout/` que nombra la issue. El spec de axe cubre las cinco stories (las cuatro variantes y `ConCta`); el árbol ARIA se fija sobre `info`, que sin CTA no tiene enfocables.
- L5 (verificación): `pnpm vitest run` → 26 archivos, 193 tests, `Type Errors: no errors` (`callout.test.tsx`: 5, uno con axe). `pnpm exec playwright test tests/playwright/a11y/callout.spec.ts` → 6 passed, `axe violations: 0` en `info`, `success`, `warning`, `highlight` y `con-cta`, y `aria/callout.yml` escrito (`main` con título y cuerpo, sin rol ni enfocables). `pnpm playwright:visual:docker` sobre `callout.spec.ts` → 10 goldens nuevos en verde. `pnpm biome ci --diagnostic-level=error` → 0 errores; `pnpm tsc --noEmit` → exit 0; `grep -nE '#[0-9a-fA-F]{3,8}|rgb\('` sobre `callout.tsx` y su story → 0 líneas. No se corrió la suite completa de Playwright: el cambio es aditivo (componente nuevo, export nuevo y fila de docs).
