# Tooltip (M5-07, issue #48)

Ayuda breve sobre `@radix-ui/react-tooltip`, enlazada por `aria-describedby` que escribe Radix, con `role="tooltip"` y capa `--z-overlay` (1030).

Rama `issue/48-tooltip`, base `main` en `ee75483`.

## Specs

S1. `packages/ui/src/components/tooltip.tsx` sobre `@radix-ui/react-tooltip`: `TooltipProvider` (con `delayDuration` 700 y `skipDelayDuration` 300 por defecto), `Tooltip`, `TooltipTrigger` y `TooltipContent`. Radix enlaza contenido y trigger por `aria-describedby` y renderiza el contenido con `role="tooltip"`: el componente no escribe ninguno de los dos. `TooltipContent` expone `side`, `align`, `sideOffset` (4) y `collisionPadding` (8). Superficie `--popover` con `--popover-foreground`, borde `--border`, `--shadow-tooltip`, `--radius-md`, tamaño `--text-sm` y `z-index: var(--z-overlay)` (1030). El tooltip nunca es la única etiqueta de un control: el trigger conserva su nombre accesible propio y el tooltip solo añade la descripción. `data-slot` en `tooltip`, `tooltip-trigger` y `tooltip-content`. Exportado desde `packages/ui/src/index.ts`.

S2. Exclusiones: no contiene controles dentro (un tooltip con botón o enlace es un `popover`, M5-05); no es `hover-card` (M5-06); no implementa posicionamiento ni retardo propios; no agrega `aria-describedby` a mano; no se usa para texto que no esté también en la página o en el nombre accesible del trigger.

S3. AC1: `packages/ui/src/components/tooltip.tsx` exporta las cuatro partes con su `data-slot`, todas re-exportadas desde `packages/ui/src/index.ts`.

S4. AC2: con el foco de teclado en el trigger, el contenido aparece, tiene `role="tooltip"` y el trigger tiene `aria-describedby` igual al `id` del contenido (`toHaveAttribute`).

S5. AC3: con el puntero, el contenido aparece tras `delayDuration`; con `delayDuration={0}` aparece en el acto, comprobado con temporizadores falsos de Vitest.

S6. AC4: el contenido no tiene elementos enfocables: `content.querySelectorAll(FOCUSABLE_SELECTOR).length` es 0.

S7. AC5: `Escape` cierra el tooltip sin mover el foco fuera del trigger.

S8. AC6: el trigger conserva su nombre accesible con el tooltip abierto: el test consulta `getByRole("button", { name: "Copiar enlace" })` y `toHaveAccessibleName`.

S9. AC7: el test unitario cierra con `expect(await axe(container)).toHaveNoViolations()`.

