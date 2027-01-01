# HoverCard (M5-06, issue #47)

Vista previa sobre `@radix-ui/react-hover-card`, con retardos de Radix (700/300 ms), capa `--z-overlay` (1030) y contenido sin controles enfocables.

Rama `issue/47-hover-card`, base `main` en `5582c6b`.

## Specs

S1. `packages/ui/src/components/hover-card.tsx` sobre `@radix-ui/react-hover-card`: `HoverCard`, `HoverCardTrigger` y `HoverCardContent`; `HoverCard` fija `openDelay` (700 por defecto) y `closeDelay` (300 por defecto) por props; `HoverCardContent` expone `side`, `align`, `sideOffset` (4) y `collisionPadding` (8). Superficie `--popover` con `--popover-foreground`, borde `--border`, `--shadow-tooltip`, `--radius-lg`, texto secundario `--muted-foreground` y `z-index: var(--z-overlay)` (1030). `data-slot` en el trigger y el contenido. Las transiciones se cancelan con `prefers-reduced-motion`. Exportado desde `packages/ui/src/index.ts`.

S2. Exclusiones: no es `tooltip`; no es `popover` (no lleva controles ni abre con click); no permite contenido interactivo adentro; no agrega retardo propio por temporizador, el retardo es de Radix.

S3. AC1: `packages/ui/src/components/hover-card.tsx` exporta las tres partes, todas re-exportadas desde `packages/ui/src/index.ts`.

S4. AC2: con `openDelay={700}` y `closeDelay={300}` y `vi.useFakeTimers()`, el contenido no está a los 699 ms y está a los 700 ms; al salir sigue visible a los 299 ms y se cierra a los 300 ms.

S5. AC3: el foco de teclado en el trigger abre el contenido: tras un `Tab` hasta el trigger, `[data-slot="hover-card-content"]` está en el documento y visible.

S6. AC4: el contenido no tiene ningún elemento enfocable: `content.querySelectorAll(FOCUSABLE_SELECTOR).length` es 0, afirmado en las tres stories.

S7. AC5: `Escape` cierra el contenido abierto por foco sin mover el foco fuera del trigger.

S8. AC6: en la story `ConTextoDuplicado` el texto del contenido existe también fuera de él: el test lo afirma con `getAllByText(...)` y longitud mayor que 1.

S9. AC7: el test unitario cierra con `expect(await axe(container)).toHaveNoViolations()`.

S10. AC8: el contrato de controles de `hover-card.stories.tsx` cumple CSF3: `argTypes` con `control`, `options` cuando corresponde y `description` en español, `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global, y `parameters.docs.description.component` en español; `argTypes` de `side` y `align` (`control: "select"`) y `openDelay` y `closeDelay` (`control: "number"`, 700 y 300 por defecto); stories `Default`, `ConTextoDuplicado`, `LadoDerecho`.

S11. AC9: `tests/playwright/a11y/hover-card.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/hover-card.yml` y los goldens `hover-card-default-light.png` y `hover-card-default-dark.png` con `maxDiffPixelRatio: 0`.

S12. AC10: `tests/playwright/keyboard/hover-card.spec.ts` enfoca el trigger con `Tab` y comprueba que el contenido aparece, lo cierra con `Escape` manteniendo el foco en el trigger y sale con `Tab` al control siguiente sin trampa.

S13. AC11: `docs/components.md` tiene la fila de `hover-card` con `@radix-ui/react-hover-card` como primitivo, variantes de `side` y `align`, tokens y suite que lo cubre.

## Tasks

| ID  | Specs           | Entrega                                                                               | Commit    |
| --- | --------------- | ------------------------------------------------------------------------------------- | --------- |
| T1  | S1–S3           | `hover-card.tsx`, dependencia `@radix-ui/react-hover-card`, export en `index.ts`      | `66da245` |
| T2  | S4–S9           | `hover-card.test.tsx` con retardos, foco, enfocables, `Escape`, texto duplicado y axe | `66da245` |
| T3  | S10             | `hover-card.stories.tsx` (`Default`, `ConTextoDuplicado`, `LadoDerecho`)              | `34f759b` |
| T4  | S6, S8, S11–S12 | Specs de Playwright, `hover-card.yml` y los dos goldens                               | `34f759b` |
| T5  | S13             | Fila en `docs/components.md`                                                          | `34f759b` |
| T6  | S1–S13          | Verificación independiente, PR y cierre del issue                                     | pend.     |

## Log

- **L1** (pedido): «continúa desde #45 hasta #54».
- **L2** (issue #47): cuerpo leído en `/tmp/issue-47.md`; S1–S13 citan sus cláusulas.
- **L3** (dependencia): `pnpm --filter @vtm/ui add @radix-ui/react-hover-card` deja `@radix-ui/react-hover-card ^1.3.3`.
- **L4** (`data-slot`): `HoverCard` es el `Root` de Radix y no renderiza nodo, así que los `data-slot` efectivos son dos (`hover-card-trigger`, `hover-card-content`). Misma lectura aceptada en `dialog`, `alert-dialog`, `sheet`, `drawer` y `popover`.
- **L5** (texto secundario): la superficie del contenido usa `text-muted-foreground` y el título que compone la story usa `text-popover-foreground`, que es el reparto que pide el issue para una tarjeta con título y cuerpo.
- **L6** (retardos): el test de retardos usa `fireEvent.pointerEnter` / `pointerLeave` con temporizadores falsos en vez de `userEvent.hover`, porque `userEvent` con `vi.useFakeTimers()` se queda esperando y el caso se pasa de los 5 s.
- **L7** (axe): el contenido se monta en un portal fuera de `#storybook-root`; axe sobre `baseElement` marca la regla de mejor práctica `region` porque el portal queda fuera de todo landmark, así que el test unitario audita `container` como pide el AC7 y la auditoría del portal la hace el spec de Playwright con los cinco tags WCAG.
- **L8** (paso 1 de verificación): `pnpm tsc --noEmit` limpio; `pnpm vitest run` 343 tests en 49 archivos; Playwright en Docker con `a11y` + `keyboard` 8 passed y `visual` 2 passed escribiendo `hover-card-default-light.png` y `hover-card-default-dark.png`; `pnpm --filter @vtm/storybook build` construye las cuatro entradas `overlays-hovercard--{docs,default,con-texto-duplicado,lado-derecho}`.
- **L9** (ids de story): Storybook deriva `overlays-hovercard--default` de `Overlays/HoverCard` (sin guion entre `hover` y `card`), no `overlays-hover-card--default`; la primera corrida de Playwright falló con «element(s) not found» y se corrigieron los tres specs.
- **L10** (tamaño de la porción): 529 líneas cambiadas en 2 commits, por encima de las ~400 de una porción cómoda; la entrega es una sola PR porque los commits son la unidad componente/tests y stories/specs/docs del mismo comportamiento, con los goldens visuales como evidencia de revisión.
- **L11** (pre-commit): la primera pasada del hook falló en vitest por dos timeouts de 5 s ajenos al cambio (`radio-group.test.tsx` y `select.test.tsx` con 5,5 s); el reintento con el mismo mensaje pasó con 343 tests verdes.
- **L12** (verificación independiente): `gentle-ai-verify` sobre el head `e8b4be6` dio S1–S13 cumplidos, sin defectos causados por el cambio, con `pnpm vitest run` en 349 tests y 50 archivos y los dos goldens comparados en Docker; la única observación fue que la tabla de tareas seguía en `pend.`, corregida en este commit. `--popover-foreground` se aplica en la composición de la story y no dentro de `hover-card.tsx`, como registra L5.
