# Popover (M5-05, issue #46)

Superficie flotante sobre `@radix-ui/react-popover` para controles, con anclaje por `@floating-ui`, capa `--z-dropdown` (1000) y descarte por `Escape`, click exterior o `PopoverClose`.

Rama `issue/46-popover`, base `main` en `36a6ae9`.

## Specs

S1. `packages/ui/src/components/popover.tsx` sobre `@radix-ui/react-popover`: `Popover`, `PopoverTrigger`, `PopoverAnchor`, `PopoverContent` y `PopoverClose`; `PopoverContent` expone `side` (`top`, `right`, `bottom`, `left`), `align` (`start`, `center`, `end`), `sideOffset` (4 por defecto), `alignOffset`, `collisionPadding` (8 por defecto) y `sticky="always"`. Superficie `--popover` con `--popover-foreground`, borde `--border`, `--radius-lg`, `--shadow-list-hover` y `z-index: var(--z-dropdown)` (1000). `data-slot` en `popover`, `popover-trigger`, `popover-content`, `popover-anchor` y `popover-close`. Ancho por defecto `w-72`, sobrescribible con `className`. Transición de opacidad y escala con `--duration-fast` y `--ease-out`, cancelada con `prefers-reduced-motion`. Exportado desde `packages/ui/src/index.ts`.

S2. Exclusiones: no es `tooltip` (M5-07) ni `hover-card` (M5-06); no implementa flechas ni `arrow`; no agrega posicionamiento propio ni `ResizeObserver`; no compone todavía `command` ni `calendar`.

S3. AC1: `packages/ui/src/components/popover.tsx` exporta las cinco partes con su `data-slot`, todas re-exportadas desde `packages/ui/src/index.ts`.

S4. AC2: el contenido se monta en un portal con `role="dialog"` y `aria-labelledby` apuntando al `id` del trigger.

S5. AC3: con `side="bottom"` el contenido queda por debajo del trigger y con `side="right"` a su derecha: el spec de Playwright compara los bounding boxes del contenido y del trigger.

S6. AC4: `Escape` cierra y devuelve el foco al trigger (`toHaveFocus()`); un click fuera cierra y un click dentro no cierra.

S7. AC5: en la story `CercaDelBorde` el bounding box del contenido queda dentro del viewport (`0..viewport`) con `collisionPadding: 8`.

S8. AC6: el contenido tiene `z-index` computado `1000` y `data-side` igual al `side` pedido.

S9. AC7: el test unitario cierra con `expect(await axe(container)).toHaveNoViolations()` sobre el popover abierto.

