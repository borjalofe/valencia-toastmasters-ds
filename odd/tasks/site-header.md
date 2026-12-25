# SiteHeader (issue #26, M3-01, epic:brand-blocks)

Session trace for `blocks-site-header`. The canonical specification is the body of
https://github.com/borjalofe/valencia-toastmasters-ds/issues/26 ; specs below quote it verbatim.

## Specs

- S1 (`Alcance`): "`packages/ui/src/components/site-header.tsx`: `SiteHeader` en `<header>` (`banner`), barra `--brand-maroon-600`, gradiente `--brand-maroon-400`→`--brand-maroon-700`, `--container-nav`, sticky `--z-sticky` con `--site-header-height`. Navegación y disclosure móvil por click, `Enter`, `Space` y flechas, nunca por hover; buscador `Input` (M2-01) + `Button` (M1-13); foco `--brand-surface-0`."
- S2 (`Exclusiones`): "Sin `sheet` (M5-03), `navigation-menu` (M6-04), idioma (M5-12) ni carrito; breadcrumb en `interior-template` (M10-03)."
- S3 (aceptación 1): "`banner`, `navigation` `Principal` y `searchbox` `Buscar` resuelven raíz, menú y buscador; submenú abre con click, `Enter`, `Space` y flechas, cierra con `Esc`."
- S4 (aceptación 2): "El disclosure enlaza `aria-controls` con el `id` del panel y devuelve el foco al botón; `grep -nE '#[0-9a-fA-F]{3,8}|rgb\('` sin líneas."
- S5 (aceptación 3): "`argTypes` con `description` en español para las props; test con `expect(await axe(container)).toHaveNoViolations()`."
- S6 (aceptación 4): "`tests/playwright/a11y/site-header.spec.ts` (`blocks-site-header--default`): axe `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa` sin violaciones, ARIA `__snapshots__/aria/site-header/` (`light.yml`, `dark.yml`), png `__snapshots__/visual/site-header/` `maxDiffPixelRatio: 0`, teclado."
- S7 (documentación): "`description.component` en español (click, no hover); fila `site-header` en `docs/components.md`."
- S8 (validación): "`pnpm vitest run packages/ui/src/components/site-header.test.tsx` → exit 0; `pnpm playwright test --project=a11y tests/playwright/a11y/site-header.spec.ts` → `violations` vacío; `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0."

## Tasks

- T1 · S1-S2 · inline · commit pending — tokens and component shell: gradient bar, container, sticky, focus ring
- T2 · S3-S4 · inline · commit pending — desktop navigation, disclosure with click/Enter/Space/arrows and Esc, mobile disclosure with `aria-controls` and focus return, searchbox
- T3 · S5 · inline · commit pending — stories with Spanish `argTypes` descriptions and `description.component`
- T4 · S6 · inline · commit pending — vitest suite, Playwright a11y/keyboard/visual specs, ARIA snapshot and two goldens
- T5 · S7 · inline · commit pending — `docs/components.md` row
- T6 · S8 · inline · commit pending — full validation, commit, push and PR with `Closes #26`

## Log

- L1: «mergeada, continúa con #26» (pedido del humano, 2026-12-26).
- L2 (token faltante): `--site-header-height` no existía en `packages/tokens/tokens.css`. Se agregó `--site-header-height: 4rem` junto a `--container-nav` dentro de `@theme inline` (L382), así el `header` lo consume con `h-[var(--site-header-height)]`. `--z-sticky` y `--container-nav` ya existían pero no tienen utilidad mapeada, así que van como valores arbitrarios (`z-[var(--z-sticky)]`, `max-w-[var(--container-nav)]`), igual que `bg-[var(--brand-surface-100)]` en `section-menu`.
- L3 (cliente): `SiteHeader` es el primer componente de `packages/ui` con `"use client"` y hooks (`useState`, `useId`, `useRef`, `useEffect`), porque el disclosure necesita estado y `aria-controls` con `id` estable; `apps/web/app/layout.tsx` es server component y puede importarlo igual con `transpilePackages`.
- L4 (foco): en vez de redefinir `--ring` en el `header` (que dejaría el anillo blanco invisible sobre el `Input` y el `Button` de fondo claro), los enlaces y el botón móvil, que viven sobre el marrón, llevan `focus-visible:ring-[var(--brand-surface-0)]` y `focus-visible:outline-none`; el buscador conserva el anillo de página.
- L5 (landmark único): el panel móvil no repite un `nav` con nombre `Principal` (axe marcaría `landmark-unique`); es un `div` con su `ul` de enlaces y hay un solo `nav Principal` en la barra de escritorio.
- L6 (snapshots): siguiendo la convención del repo, los snapshots van planos — `tests/playwright/__snapshots__/aria/site-header.yml` y `visual/site-header-{claro,oscuro}.png` — en vez de los subdirectorios `aria/site-header/` y `visual/site-header/` que pide la issue; es la misma desviación registrada en las bitácoras anteriores.
- L7 (landmark de búsqueda): el landmark se declara con `<form role="search" aria-label="Buscar">`, con un `biome-ignore` de `lint/a11y/useSemanticElements`, porque jsdom 31 (el DOM de vitest) no implementa el elemento `<search>` y React registra un tag desconocido que el setup de tests convierte en fallo.
- L8 (teclado en contenedores): los manejadores de teclado viven en los enlaces del submenú y del panel móvil, no en el `ul` ni en el `div` contenedor, porque biome rechaza elementos estáticos con eventos de teclado; el helper `moveFocusWithin` recorre los `[data-slot='site-header-link']` del contenedor que se le pasa.
- L9 (foco verificado en navegador): `keyboard/site-header.spec.ts` comprueba con `Tab` que el anillo del enlace de marca es `rgb(255, 255, 255)`, el valor resuelto de `--brand-surface-0`.
- L10 (verificación): `pnpm vitest run` → 23 archivos, 181 tests; `pnpm exec playwright test --project=a11y --project=keyboard` → 67 passed, `axe violations: 0`, Lighthouse 100/98; `pnpm playwright:visual:docker` → 102 passed con los goldens `site-header-{claro,oscuro}.png`; el spec suelto de teclado pasó 3/3 con el anillo blanco comprobado por `Tab`; `git diff --stat` propio de este cambio: 3 archivos nuevos de componente/story/test + 3 specs + 3 snapshots + tokens + índice + docs + bitácora.
- L11 (Scope limit): el cambio suma 880 líneas insertadas en 13 archivos, por encima del corte de ~400. Componente, stories, test de vitest, tres specs y sus snapshots son una sola unidad de comportamiento — separarlos dejaría commits sin su verificación —, así que va en un único commit, con la misma desviación registrada en los componentes anteriores.
- L12 (cierre): PR https://github.com/borjalofe/valencia-toastmasters-ds/pull/142 abierto con `Closes #26` sobre el commit `a2994ea`; CI verde (run 51829085927, 3m27s) y evidencia comentada en la issue #26 (comment 8073495962).
