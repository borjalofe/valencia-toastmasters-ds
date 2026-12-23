# Separator (issue #24, M2-11)

Spec: issue #24 body (`[UPDATE] Separator decorativo y semántico con borde --border`), v1.1 · M2 · gate-key M2-11.
Trace: issue #24, branch `issue/24-separator`, PR pending.

## Specs

- S1. `packages/ui/src/components/separator.tsx` sobre `@radix-ui/react-separator`, `data-slot="separator"`, `orientation` horizontal o vertical y `decorative` con `true` por defecto; filete de 1 px en `--border`, nunca `--input`; sin `role` ni `aria-orientation` propios; exportado en `packages/ui/src/index.ts`.
- S2. Exclusiones: bordes de control (`input`, M2-01) y `FieldSeparator` (`field`, M4-01).
- S3. Aceptación 1: por defecto no aparece en el árbol accesible (`role="none"` del primitivo); con `decorative={false}` expone `role="separator"` y `aria-orientation`.
- S4. Aceptación 2: el archivo usa `--border` con 1 px y no contiene `--input`.
- S5. Aceptación 3: el test cierra con `expect(await axe(container)).toHaveNoViolations()`; las stories declaran `argTypes` con `control` (`boolean` en `decorative`, `select` en `orientation`) y `description` en español.
- S6. Aceptación 4: `tests/playwright/a11y/separator.spec.ts` con axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`) sin violations, ARIA en `tests/playwright/__snapshots__/aria/separator.yml` y png por orientación y tema en `tests/playwright/__snapshots__/visual/` (`maxDiffPixelRatio: 0`); sin recorrido de teclado, declarado porque no hay enfocables.
- S7. Documentación: `parameters.docs.description.component` en español; fila en `docs/components.md` con slug, primitivo `separator de Radix`, variantes, tokens y suite.
- S8. Validación: `pnpm vitest run packages/ui/src/components/separator.test.tsx` exit 0, `pnpm playwright test --project=a11y tests/playwright/a11y/separator.spec.ts` sin violations, `pnpm biome ci` y `pnpm tsc --noEmit` exit 0.

## Tasks

- T1 separator.tsx, tests unitarios y export (S1–S5) — commit pending
- T2 stories con argTypes en español (S5) — commit pending
- T3 Playwright a11y, aria/separator.yml y visual (S6) — commit pending
- T4 fila en docs/components.md (S7) — commit pending
- T5 validación, commit y PR (S8) — commit pending

## Log

- L1 (usuario, verbatim): «mergeada, continúa con #24»
- L2 (dependencia): `@radix-ui/react-separator` quedó en `packages/ui/package.json` con rango `^1.2.4`, resuelto `1.2.4` en `pnpm-lock.yaml`; único manifest tocado.
- L3 (hallazgo): el primitivo 1.2.4 no trae valor por defecto para `decorative`: `const { decorative, orientation } = props` y después `decorative ? role none : role separator`, así que omitirlo equivale a `false` y el separador se anunciaba. El componente pone `decorative = true` en su firma, que es lo que pide la issue.
- L4 (desviación aceptada): con `decorative={false}` y orientación horizontal Radix no emite `aria-orientation`, porque horizontal es el valor implícito en ARIA (`ariaOrientation = orientation === "Vertical" ? orientation : undefined`). El componente no lo escribe, porque la issue prohíbe atributos propios; el test afirma `role="separator"` en horizontal y `role="separator"` con `aria-orientation="vertical"` en vertical.
- L5 (evidencia): `separator.yml` = texto, `separator` y texto de la story semántica. Test de foco en el spec a11y: cero enfocables dentro de `#storybook-root`.
- L6 (evidencia): vitest separator 5 passed; Playwright a11y 6 passed con `axe violations: 0`; visual en Docker 4 passed al generar `separator-{horizontal,vertical}-{claro,oscuro}.png` y 4 passed al re-ejecutar sin actualizar.
