# #44 · Sheet en los cuatro lados con `--z-sheet` por debajo de los modales

Feature: M5-03 del milestone v1.4 Superposiciones (issue #44, label `epic:overlays`, Depende de M1-01, M1-06, M1-13).
Branch: `issue/44-sheet`, desde `main` en `dbd0ba7`. Documento de sesión: el issue #44 es la especificación canónica.

## Specs

- **S1** (Alcance): "`packages/ui/src/components/sheet.tsx` sobre `@radix-ui/react-dialog`: `Sheet`, `SheetTrigger`, `SheetClose`, `SheetPortal`, `SheetOverlay`, `SheetContent`, `SheetHeader`, `SheetFooter`, `SheetTitle` y `SheetDescription`. `SheetContent` acepta `side` con CVA (`top`, `right`, `bottom`, `left`; por defecto `right`) y escribe `data-side`: los laterales ocupan el alto completo con `w-3/4 sm:max-w-sm`, los horizontales ocupan el ancho completo con `max-h-[80vh]`. Overlay con `--brand-scrim` y panel con `--popover`, `--popover-foreground`, borde `--border` y sombra `--shadow-shell`; overlay y panel llevan `z-index: var(--z-sheet)` (1040) para quedar por debajo de `--z-modal` (1050) y por encima de `--z-overlay` (1030). `SheetTitle` es obligatorio en el tipo y alimenta `aria-labelledby`. Botón de cierre con icono `X`, `sr-only` con el texto `Cerrar` y anillo `--ring`, presente salvo con `showCloseButton={false}`. Las transiciones se cancelan con `prefers-reduced-motion`. `data-slot` en `sheet`, `sheet-trigger`, `sheet-overlay`, `sheet-content`, `sheet-header`, `sheet-footer`, `sheet-title`, `sheet-description` y `sheet-close`. Exportado desde `packages/ui/src/index.ts`."
- **S2** (Aceptación 1): "`packages/ui/src/components/sheet.tsx` exporta las diez partes con su `data-slot`, todas re-exportadas desde `packages/ui/src/index.ts`, y el contenido escribe `data-side` con los cuatro valores de `side`."
- **S3** (Aceptación 2): "Con `side=\"right\"` el panel toca el borde derecho del viewport y con `side=\"left\"` el izquierdo; con `side=\"bottom\"` toca el borde inferior. El spec de Playwright compara el bounding box del panel contra el viewport en cada story."
- **S4** (Aceptación 3): "`Escape` cierra y devuelve el foco al trigger; el botón con nombre accesible `Cerrar` también cierra."
- **S5** (Aceptación 4): "Un click en el overlay cierra; `Tab` y `Shift+Tab` no salen del panel y el foco vuelve al primer enfocable."
- **S6** (Aceptación 5): "El panel tiene nombre accesible del `SheetTitle` y descripción del `SheetDescription`."
- **S7** (Aceptación 6): "El `z-index` computado del overlay y del panel es `1040`, menor que el `1050` del contenido de `Dialog`: el test lo afirma con `getComputedStyle`."
- **S8** (Aceptación 7): "El test unitario cierra con `expect(await axe(container)).toHaveNoViolations()` sobre el sheet abierto en cada lado."
- **S9** (Aceptación 8): "El contrato de controles de `sheet.stories.tsx` cumple CSF3: cada prop pública listada tiene `argTypes` con `control`, `options` cuando corresponde y `description` en español, `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global, y `parameters.docs.description.component` en español; `argTypes` de `side` (`control: \"select\"`, `options: [\"top\", \"right\", \"bottom\", \"left\"]`), `showCloseButton` (`control: \"boolean\"`) y `title` (`control: \"text\"`); stories `Derecha`, `Izquierda`, `Inferior`, `Navegacion`."
- **S10** (Aceptación 9): "`tests/playwright/a11y/sheet.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/sheet.yml` y los goldens `tests/playwright/__snapshots__/visual/sheet-right-light.png`, `sheet-right-dark.png`, `sheet-left-light.png` y `sheet-bottom-dark.png` con `maxDiffPixelRatio: 0`."
- **S11** (Aceptación 10): "`tests/playwright/keyboard/sheet.spec.ts` entra al trigger con `Tab`, abre con `Enter`, recorre el panel con `Tab` sin salir, cierra con `Escape` y comprueba que el foco vuelve al trigger sin trampa."
- **S12** (Aceptación 11): "`docs/components.md` tiene la fila de `sheet` con `@radix-ui/react-dialog` como primitivo, variantes de `side`, tokens y la capa `--z-sheet` en la columna de tokens."
- **Exclusiones**: "No es `dialog` (M5-01): el panel anclado a un borde es este componente. No es `drawer` (M5-04): el sheet no arrastra ni tiene snap points. No implementa el menú de navegación móvil del bloque de marca de M3. No agrega estado propio de apertura ni una variante sin modal."

## Tasks

| Id  | Specs              | Ruta                                                                                  | Commit    |
| --- | ------------------ | ------------------------------------------------------------------------------------- | --------- |
| T1  | S1, S2, S6         | Componente `sheet.tsx`, export en `index.ts`, keyframes `vtm-sheet-*` en `tokens.css` | `4f4e91e` |
| T2  | S1, S4, S5, S7, S8 | `sheet.test.tsx` (9 tests) y `sheet.test-d.ts` (2 type tests)                         | `4f4e91e` |
| T3  | S9                 | `sheet.stories.tsx` (`Derecha`, `Izquierda`, `Inferior`, `Navegacion`)                | `4eb1202` |
| T4  | S3, S10, S11       | Specs de Playwright, `sheet.yml` y los cuatro goldens                                 | `4eb1202` |
| T5  | S12                | Fila en `docs/components.md` y este documento                                         | `4eb1202` |

## Log

- **L1** (pedido original, verbatim): «continúa con #44»
- **L2** (issue): el cuerpo de #44 se copió tal cual en `## Specs`; el issue es la traza canónica y este documento es la de sesión.
- **L3** (hecho de la librería): `@radix-ui/react-dialog` 1.3.8 no emite `aria-modal` (0 coincidencias en su `dist/index.mjs`); `SheetContent` lo fija en `true` antes del spread de props, igual que `DialogContent` en M5-01. `Sheet` y `SheetPortal` no renderizan nodo: los `data-slot` efectivos son ocho (trigger, overlay, content, header, footer, title, description y close, que aparece dos veces si hay botón integrado y `SheetClose` propio).
- **L4** (diseño de motion): se agregan ocho keyframes `vtm-sheet-in-{right,left,top,bottom}` y `vtm-sheet-out-*` a `packages/tokens/tokens.css` (sección 7), con `translate` en vez de `transform` para no pisar el centrado ni el `scale` de otros overlays. El telón reutiliza `vtm-overlay-in/out` y todas las clases llevan `motion-reduce:animate-none`.
- **L5** (evidencia unitaria): `pnpm vitest run packages/ui/src/components/sheet.test.tsx` → 9 passed, `Type Errors  no errors`. El test de `S7` lee `--z-sheet` (1040) y `--z-modal` (1050) de `packages/tokens/tokens.css`, mapea las clases a esos valores en un `<style>` porque jsdom no aplica Tailwind y consulta `getComputedStyle(...).zIndex` sobre overlay, panel y contenido de `Dialog`.
- **L6** (evidencia en Docker): `11 passed (16.6s)` con axe sin violaciones (los cinco tags), `z-index` 1040 en overlay y panel, geometría por lado, teclado completo y los cuatro goldens con `maxDiffPixelRatio: 0`. Snapshots: `aria/sheet.yml` (390 B), `visual/sheet-right-light.png` (29741 B), `sheet-right-dark.png` (29833 B), `sheet-left-light.png` (27520 B), `sheet-bottom-dark.png` (28146 B).
- **L7** (medidas reales, viewport 1280×720, tras la animación): `right` x=896 ancho 384 alto 720 (toca 1280); `left` x=0 ancho 384 alto 720; `bottom` y=497 alto 223 ancho 1280 (toca 720 y respeta `max-h-[80vh]`); `z-index` computado 1040/1040 en contenido y telón.
- **L8** (desvío de validación): el issue propone `pnpm playwright test --project=visual tests/playwright/a11y/sheet.spec.ts`, pero el proyecto `visual` del repo selecciona `tests/playwright/visual/**`; los goldens viven en `tests/playwright/visual/sheet.spec.ts` y las mediciones de geometría quedaron en `tests/playwright/a11y/sheet.spec.ts`.
- **L9** (checks locales): `pnpm tsc --noEmit` exit 0; `pnpm biome ci` exit 0 (305 archivos, 166 warnings, 1 info); `pnpm vitest run` 322 tests en verde (45 archivos); `pnpm --filter @vtm/storybook build` exit 0 con `overlays-sheet--derecha`, `--izquierda`, `--inferior` y `--navegacion` en `apps/storybook/storybook-static/index.json`.
- **L10** (envío): dos commits en `issue/44-sheet`; PR abierto contra `main` con `Closes #44`.
- L11 (slice): 661 líneas en `ec471bf` (componente, tokens, export y tests) y 427 en `4eb1202` (stories, Playwright, snapshots, docs y este documento); total 1088 líneas en dos commits.
