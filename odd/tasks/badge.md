# Badge (issue #23, M2-10)

Spec: issue #23 body (`[UPDATE] Badge con variantes default, highlight, outline y label`), v1.1 · M2 · gate-key M2-10.
Trace: issue #23, branch `issue/23-badge`, PR pending.

## Specs

- S1. `packages/ui/src/components/badge.tsx` sin primitiva Radix (raíz `span`), `data-slot="badge"`, CVA `variant`: `default` (`--brand-maroon-500`/`--brand-surface-0`), `highlight` (`--highlight`/`--highlight-foreground`), `outline` (sin relleno, borde `--border`, texto `--foreground`) y `label` (mayúsculas con `--tracking-caps`); `--text-caption` y `--radius-sm`; exportado en `packages/ui/src/index.ts`.
- S2. Exclusiones: badge interactivo, descartable o con acción de cierre; blanco sobre `--highlight-strong` (1.99:1).
- S3. Aceptación 1: las cuatro variantes aplican su pareja de tokens; ninguna declara blanco sobre `--highlight-strong`.
- S4. Aceptación 2: `label` combina `uppercase` y `tracking-caps`; la raíz es un `span` sin `role` ni `onClick`.
- S5. Aceptación 3: el test cierra con `expect(await axe(container)).toHaveNoViolations()`; las stories declaran `argTypes` con `control` (`select` en `variant`), `options` y `description` en español.
- S6. Aceptación 4: `tests/playwright/a11y/badge.spec.ts` con axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`) sin violations, ARIA en `tests/playwright/__snapshots__/aria/badge.yml` y png por variante y tema en `tests/playwright/__snapshots__/visual/` (`maxDiffPixelRatio: 0`); sin recorrido de teclado, declarado porque el badge no es interactivo.
- S7. Documentación: `parameters.docs.description.component` en español; fila en `docs/components.md` con slug, primitivo `span sin Radix`, variantes, tokens y suite.
- S8. Validación: `pnpm vitest run packages/ui/src/components/badge.test.tsx` exit 0, `pnpm playwright test --project=a11y tests/playwright/a11y/badge.spec.ts` sin violations, `pnpm biome ci` y `pnpm tsc --noEmit` exit 0.

## Tasks

- T1 badge.tsx, tests unitarios y export (S1–S5) — commit pending
- T2 stories con argTypes en español (S5) — commit pending
- T3 Playwright a11y, aria/badge.yml y visual (S6) — commit pending
- T4 fila en docs/components.md (S7) — commit pending
- T5 validación, commit y PR (S8) — commit pending

## Log

- L1 (usuario, verbatim): «mergeada, continúa con #23»
- L2 (decisión): `--brand-maroon-500` está exportado como `bg-brand-maroon-500` en `@theme inline`, pero `--brand-surface-0` no tiene pareja `--color-brand-surface-0`, así que el texto de `default` usa el valor arbitrario `text-[var(--brand-surface-0)]`, sin tocar `packages/tokens`. `--highlight`, `--highlight-foreground`, `--border`, `--foreground`, `--text-caption`, `--tracking-caps` y `--radius-sm` sí son utilidades reales.
- L3 (decisión): `label` reusa la superficie de `outline` (`border-border text-foreground` sin relleno) y suma `uppercase tracking-caps`: es la etiqueta de recorte tipo eyebrow, y así las cuatro variantes tienen pareja de tokens declarada.
- L4 (evidencia): el test unitario comprueba además que ninguna variante menciona `highlight-strong` ni `text-white`, y que `uppercase` aparece sólo en `label`.
- L5 (evidencia): `badge.yml` = `- main: Nuevo`. Test de foco en el spec a11y: cero enfocables dentro de `#storybook-root`, así que no hay spec de teclado.
- L6 (evidencia): vitest badge 7 passed; Playwright a11y 6 passed con `axe violations: 0`; visual en Docker 8 passed al generar los goldens `badge-{default,highlight,outline,label}-{claro,oscuro}.png` y 8 passed al re-ejecutar sin actualizar.
