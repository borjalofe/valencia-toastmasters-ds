# Card (issue #22, M2-08)

Spec: issue #22 body (`[UPDATE] Card sin sombra en reposo, elevación en hover y variante navy`), v1.1 · M2 · gate-key M2-09.
Trace: issue #22, branch `issue/22-card`, PR pending.

## Specs

- S1. `packages/ui/src/components/card.tsx` sin primitiva Radix: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` y `CardFooter`, cada uno con su `data-slot`; CVA `variant` con `default` (`--border`, `--foreground`, `--muted-foreground`) y `navy` (`--info` con `--info-foreground` en texto y descripción); hover con `--shadow-card` y `translateY(-2px)`; exportado en `packages/ui/src/index.ts`.
- S2. Exclusiones: sombra en reposo, `scale(1.03)`, carrusel y `onClick` en la raíz.
- S3. Aceptación 1: no hay utilidad de sombra fuera de `hover:`, donde se combinan `--shadow-card` y `-translate-y-0.5`.
- S4. Aceptación 2: `variant="navy"` aplica `--info` y `--info-foreground` también a la descripción.
- S5. Aceptación 3: cada parte renderiza su `data-slot`; el test cierra con `expect(await axe(container)).toHaveNoViolations()`.
- S6. Aceptación 4: `card.stories.tsx` declara `argTypes` con `control` (`select` en `variant`) y `description` en español.
- S7. Aceptación 5: `tests/playwright/a11y/card.spec.ts` con axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`) sin violations, ARIA en `tests/playwright/__snapshots__/aria/card.yml` y png por variante, hover y tema en `tests/playwright/__snapshots__/visual/` (`maxDiffPixelRatio: 0`); sin recorrido de teclado, declarado en el spec porque la card no tiene enfocables.
- S8. Documentación: `parameters.docs.description.component` en español; fila en `docs/components.md` con slug, primitivo `HTML sin Radix`, variantes, tokens y suite.
- S9. Validación: `pnpm vitest run packages/ui/src/components/card.test.tsx` exit 0, `pnpm playwright test --project=a11y tests/playwright/a11y/card.spec.ts` sin violations, `pnpm biome ci` y `pnpm tsc --noEmit` exit 0.

## Tasks

- T1 card.tsx, tests unitarios y export (S1–S5) — commit pending
- T2 stories con argTypes en español (S6) — commit pending
- T3 Playwright a11y, aria/card.yml y visual (S7) — commit pending
- T4 fila en docs/components.md (S8) — commit pending
- T5 validación, commit y PR (S9) — commit pending

## Log

- L1 (usuario, verbatim): «mergeada, continúa con #22»
- L2 (decisión): `--shadow-card` ya vive dentro de `@theme inline` de `packages/tokens/tokens.css`, así que `shadow-card` es una utilidad real; no hace falta valor arbitrario ni tocar tokens.
- L3 (decisión, corregida en L4): la descripción heredaba la variante por contexto de React; Next.js rechazó `createContext` en un módulo compilado para el servidor (`app/layout.tsx` → `packages/ui/src/index.ts` → `card.tsx`).
- L4 (decisión): la variante `navy` lleva `[&_[data-slot=card-description]]:text-info-foreground`. El primer intento con `group-data-[variant=navy]` perdía la pulseada: Tailwind envuelve `.group` en `:where()`, así que la especificidad igualaba a `text-muted-foreground` y ganaba el orden de la hoja. Un componente cliente (`"use client"`) habría resuelto el contexto, pero la card es HTML plano y no lo necesita.
- L5 (decisión): `CardTitle` declara `text-inherit`. `packages/tokens/tokens.css` da color propio a `h1..h4` en `@layer base` y una regla directa gana a la herencia: sin esto el `h3` quedaba en `--brand-ink-800` sobre `--info` y axe marcaba `color-contrast` (1.16:1).
- L6 (evidencia): `card.yml` = heading de nivel 3, párrafo y texto de cuerpo y pie. Test unitario: el filtro de sombras usa `/(^|:)shadow-/` porque `transition-[box-shadow,transform]` también contiene la palabra "shadow".
- L7 (decisión): la sombra se verifica en dos capas: el test unitario comprueba que la única clase de sombra es `hover:shadow-card` junto a `hover:-translate-y-0.5`, y el spec visual captura reposo y hover por variante y tema (8 goldens `card-{default,navy}-{reposo,hover}-{claro,oscuro}.png`).
- L8 (evidencia): vitest card 5 passed; Playwright a11y 4 passed con `axe violations: 0`; visual en Docker 8 passed al generar los goldens y 8 passed al re-ejecutar sin actualizar.
- L9 (slice): el commit de feature suma 422 líneas autoradas, por encima del umbral de ~400. Se entrega como un solo slice porque el componente, sus stories, los dos specs, los ocho goldens, la fila de docs y este documento son un mismo comportamiento; `Scope limit` registrado acá por decisión del humano si pide dividir.
