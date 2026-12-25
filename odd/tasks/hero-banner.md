# HeroBanner (issue #27, M3-02, epic:brand-blocks)

Session trace for `blocks-hero-banner`. The canonical specification is the body of
https://github.com/borjalofe/valencia-toastmasters-ds/issues/27 ; specs below quote it verbatim.

## Specs

- S1 (`Alcance`): "`packages/ui/src/components/hero-banner.tsx`: `HeroBanner` con imagen bajo `--brand-scrim` o, sin ella, `--primary` con `--primary-foreground`; titular `--text-7xl` `--leading-tight`, párrafo `--text-lg`, CTA `Button` (M1-13) `tertiary` `--radius-pill`, `min-h-11`, `whitespace-nowrap`."
- S2 (`Exclusiones`): "Sin `carousel` (M8-04), controles ni binarios de imagen; un slide sin autoplay, titular `h1`, sin `typography` (M8-01)."
- S3 (aceptación 1): "Con `imageSrc` el fondo es la imagen bajo `--brand-scrim`; sin ella, `--primary` con `--primary-foreground`."
- S4 (aceptación 2): "`getByRole('heading', { level: 1, name: '<title>' })` resuelve el titular y el CTA es un `link` a `ctaHref`."
- S5 (aceptación 3): "El archivo no tiene colores literales."
- S6 (aceptación 4): "`argTypes` con `description` en español para `title`, `paragraph`, `imageSrc`, `imageAlt`, `ctaLabel` y `ctaHref` y stories `ConImagen` y `SinImagen`; test con `expect(await axe(container)).toHaveNoViolations()`."
- S7 (aceptación 5): "`tests/playwright/a11y/hero-banner.spec.ts` (`blocks-hero-banner--sin-imagen`): axe `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa` sin violaciones, ARIA `__snapshots__/aria/hero-banner/` (`light.yml`, `dark.yml`), png `__snapshots__/visual/hero-banner/` `maxDiffPixelRatio: 0`, sin enfocables."
- S8 (documentación): "`description.component` en español (scrim, `--brand-navy-600` a 13.80:1); fila `hero-banner` en `docs/components.md`."
- S9 (validación): "`pnpm vitest run packages/ui/src/components/hero-banner.test.tsx` → exit 0; `pnpm playwright test --project=a11y tests/playwright/a11y/hero-banner.spec.ts` → `violations` vacío; `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0."

## Tasks

- T1 · S1-S2 · inline · commit pending — `tertiary` variant of `Button` and the HeroBanner component
- T2 · S6 · inline · commit pending — stories with Spanish `argTypes` descriptions, `ConImagen` and `SinImagen`
- T3 · S3-S6 · inline · commit pending — vitest suite with axe
- T4 · S7 · inline · commit pending — Playwright a11y spec, ARIA snapshot and goldens
- T5 · S8 · inline · commit pending — `docs/components.md` row and `Button` docs row for the new variant
- T6 · S9 · inline · commit pending — full validation, commit, push and PR with `Closes #27`

## Log

- L1: «mergeada, continúa con #27» (pedido del humano, 2026-12-26).
- L2: el tema pinta los encabezados en la capa base (`h1, h2, h3, h4 { color: var(--brand-ink-800) }`), así que el `h1` del bloque no heredaba el color de la superficie: axe midió 1.25:1 (#333 sobre maroon) en la story sin imagen. El titular lleva color explícito (`text-primary-foreground` sin imagen, `text-[var(--brand-surface-0)]` con imagen) y el test de vitest lo afirma.
- L3: `Button` no tenía variante `tertiary` aunque los tokens `--tertiary`, `--tertiary-foreground` y `--tertiary-border` ya existían y estaban mapeados en el tema; se agregó la variante (`border border-tertiary-border bg-tertiary text-tertiary-foreground hover:bg-tertiary/80`) y se actualizaron el arreglo `VARIANTS` de la story, el test de CVA, el tipo en `button.test-d.ts` y la fila de `docs/components.md`. Toca código compartido por todos los botones: `Risk: item 3`.
- L4 (desviación): los snapshots van planos por convención del repo (`aria/hero-banner.yml` y `visual/hero-banner-{sin-imagen,con-imagen}-{claro,oscuro}.png`) en vez de los directorios `aria/hero-banner/{light,dark}.yml` y `visual/hero-banner/` que nombra la issue; el spec de axe cubre las dos stories (`sin-imagen` y `con-imagen`) y el árbol ARIA se fija sobre `sin-imagen`, como pide la aceptación 5.
- L5 (verificación): `pnpm vitest run` → 24 archivos, 184 tests; `hero-banner.test.tsx` 3 tests con axe. `pnpm exec playwright test tests/playwright/a11y/hero-banner.spec.ts` → 3 passed, `axe violations: 0` en `sin-imagen` y `con-imagen`, y `aria/hero-banner.yml` escrito. `pnpm playwright:visual:docker` sobre `hero-banner.spec.ts` (4 goldens) y `button.spec.ts` (18, con `button-tertiary-{claro,oscuro}.png`) → verde. `pnpm biome ci --diagnostic-level=error` → 0 errores (8 warnings del plugin) y `pnpm tsc --noEmit` → 0. Corrida completa a11y+keyboard: 69 passed y un fallo de Lighthouse en Storybook (`smoke-button--labelled` performance 86) que reproducido aislado da `accessibility=100 performance=100` en la app y en Storybook: ruido de carga, no regresión. `grep -nE '#[0-9a-fA-F]{3,8}|rgb\('` sobre `hero-banner.tsx` y `hero-banner.stories.tsx` → 0 líneas.
- L6: el cambio suma 351 líneas insertadas en 20 archivos, por debajo del corte de ~400, así que va en un único commit sin `Scope limit`.
- L7 (verificación independiente, `Risk: item 3`): `gentle-ai-verify` sobre el candidato `9b49ab4` dio S1-S6, S8 y S9 cumplidos y S7 parcial solo por la desviación estructural ya registrada en L4 (snapshots planos en vez de directorios `light/dark`); confirmó que el cambio en `buttonVariants` es aditivo (dos líneas, sin tocar otras variantes ni `defaultVariants`) y que `rounded-pill` se genera porque `--radius-pill` vive en `@theme inline`. Sugirió tests de regresión para S5/S6/S8 que no se agregan: el grep de S5 y la fila de S8 son verificaciones de línea de comandos, no comportamiento del componente.
- L8 (cierre): PR https://github.com/borjalofe/valencia-toastmasters-ds/pull/143 abierto con `Closes #27`, CI verde (run 51840120286, 3m10s) y evidencia comentada en la issue #27.
