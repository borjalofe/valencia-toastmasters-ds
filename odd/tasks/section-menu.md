# SectionMenu (issue #31, M3-06, gate-key M3-06)

Spec: issue #31, cuerpo `[UPDATE] Construir el bloque section-menu con sección activa anunciada y scroll horizontal en móvil` (milestone v1.2 Bloques de marca).
Trace: issue #31, branch `issue/31-section-menu`, PR pending.

## Specs

- S1. Alcance (verbatim): «`packages/ui/src/components/section-menu.tsx`, derivado de `.secondary-menu` del brief: `SectionMenu` en `nav` con `aria-label` de `navLabel` y enlaces, fondo `--brand-surface-100`, activo con `aria-current="page"` y filete `--primary`, `overflow-x-auto` con degradado de corte en móvil. Props `items`, `activeHref` y `navLabel`.»
- S2. Exclusiones (verbatim): «No es `tabs` (M6-01) ni `navigation-menu` (M6-04): son enlaces, no paneles; sin scrollspy, el activo entra por prop.»
- S3. Aceptación 1: «`getByRole('navigation', { name: '<navLabel>' })` expone un `link` por ítem.»
- S4. Aceptación 2: «Sólo el ítem de `activeHref` lleva `aria-current="page"`; con `activeHref` fuera de `items`, ninguno.»
- S5. Aceptación 3: «La fila usa `--brand-surface-100`, el activo `border-primary` y el contenedor `overflow-x-auto`.»
- S6. Aceptación 4: «`argTypes` con `description` en español para `items`, `activeHref` y `navLabel` y stories de 3 y 6 ítems; test con `expect(await axe(container)).toHaveNoViolations()`.»
- S7. Aceptación 5: «`tests/playwright/a11y/section-menu.spec.ts` (`blocks-section-menu--default`): axe `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa` sin violaciones, ARIA `__snapshots__/aria/section-menu/` (`light.yml`, `dark.yml`), png `__snapshots__/visual/section-menu/` `maxDiffPixelRatio: 0`, teclado con `Tab` por los enlaces.»
- S8. Evidencia esperada: «Salidas de Vitest y Playwright con `violations` vacío.»
- S9. Documentación: «`description.component` en español (diferencia con `tabs`); fila `section-menu` en `docs/components.md`.»
- S10. Validación: «`pnpm vitest run packages/ui/src/components/section-menu.test.tsx` → exit 0; `pnpm playwright test --project=a11y tests/playwright/a11y/section-menu.spec.ts` → `violations` vacío; `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0.»

## Tasks

- T1 implementar `SectionMenu` en `packages/ui/src/components/section-menu.tsx` y exportarlo en `packages/ui/src/index.ts` (S1–S2, S3–S5)
- T2 stories con argTypes en español, stories de 3 y 6 ítems y `description.component` (S6, S9)
- T3 tests vitest con axe y cobertura de `activeHref` (S3–S4, S6, S8)
- T4 specs Playwright: a11y con axe y ARIA claro/oscuro, teclado con Tab, visual con `maxDiffPixelRatio: 0` (S7)
- T5 fila `section-menu` en `docs/components.md` (S9)
- T6 validación completa y commit/PR (S10)

## Log

- L1 (usuario, verbatim): «continúa con #31»
- L2 (estado): `main` estaba en `7c46f79` (tag `v0.2.0`); la rama `issue/31-section-menu` se cortó de ahí. Es el último issue del milestone M3 y ninguno de sus hermanos (#26–#30) está implementado, así que el componente arranca sin bloques previos.
- L3 (desviación de snapshots): la issue pide `__snapshots__/aria/section-menu/` con `light.yml` y `dark.yml` y `__snapshots__/visual/section-menu/`; el repo usa archivos planos (`aria/<slug>.yml` y `visual/<slug>-<tema>.png`) con `snapshotPathTemplate` en `playwright.config.ts`, como en los trece componentes anteriores. Se sigue la convención del repo: `aria/section-menu.yml` (el árbol accesible no cambia con el tema) y `visual/section-menu-claro.png` / `section-menu-oscuro.png`.
- L4 (decisión de título): la issue nombra la story `blocks-section-menu--default`; las trece stories previas usan `Components/*`, pero M3 abre el namespace de bloques de marca, así que el título es `Blocks/Section menu` (Storybook arma el id sin partir camelCase: `Blocks/SectionMenu` daba `blocks-sectionmenu`) y el id coincide con el pedido (`blocks-section-menu--default`, `blocks-section-menu--seis-items`).
- L5 (estructura): el degradado de corte en móvil no puede vivir dentro del `nav` con `overflow-x-auto` porque se desplazaría con el contenido, así que el componente tiene un `div` marco con `relative` y el `nav` dentro; el wrapper es el que recibe `className` y el resto de props de `HTMLAttributes<HTMLDivElement>`.
- L6 (evidencia vitest): `pnpm vitest run packages/ui/src/components/section-menu.test.tsx` da 5 tests en verde (landmark nombrado con un `link` por ítem, `aria-current` sólo en el activo, ninguno con `activeHref` fuera de `items`, clases de tokens y filete, axe limpio); la suite completa queda en 22 archivos / 173 tests.
- L7 (evidencia Playwright): a11y y keyboard de `section-menu` dan 4 passed con `axe violations: 0` en las dos stories (`default` y `seis-items`); el snapshot ARIA quedó en `tests/playwright/__snapshots__/aria/section-menu.yml` y los goldens en `tests/playwright/__snapshots__/visual/section-menu-{claro,oscuro}.png` (1248×44) generados dentro de `mcr.microsoft.com/playwright:v1.66.1-noble` con `--update-snapshots=missing`.
- L8 (evidencia estática): `pnpm biome ci` 168 archivos, 0 errores; agregó un warning nuevo del plugin en `section-menu.tsx` (misma clase que los 42 existentes). `pnpm tsc --noEmit` en 0. `docs/components.md` necesitó reformateo porque la fila nueva es más ancha que la tabla.
- L9 (Lighthouse): la corrida completa de a11y+keyboard falló sólo en `lighthouse.spec.ts` sobre `smoke-button--labelled` (performance 71 contra el mínimo 90). Repetido aislado: 2 passed, performance 100 en Storybook y 100 en la app, accessibility 100 en ambos. Es ruido de carga de la máquina, no del componente.