S10. AC8: el contrato de controles de `tooltip.stories.tsx` cumple CSF3: cada prop pública listada tiene `argTypes` con `control`, `options` cuando corresponde y `description` en español, `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global, y `parameters.docs.description.component` en español; `argTypes` de `side` y `align` (`control: "select"`), `sideOffset` y `delayDuration` (`control: "number"`); stories `Default`, `DelayCero`, `ConEtiquetaDeIcono`.

S11. AC9: `tests/playwright/a11y/tooltip.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/tooltip.yml` y los goldens `tests/playwright/__snapshots__/visual/tooltip-default-light.png` y `tooltip-default-dark.png` con `maxDiffPixelRatio: 0`.

S12. AC10: `tests/playwright/keyboard/tooltip.spec.ts` enfoca el trigger con `Tab` y comprueba que el tooltip aparece y que el `aria-describedby` está presente, lo cierra con `Escape`, confirma que el foco sigue en el trigger y sale con `Tab` al control siguiente sin trampa.

S13. AC11: `docs/components.md` tiene la fila de `tooltip` con `@radix-ui/react-tooltip` como primitivo, variantes de `side` y `align`, tokens y suite que lo cubre.

## Tasks

| ID  | Specs   | Entrega                                                                             | Commit    |
| --- | ------- | ----------------------------------------------------------------------------------- | --------- |
| T1  | S1–S3   | `tooltip.tsx`, dependencia `@radix-ui/react-tooltip`, export en `index.ts`          | `81f1d9e` |
| T2  | S4–S9   | `tooltip.test.tsx` con foco, retardos, enfocables, `Escape`, nombre accesible y axe | `81f1d9e` |
| T3  | S10     | `tooltip.stories.tsx` (`Default`, `DelayCero`, `ConEtiquetaDeIcono`)                | `40ea9c0` |
| T4  | S11–S12 | Specs de Playwright, snapshot ARIA y los dos goldens                                | `40ea9c0` |
| T5  | S13     | Fila en `docs/components.md`                                                        | `40ea9c0` |
| T6  | S1–S13  | Verificación independiente, PR y cierre del issue                                   | pend.     |

## Log

- **L1** (pedido): «continúa desde #45 hasta #54».
- **L2** (issue #48): cuerpo leído en `/tmp/issue-48.md`; S1–S13 citan sus cláusulas.
- **L3** (dependencia): `pnpm --filter @vtm/ui add @radix-ui/react-tooltip` deja `@radix-ui/react-tooltip ^1.5.3`.
- **L4** (`data-slot`): `Tooltip` (el `Root` de Radix) y `TooltipProvider` no renderizan nodo, así que los `data-slot` efectivos son dos (`tooltip-trigger`, `tooltip-content`) sobre las dos partes que renderizan DOM; es la misma lectura aceptada en `dialog`, `alert-dialog`, `sheet`, `drawer`, `popover` y `hover-card`. El valor `tooltip` no se escribe en ningún nodo porque no hay nodo donde escribirlo.
- **L5** (retardos): `delayDuration` 700 y `skipDelayDuration` 300 son props de `TooltipProvider` en Radix; el componente las fija por defecto y las sigue exponiendo. El foco de teclado abre en el acto (`handleOpen` de Radix), el retardo solo aplica al puntero.
- **L6** (animación): el contenido reusa `vtm-dialog-in`/`vtm-dialog-out` con `--duration-fast` y `--ease-out` y `motion-reduce:animate-none`, colgado de los estados `delayed-open` e `instant-open` que escribe Radix; no se agregaron tokens.
- **L7** (unidad, S4–S9): `pnpm vitest run packages/ui/src/components/tooltip.test.tsx` → 7 tests en verde y `Type Errors no errors`. El foco abre en el acto (`handleOpen` de Radix en `onFocus`), así que el caso de `delayDuration` se prueba con `fireEvent.pointerMove` y temporizadores falsos; `DelayCero` usa `delayDuration={0}`.
- **L8** (stories, S10): `pnpm --filter @vtm/storybook build` deja las entradas `overlays-tooltip--{docs,default,delay-cero,con-etiqueta-de-icono}`. `DelayCero` fija `delayDuration: 0`; `ConEtiquetaDeIcono` usa un `Button size="icon"` con `aria-label="Copiar enlace"`, así el nombre accesible no depende del tooltip.
- **L9** (Playwright, S11–S12): `a11y` 4 passed, `keyboard` 1 passed y `visual` 2 passed en Docker con `.tmp-pw-overlay.config.ts`; axe con `violations: 0`; snapshot ARIA `tests/playwright/__snapshots__/aria/tooltip.yml` con `- tooltip "Copia la dirección de esta reunión"` y goldens `tooltip-default-light.png` y `tooltip-default-dark.png`. El spec de a11y comprueba `role="tooltip"`, `z-index` 1030, `aria-describedby` igual al `id` del contenido, el nombre accesible del trigger y cero enfocables dentro del contenido.
- **L10** (porción): dos commits, 554 líneas autoradas contando lockfile excluido; el corte cae en `40ea9c0` y se entrega en una sola PR. `.tmp-pw-overlay.config.ts` y `.tmp-pw-out` quedaron eliminados después de las corridas.
