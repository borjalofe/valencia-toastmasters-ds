# #45 · Drawer inferior con snap points sobre `vaul`

Feature: M5-04 del milestone v1.4 Superposiciones (issue #45, label `epic:overlays`, Depende de M1-01, M1-06, M1-13).
Branch: `issue/45-drawer`, desde `main` en `36a6ae9`. Documento de sesión: el issue #45 es la especificación canónica.

## Specs

- **S1** (Alcance): "`packages/ui/src/components/drawer.tsx` sobre `vaul`, que envuelve el primitivo Dialog de Radix: `Drawer`, `DrawerTrigger`, `DrawerPortal`, `DrawerOverlay`, `DrawerContent`, `DrawerHeader`, `DrawerFooter`, `DrawerTitle`, `DrawerDescription`, `DrawerClose` y `DrawerHandle`. `vaul` se declara en `packages/ui/package.json`. `DrawerContent` expone `snapPoints` (`(string | number)[]`), `activeSnapPoint` y `setActiveSnapPoint` y escribe `data-slot="drawer-content"` y `data-snap-point` con el punto activo; el resto de partes llevan `drawer`, `drawer-trigger`, `drawer-overlay`, `drawer-header`, `drawer-footer`, `drawer-title`, `drawer-description`, `drawer-close` y `drawer-handle`. Superficie `--popover` con `--popover-foreground`, esquinas superiores `--radius-xl`, overlay `--brand-scrim`, asa con `--border` y `z-index: var(--z-sheet)` (1040). El arrastre nunca es la única forma de cerrar: `DrawerClose` con icono `X`, `sr-only` con el texto `Cerrar` y anillo `--ring` está siempre presente, y los controles internos llevan `data-vaul-no-drag` para que arrastrarlos no mueva el panel. `Escape` cierra y devuelve el foco al trigger. Las animaciones se cancelan con `prefers-reduced-motion`. Exportado desde `packages/ui/src/index.ts`."
- **S2** (Aceptación 1): "`packages/ui/src/components/drawer.tsx` exporta las once partes con su `data-slot`, todas re-exportadas desde `packages/ui/src/index.ts`, y `vaul` aparece en `packages/ui/package.json`."
- **S3** (Aceptación 2): "Abrir con click, `Enter` o `Space` sobre el trigger monta el contenido en el portal con `role="dialog"` y nombre accesible del `DrawerTitle`, y el foco queda dentro del contenido."
- **S4** (Aceptación 3): "El botón de cierre se alcanza con `Tab` y cierra con `Enter`; `Escape` también cierra y devuelve el foco al trigger."
- **S5** (Aceptación 4): "Con `snapPoints={[0.5, 1]}` y `activeSnapPoint={0.5}` el alto renderizado del panel es la mitad del viewport con tolerancia de 2 px: el spec de Playwright mide el bounding box del panel y del viewport."
- **S6** (Aceptación 5): "`DrawerClose` y los controles internos llevan `data-vaul-no-drag`: el test lo afirma con `toHaveAttribute` sobre el botón de cierre y sobre el `Button` del pie."
- **S7** (Aceptación 6): "El overlay tiene el scrim `--brand-scrim` y el `z-index` computado del overlay y del panel es `1040`."
- **S8** (Aceptación 7): "El test unitario cierra con `expect(await axe(container)).toHaveNoViolations()` sobre el drawer abierto."
- **S9** (Aceptación 8): "El contrato de controles de `drawer.stories.tsx` cumple CSF3: cada prop pública listada tiene `argTypes` con `control`, `options` cuando corresponde y `description` en español, `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global, y `parameters.docs.description.component` en español; `argTypes` de `activeSnapPoint` (`control: "range"`, mínimo 0.3, máximo 1, paso 0.1), `showHandle` (`control: "boolean"`) y `title` (`control: "text"`); stories `Default`, `SnapMedio`, `Largo`, `ConFormulario`."
- **S10** (Aceptación 9): "`tests/playwright/a11y/drawer.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/drawer.yml` y los goldens `tests/playwright/__snapshots__/visual/drawer-default-light.png`, `drawer-default-dark.png`, `drawer-snap-light.png` y `drawer-snap-dark.png` con `maxDiffPixelRatio: 0`."
- **S11** (Aceptación 10): "`tests/playwright/keyboard/drawer.spec.ts` entra al trigger con `Tab`, abre con `Enter`, alcanza el botón `Cerrar` con `Tab`, lo activa con `Enter`, comprueba que el foco vuelve al trigger y que el `Tab` siguiente sigue la página sin trampa de foco."
- **S12** (Aceptación 11): "`docs/components.md` tiene la fila de `drawer` con `vaul` como primitivo, variantes de snap points, tokens y la capa `--z-sheet`."
- **Exclusiones**: "No sustituye a `sheet` (M5-03): el drawer es el cajón inferior con arrastre y snap points, el sheet es el panel lateral de los cuatro lados. No implementa gestos propios ni lee eventos de puntero a mano: el arrastre lo resuelve `vaul`. No agrega estado de apertura propio. No hay lista de destinos de navegación: eso es M3 o M6."

## Tasks

| Id  | Specs             | Ruta                                                                    | Commit |
| --- | ----------------- | ----------------------------------------------------------------------- | ------ |
| T1  | S1, S2            | Componente `drawer.tsx`, dependencia `vaul`, export en `index.ts`       | pend.  |
| T2  | S2, S3, S4, S6–S8 | `drawer.test.tsx` (10 tests) y `drawer.test-d.ts` (2 type tests)        | pend.  |
| T3  | S9                | `drawer.stories.tsx` (`Default`, `SnapMedio`, `Largo`, `ConFormulario`) | pend.  |
| T4  | S5, S10, S11      | Specs de Playwright, `drawer.yml` y los cuatro goldens                  | pend.  |
| T5  | S12               | Fila en `docs/components.md` y este documento                           | pend.  |

## Log

- **L1** (pedido original, verbatim): «continúa desde #45 hasta #54»
- **L2** (issue): el cuerpo de #45 se copió tal cual en `## Specs`; el issue es la traza canónica y este documento es la de sesión.
- **L3** (hecho de la librería): `vaul` 1.1.2 envuelve el primitivo Dialog de Radix y no emite `aria-modal`; `DrawerContent` lo fija en `true` antes del spread de props, igual que `DialogContent` y `SheetContent`. `Drawer` y `DrawerPortal` no renderizan nodo: los `data-slot` efectivos son nueve.
- **L4** (choque de CSS): vaul inyecta su propio CSS con `animation-name` y `transition` sobre `[data-vaul-drawer]` y con fondo y tamaño fijos sobre `[data-vaul-handle]`; las clases del asa usan modificadores `!` y el panel y el telón llevan `motion-reduce:!animate-none motion-reduce:!transition-none`.
- **L5** (alto del panel con snap points): vaul escribe `--snap-point-height` y baja el panel con `translate3d(0, esa variable, 0)`. Para que la caja mida el punto activo y el borde inferior quede a ras, con snap points el panel se ancla con `top-0` y su alto es `calc(100dvh - var(--snap-point-height, 0px))`; sin snap points usa `bottom-0` y `max-h-[85dvh]`.
- **L6** (tests unitarios): `pnpm vitest run packages/ui/src/components/drawer.test.tsx` → 10 passed, `Type Errors  no errors`. vaul consulta `matchMedia` (jsdom no lo trae) y su CSS inyectado deja a Radix Presence esperando un `animationend` que jsdom no emite: el test apaga animaciones en `beforeAll` y el cierre real se cubre en el spec de teclado.
- **L7** (evidencia en Docker): `6 passed (4.7s)` en `a11y` + `keyboard` y `4 passed (2.0s)` en `visual`. axe sin violaciones con los cinco tags, scrim comparado contra `var(--brand-scrim)` resuelto en el documento, `z-index` 1040 en telón y panel, la caja del `SnapMedio` en la mitad del viewport con el borde inferior a ras, y los cuatro goldens con `maxDiffPixelRatio: 0`. Snapshots: `aria/drawer.yml` (398 B), `visual/drawer-default-light.png` (29926 B), `drawer-default-dark.png` (30004 B), `drawer-snap-light.png` (30220 B), `drawer-snap-dark.png` (30297 B).
- **L8** (desvío de validación): el issue propone `pnpm playwright test --project=visual tests/playwright/a11y/drawer.spec.ts`, pero el proyecto `visual` del repo selecciona `tests/playwright/visual/**`; los goldens viven en `tests/playwright/visual/drawer.spec.ts` y las mediciones de geometría quedaron en `tests/playwright/a11y/drawer.spec.ts`.
- **L9** (checks locales): `pnpm tsc --noEmit` exit 0; `pnpm exec biome ci` exit 0 (314 archivos, 179 warnings, 2 infos); `pnpm vitest run` 335 tests en verde (47 archivos); `pnpm --filter @vtm/storybook build` exit 0 con `overlays-drawer--default`, `--snap-medio`, `--largo` y `--con-formulario` en `apps/storybook/storybook-static/index.json`.
- **L10** (rebanadas): 665 líneas propias en `55dcf5f` (componente, dependencia, export, tests unitarios y de tipos) y 516 en `80a8fce` (stories, specs de Playwright, snapshots, fila de `docs/components.md` y este documento); total 1181 líneas propias en dos commits de trabajo, por encima de la rebanada de ~400 líneas: la frontera queda registrada acá y el envío va como una sola PR con `Closes #45`.
