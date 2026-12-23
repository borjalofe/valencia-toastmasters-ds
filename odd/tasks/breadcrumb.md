# Breadcrumb (issue #25, M2-12)

Spec: issue #25 body (`[UPDATE] Breadcrumb con enlace actual anunciado y separador decorativo`), v1.1 · M2 · gate-key M2-12.
Trace: issue #25, branch `issue/25-breadcrumb`, PR pending.

## Specs

- S1. `packages/ui/src/components/breadcrumb.tsx` sin primitiva Radix: `Breadcrumb` (`nav` con `aria-label`), `BreadcrumbList` (`ol`), `BreadcrumbItem` (`li`), `BreadcrumbLink`, `BreadcrumbPage` (`span` con `aria-current="page"`), `BreadcrumbSeparator` (`li` con `role="presentation"` y `aria-hidden`); enlaces con `--link`, `--link-visited` y `--link-hover`; `data-slot` en cada parte; exportado en `packages/ui/src/index.ts`.
- S2. Exclusiones: cálculo de la ruta, menú de migas ocultas y enlace en el ítem actual.
- S3. Aceptación 1: la estructura es `nav > ol > li`; el último ítem es un `span` con `aria-current="page"`.
- S4. Aceptación 2: los enlaces usan `--link`, `--link-visited` y `--link-hover`; el separador no aparece en el árbol accesible.
- S5. Aceptación 3: el test cierra con `expect(await axe(container)).toHaveNoViolations()`; `breadcrumb.stories.tsx` declara `argTypes` con `control` y `description` en español.
- S6. Aceptación 4: `tests/playwright/a11y/breadcrumb.spec.ts` con axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`) sin violations, ARIA en `tests/playwright/__snapshots__/aria/breadcrumb.yml` y png por tema en `tests/playwright/__snapshots__/visual/` (`maxDiffPixelRatio: 0`).
- S7. Aceptación 5: `Tab` recorre los enlaces en orden; el último ítem no recibe foco.
- S8. Documentación: `parameters.docs.description.component` en español; fila en `docs/components.md` con slug, primitivo `HTML sin Radix`, variantes, tokens y suite.
- S9. Validación: `pnpm vitest run packages/ui/src/components/breadcrumb.test.tsx` exit 0, `pnpm playwright test --project=a11y tests/playwright/a11y/breadcrumb.spec.ts` sin violations, `pnpm biome ci` y `pnpm tsc --noEmit` exit 0.

## Tasks

- T1 breadcrumb.tsx, tests unitarios y export (S1–S5) — commit pending
- T2 stories con argTypes en español (S5) — commit pending
- T3 Playwright a11y, teclado, aria/breadcrumb.yml y visual (S6–S7) — commit pending
- T4 fila en docs/components.md (S8) — commit pending
- T5 validación, commit y PR (S9) — commit pending

## Log

- L1 (usuario, verbatim): «mergeada, continúa con #25»
- L2 (decisión): `Breadcrumb` exige `aria-label` o `aria-labelledby` a nivel de tipo (`BreadcrumbNameProps`), igual que `RadioGroup` en #19: un `nav` sin nombre accesible no se distingue de las otras regiones de navegación de la página.
- L3 (tokens): `--link`, `--link-visited` y `--link-hover` están exportados en `@theme inline` como `--color-link*`, así que las utilidades `text-link`, `visited:text-link-visited` y `hover:text-link-hover` son reales y no hizo falta tocar `packages/tokens`.
- L4 (desviación de rutas): la issue nombra sólo `tests/playwright/a11y/breadcrumb.spec.ts`; el recorrido de teclado de S7 vive en `tests/playwright/keyboard/breadcrumb.spec.ts` y los goldens en `tests/playwright/visual/breadcrumb.spec.ts`, como el resto de los componentes del repo.
- L5 (evidencia): `breadcrumb.yml` muestra `navigation "Ruta de navegación"` con tres `listitem` y sin separadores: los dos `li` con `role="presentation"` y `aria-hidden="true"` quedan fuera del árbol.
- L6 (evidencia): vitest breadcrumb 4 passed; Playwright a11y 3 passed con `axe violations: 0`; teclado 1 passed (`Tab` recorre Inicio y Actividades y sale de las migas sin tocar el `span` actual); visual en Docker 2 passed al generar `breadcrumb-{claro,oscuro}.png` y 2 passed al re-ejecutar.
- L7 (slice): el commit `1be9c93` entregó 420 líneas autoradas, por encima del umbral de ~400. Scope limit: la unidad es un solo componente con sus seis partes, y partir el archivo, las stories o los specs dejaría commits sin comportamiento observable; se entrega como un único commit y este registro declara el límite.
- L8 (evidencia de cierre): suite 21 archivos / 168 tests sin errores de tipos; `pnpm biome ci` 157 archivos, 0 errores, 42 warnings (uno nuevo del plugin de defaults en objeto en `breadcrumb.test.tsx`); `pnpm tsc --noEmit` exit 0.