S10. AC8: el contrato de controles de `popover.stories.tsx` cumple CSF3: cada prop pública listada tiene `argTypes` con `control`, `options` cuando corresponde y `description` en español, `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global, y `parameters.docs.description.component` en español; `argTypes` de `side` y `align` (`control: "select"`, `options: ["top", "right", "bottom", "left"]` y `["start", "center", "end"]`), `sideOffset` (`control: "number"`) y `defaultOpen` (`control: "boolean"`); stories `Default`, `AlineadoAlFinal`, `CercaDelBorde`, `ConFormulario`.

S11. AC9: `tests/playwright/a11y/popover.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/popover.yml` y los goldens `tests/playwright/__snapshots__/visual/popover-default-light.png`, `popover-default-dark.png` y `popover-izquierda-light.png` con `maxDiffPixelRatio: 0`.

S12. AC10: `tests/playwright/keyboard/popover.spec.ts` entra al trigger con `Tab`, abre con `Enter`, comprueba que el foco pasa al primer enfocable del contenido, cierra con `Escape` y verifica el foco de vuelta en el trigger sin trampa.

S13. AC11: `docs/components.md` tiene la fila de `popover` con `@radix-ui/react-popover` como primitivo, variantes de `side` y `align`, tokens y suite que lo cubre.

## Tasks

| ID  | Specs                | Entrega                                                                                | Commit    |
| --- | -------------------- | -------------------------------------------------------------------------------------- | --------- |
| T1  | S1–S3                | `popover.tsx`, dependencia `@radix-ui/react-popover`, export en `index.ts`             | `a3875fa` |
| T2  | S3, S4, S6, S9       | `popover.test.tsx` con exportaciones, portal, `aria-labelledby`, descarte y axe        | `a3875fa` |
| T3  | S10                  | `popover.stories.tsx` (`Default`, `AlineadoAlFinal`, `CercaDelBorde`, `ConFormulario`) | `a20b47d` |
| T4  | S5, S7, S8, S11, S12 | Specs de Playwright, `popover.yml` y los tres goldens                                  | `a20b47d` |
| T5  | S13                  | Fila en `docs/components.md`                                                           | `a20b47d` |
| T6  | S1–S13               | Verificación independiente, PR y cierre del issue                                      | en curso  |

## Log

- **L1** (pedido): «continúa desde #45 hasta #54».
- **L2** (issue #46): cuerpo leído con `gh issue view 46 --json body -q .body`; la versión completa queda en `/tmp/issue-46.md`, y S1–S13 citan sus cláusulas.
- **L3** (dependencia): `pnpm --filter @vtm/ui add @radix-ui/react-popover` deja `@radix-ui/react-popover ^1.5.1` en `packages/ui/package.json` y actualiza `pnpm-lock.yaml`.
- **L4** (`aria-labelledby`): `@radix-ui/react-popover` 1.5.1 no enlaza el contenido con el trigger por sí solo: escribe `aria-labelledby` sólo cuando hay un `PopoverTitle` dentro (`context.titlePresent`), y Popover no lo lleva. El componente genera un `id` con `useId()` en `Popover`, lo entrega por contexto a `PopoverTrigger` (que lo aplica salvo que el consumidor pase su propio `id`) y `PopoverContent` lo escribe como `aria-labelledby` por defecto.
- **L5** (animación): se reutilizan los keyframes `vtm-dialog-in` y `vtm-dialog-out` de `packages/tokens/tokens.css` (opacidad y escala 0.97) con `--duration-fast` y `--ease-out`, así no se agregan tokens nuevos ni cambia `EXPECTED_CHECKS`.
- **L6** (`data-slot`): `Popover` es el `Root` de Radix y no renderiza nodo, así que los `data-slot` efectivos son cuatro (`popover-trigger`, `popover-anchor`, `popover-content`, `popover-close`). Misma lectura aceptada en `dialog`, `alert-dialog`, `sheet` y `drawer`; el test lo afirma.
- **L7** (loop de Playwright en Docker, `mcr.microsoft.com/playwright:v1.66.1-noble`): con la config temporaria `.tmp-pw-overlay.config.ts` que sirve `apps/storybook/storybook-static` en 6007, `--project=a11y --project=keyboard` dio **6 passed (7.7s)** con axe sin violaciones, `data-side` en bottom y left, la capa 1000, las cajas de bottom y right contra el trigger y el caso `CercaDelBorde` dentro del viewport; escribió `tests/playwright/__snapshots__/aria/popover.yml` (207 B). `--project=visual` dio **3 passed (3.5s)** y escribió `popover-default-light.png` (16933 B), `popover-default-dark.png` (17008 B) y `popover-izquierda-light.png` (17196 B). La config temporaria y `.tmp-pw-out` se borraron después.
- **L8** (desvío corregido): en la primera corrida `side=left` se invirtió a `data-side="right"` porque el trigger, pegado al borde izquierdo, no tenía 288 px libres a la izquierda y floating-ui aplicó colisión. Las stories ahora centran el trigger con `justifyContent: center`, así `side="left"` se sostiene y el golden `popover-izquierda-light.png` muestra el contenido a la izquierda de verdad.
- **L9** (checks locales): `pnpm tsc --noEmit` sin errores; `pnpm vitest run` 329 tests en 46 archivos con `Type Errors no errors`; `pnpm --filter @vtm/storybook build` exit 0 con `overlays-popover--default`, `--alineado-al-final`, `--cerca-del-borde` y `--con-formulario`.
- **L10** (corte de entrega): dos commits, `a3875fa` (componente, dependencia, export y tests unitarios) y `a20b47d` (stories, specs de Playwright, snapshots, fila de docs y este documento). 700 líneas cambiadas en la rama: el corte queda acá y la PR #167 se entrega como una sola unidad revisable porque el componente y su contrato de historias no se pueden revisar por separado.
- **L11** (flake preexistente): en dos de las corridas del hook, `sheet.test.tsx` › «has no axe violations while open on each side» se pasó de los 5 s por defecto con la suite en paralelo (5522 ms) y trabó el commit. El caso audita cuatro lados en serie sobre el portal, así que se le dio un timeout explícito de 30 s en `3bcd394`, sin tocar lo que verifica.
- **L12** (rebase sobre el merge de #45): la rama se rebasó sobre `5582c6b`; la fila de `popover` queda después de la de `drawer` en `docs/components.md` y los commits de la rama son `a3875fa`, `a20b47d` y `18e761f`.
