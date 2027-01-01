# DropdownMenu (M5-08, issue #49)

Menú de acciones sobre `@radix-ui/react-dropdown-menu`, con teclado completo de Radix, typeahead y submenús, en la capa `--z-dropdown` (1000).

Rama `issue/49-dropdown-menu`, base `main` en `ee75483`.

## Specs

S1. `packages/ui/src/components/dropdown-menu.tsx` sobre `@radix-ui/react-dropdown-menu`: `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuPortal`, `DropdownMenuContent`, `DropdownMenuGroup`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent` y `DropdownMenuShortcut`. `DropdownMenuItem` acepta `variant` con CVA (`default`, `destructive` con texto `--destructive` y resaltado `--destructive` con `--destructive-foreground`) e `inset` (boolean). Superficie `--popover` con `--popover-foreground`, borde `--border`, `--shadow-list-hover`, `--radius-lg` y `z-index: var(--z-dropdown)` (1000); el ítem resaltado usa `--accent` con `--accent-foreground`, y las etiquetas de grupo, los atajos y los ítems deshabilitados usan `--muted-foreground`. El teclado es de Radix: `Enter`, `Space` y `ArrowDown` abren; `ArrowUp`, `ArrowDown`, `Home` y `End` mueven con foco activo; el typeahead salta al ítem que empieza con la letra tecleada; `ArrowRight` abre el submenú y `ArrowLeft` lo cierra; `Enter` y `Space` activan; `Escape` cierra y devuelve el foco al trigger; `Tab` cierra el menú. `data-slot` en cada parte con el prefijo `dropdown-menu`. Exportado desde `packages/ui/src/index.ts`.

S2. Exclusiones: «No reemplaza a `select` de M2 ni a `combobox` (M5-12): aquí no se escribe texto para filtrar, se elige en una lista de acciones. No es `context-menu` (M5-09) ni `menubar` (M5-10). No agrega navegación propia por teclado ni `onKeyDown`. No tiene estado de filtro ni carga remota, así que no se monta MSW.»

S3. AC1: `packages/ui/src/components/dropdown-menu.tsx` exporta las quince partes con su `data-slot`, todas re-exportadas desde `packages/ui/src/index.ts`.

S4. AC2: «Abrir con `Enter`, con `Space` o con `ArrowDown` sobre el trigger enfoca el primer ítem (`toHaveFocus()`); `ArrowDown` y `ArrowUp` recorren en ciclo, `Home` y `End` van al primero y al último.»

S5. AC3: «Typeahead: con los ítems `Editar`, `Duplicar` y `Eliminar` en el menú abierto, teclear `e` enfoca `Eliminar` y un segundo `e` enfoca `Editar`; el test lo afirma con `toHaveFocus()`.»

S6. AC4: «`Enter` sobre el ítem enfocado llama `onSelect` de `vi.fn()` una vez y cierra el menú; `Escape` cierra y devuelve el foco al trigger.»

S7. AC5: «`ArrowRight` sobre `DropdownMenuSubTrigger` abre el submenú con el foco en su primer ítem y `ArrowLeft` vuelve al ítem padre con el foco.»

S8. AC6: «`DropdownMenuCheckboxItem` deja `aria-checked="true"` al activarse; `DropdownMenuRadioItem` deja `aria-checked="true"` en una sola opción del grupo; el test lo afirma con `toHaveAttribute`.»

S9. AC7: «`DropdownMenuItem variant="destructive"` renderiza con la clase que enlaza `--destructive` y el ítem resaltado aplica el par `--destructive` y `--destructive-foreground`.»

S10. AC8: «El test unitario cierra con `expect(await axe(container)).toHaveNoViolations()` sobre el menú abierto.»

S11. AC9: «El contrato de controles de `dropdown-menu.stories.tsx` cumple CSF3: cada prop pública listada tiene `argTypes` con `control`, `options` cuando corresponde y `description` en español, `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global, y `parameters.docs.description.component` en español; `argTypes` de `side` y `align` (`control: "select"`), `inset` (`control: "boolean"`) y `variant` (`control: "select"`, `options: ["default", "destructive"]`); stories `Default`, `ConSubmenu`, `ConCasillas`, `ConRadiogrupo`, `Destructivo`.»

S12. AC10: «`tests/playwright/a11y/dropdown-menu.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/dropdown-menu.yml` y los goldens `tests/playwright/__snapshots__/visual/dropdown-menu-default-light.png`, `dropdown-menu-default-dark.png`, `dropdown-menu-submenu-light.png` y `dropdown-menu-destructive-light.png` con `maxDiffPixelRatio: 0`.»

S13. AC11: «`tests/playwright/keyboard/dropdown-menu.spec.ts` enfoca el trigger con `Tab`, abre con `Enter`, recorre con `ArrowDown`, activa con `Enter`, reabre, cierra con `Escape` comprobando el foco en el trigger y sale con `Tab` al control siguiente sin trampa de foco.»

S14. AC12: «`docs/components.md` tiene la fila de `dropdown-menu` con `@radix-ui/react-dropdown-menu` como primitivo, variantes de ítem y `side`/`align`, tokens y suite que lo cubre.»

## Tasks

| ID  | Specs   | Entrega                                                                                              | Commit    |
| --- | ------- | ---------------------------------------------------------------------------------------------------- | --------- |
| T1  | S1–S3   | `dropdown-menu.tsx`, dependencia `@radix-ui/react-dropdown-menu`, export en `index.ts`               | `c25a5e4` |
| T2  | S4–S10  | `dropdown-menu.test.tsx` con apertura, ciclo, typeahead, activación, submenú, casillas y axe         | `c25a5e4` |
| T3  | S11     | `dropdown-menu.stories.tsx` (`Default`, `ConSubmenu`, `ConCasillas`, `ConRadiogrupo`, `Destructivo`) | `3e8151a` |
| T4  | S12–S13 | Specs de Playwright, snapshot ARIA y los cuatro goldens                                              | `3e8151a` |
| T5  | S14     | Fila en `docs/components.md`                                                                         | `3e8151a` |
| T6  | S1–S14  | Verificación independiente, PR y cierre del issue                                                    | pend.     |

## Log

- **L1** (pedido): «continúa desde #45 hasta #54».
- **L2** (issue #49): cuerpo leído en `/tmp/issue-49.md`; S1–S14 citan sus cláusulas.
- **L3** (dependencia): `pnpm --filter @vtm/ui add @radix-ui/react-dropdown-menu` deja `@radix-ui/react-dropdown-menu ^2.3.3`.
- **L4** (`data-slot`): quince partes exportadas; `DropdownMenu` (Root), `DropdownMenuPortal` y `DropdownMenuSub` no renderizan nodo, así que los `data-slot` efectivos son trece sobre las partes que renderizan DOM (`dropdown-menu-trigger`, `-content`, `-group`, `-item`, `-checkbox-item`, `-item-indicator`, `-radio-group`, `-radio-item`, `-label`, `-separator`, `-shortcut`, `-sub-trigger`, `-sub-content`). Es la misma lectura aceptada en `dialog`, `alert-dialog`, `sheet`, `drawer`, `popover`, `hover-card` y `tooltip`.
- **L5** (ciclo de flechas): Radix no cicla por defecto (`loop` vale `false`); `DropdownMenuContent` y `DropdownMenuSubContent` fijan `loop = true` como valor por defecto, sobreescribible, para cumplir S4 sin escribir `onKeyDown`.
- **L6** (casillas y radiogrupo): activar un `DropdownMenuCheckboxItem` o un `DropdownMenuRadioItem` cerraba el menú y dejaba `aria-checked` fuera del árbol; el `onSelect` propio llama al del usuario y hace `event.preventDefault()` para que el menú quede abierto y el estado se pueda leer con `toHaveAttribute`. Sigue sin `onKeyDown`.
- **L7** (unidad, S4–S10): `pnpm vitest run packages/ui/src/components/dropdown-menu.test.tsx` → 8 tests en verde y `Type Errors no errors`.
- **L8** (stories, S11): `pnpm --filter @vtm/storybook build` deja las entradas `overlays-dropdownmenu--{docs,default,con-submenu,con-casillas,con-radiogrupo,destructivo}`. Además de las props del issue, la story expone `modal` (`control: "boolean"`, `true` por defecto), que es la prop de Radix Root que decide si el resto de la página queda en `aria-hidden` mientras el menú está abierto.
- **L9** (axe modal, S12): con el menú modal abierto, Radix pone `aria-hidden="true"` en `#storybook-root` y deja el trigger y el botón siguiente enfocables; axe marca `aria-hidden-focus` porque el `role="menu"` no lleva `aria-modal` (a diferencia de un diálogo, donde axe sí considera el fondo no tabbable). El spec corre axe con el menú abierto y `modal:false`, donde el resto de la página sigue expuesto, y un test aparte comprueba que en el modo por defecto `#storybook-root` queda con `aria-hidden="true"`. `modal` sigue con el valor por defecto de Radix.
- **L10** (Playwright, S12–S13): `a11y` 5 passed, `keyboard` 1 passed y `visual` 4 passed en Docker con `.tmp-pw-overlay.config.ts`; axe con `violations: 0`; snapshot ARIA `tests/playwright/__snapshots__/aria/dropdown-menu.yml` y goldens `dropdown-menu-default-light.png`, `dropdown-menu-default-dark.png`, `dropdown-menu-submenu-light.png` y `dropdown-menu-destructive-light.png`. `git status` quedó sin `.tmp-pw-overlay.config.ts` ni `.tmp-pw-out`.
- **L11** (porción): dos commits de trabajo, 1.244 líneas autoradas contando lockfile excluido; el corte cae en `3e8151a` (componente, dependencia, unit tests y este documento en `c25a5e4`; stories, Playwright, goldens y fila de docs en `3e8151a`). Se entrega en una sola PR.
- **L12** (defecto S1 corregido): la verificación independiente encontró que los ítems deshabilitados no aplicaban `--muted-foreground` (solo `opacity-50`) aunque la story lo declaraba. `itemVariants` suma `data-[disabled]:text-muted-foreground`, el indicador del radiogrupo suma `data-slot="dropdown-menu-item-indicator"` como el de la casilla, el test unitario afirma `aria-disabled` y la clase, y el spec de accesibilidad compara el `color` computado contra `var(--muted-foreground)` resuelto. Los goldens `dropdown-menu-default-light.png` y `dropdown-menu-default-dark.png` se regeneraron en Docker (`11 passed`, `axe violations: 0`). El snapshot ARIA gana el newline final.
