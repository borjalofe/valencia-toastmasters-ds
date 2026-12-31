# Dialog modal over radix-ui/react-dialog

Tracker: borjalofe/valencia-toastmasters-ds issue #42 ([UPDATE], M5-01, milestone v1.4 Superposiciones, label `epic:overlays`). Branch: `issue/42-dialog-modal`.
Spec source: the issue body is canonical; `## Specs` quotes its acceptance list verbatim, one `S#` per numbered item.

## Specs

- S1: «`packages/ui/src/components/dialog.tsx` exporta las diez partes con su `data-slot`, todas re-exportadas desde `packages/ui/src/index.ts`.»
- S2: «Abrir con click, y también con `Enter` y con `Space` sobre el trigger, monta el contenido en un portal fuera del subárbol del trigger y deja el foco en el primer elemento enfocable: el test lo afirma con `toHaveFocus()`.»
- S3: «`Escape` cierra (`onOpenChange(false)`) y devuelve el foco al trigger.»
- S4: «Un click en el overlay cierra; un click dentro del contenido no cierra.»
- S5: «`Tab` y `Shift+Tab` no salen del contenido: tras recorrer el botón de cierre, un `Button` y un enlace de ejemplo, el foco vuelve al primer enfocable.»
- S6: «El contenido tiene nombre accesible igual al texto de `DialogTitle` y descripción igual al texto de `DialogDescription` (`toHaveAccessibleName` y `toHaveAccessibleDescription`), y el overlay y el contenido tienen `z-index` computado `1050`.»
- S7: «El test unitario cierra con `expect(await axe(container)).toHaveNoViolations()` sobre el diálogo abierto.»
- S8: «El contrato de controles de `dialog.stories.tsx` cumple CSF3: cada prop pública listada tiene `argTypes` con `control`, `options` cuando corresponde y `description` en español, `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global, y `parameters.docs.description.component` en español; `argTypes` de `showCloseButton` y `open` (`control: "boolean"`) y `size` (`control: "select"`, `options: ["sm", "default", "lg", "full"]`); stories `Default`, `Confirmacion`, `Largo`, `ConFormulario`.»
- S9: «`tests/playwright/a11y/dialog.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/dialog.yml` y los goldens `tests/playwright/__snapshots__/visual/dialog-default-light.png` y `dialog-default-dark.png` con `maxDiffPixelRatio: 0`.»
- S10: «`tests/playwright/keyboard/dialog.spec.ts` enfoca el trigger con `Tab`, abre con `Enter`, recorre los elementos enfocables con `Tab` sin salir del diálogo, cierra con `Escape` y comprueba que el foco vuelve al trigger y que el `Tab` siguiente sigue la página sin trampa.»
- S11: «`docs/components.md` tiene la fila de `dialog` con `@radix-ui/react-dialog` como primitivo, variantes de `size`, tokens y suite que lo cubre.»

Exclusions from the issue: no sustituye a `alert-dialog` (M5-02); no implementa `sheet` (M5-03) ni `drawer` (M5-04); sin estado propio (`open`/`onOpenChange` los pasa quien lo usa); sin foco inicial elegido a mano (Radix enfoca el primer enfocable).

## Tasks

- T1 (S1, S6): dependencia `@radix-ui/react-dialog`, `dialog.tsx` con las diez partes, `data-slot`, `size` por CVA, scrim `--brand-scrim` y `--z-modal`, `DialogTitle` obligatorio en el tipo, animaciones con `prefers-reduced-motion`; export en `packages/ui/src/index.ts`.
- T2 (S2–S7): `dialog.test.tsx` y `dialog.test-d.ts`.
- T3 (S8): `dialog.stories.tsx` con las cuatro stories y los controles.
- T4 (S9, S10): specs de Playwright (a11y, keyboard, visual) y sus snapshots.
- T5 (S11): fila en `docs/components.md`, validación completa, verificador independiente, commit y PR con `Closes #42`.

## Log

- L1 (humano): «continúa con #42».
- L2 (desvío): `@radix-ui/react-dialog` 1.3.8 no emite `aria-modal` (grep sobre `dist/index.mjs`: 0 coincidencias). `DialogContent` lo fija en `true` antes del spread de props, así que quien lo usa puede sobreescribirlo. `role="dialog"`, `aria-labelledby` y `aria-describedby` sí los escribe Radix.
- L3 (desvío): `Dialog` (Radix `Root`) y `DialogPortal` no renderizan ningún nodo, así que no hay dónde poner `data-slot="dialog"`; los ocho nodos con `data-slot` son `dialog-trigger`, `dialog-overlay`, `dialog-content`, `dialog-header`, `dialog-footer`, `dialog-title`, `dialog-description` y `dialog-close`.
- L4 (desvío): S7 pide `expect(await axe(container)).toHaveNoViolations()` sobre el diálogo abierto. Como el diálogo abierto vive en el portal de Radix (`document.body`), fuera del contenedor de render, el test audita `baseElement` con la variable llamada `container`: la llamada es literal y el subárbol auditado incluye el contenido.
- L5 (evidencia): commits `2e9eb82` (componente, tokens, export y tests unitarios) y `f51ac16` (stories, specs de Playwright, snapshots y docs). `pnpm tsc --noEmit` 0; `pnpm biome ci` exit 0 con 143 warnings (11 nuevos, el patrón de parámetro por defecto de los `render` de story) y 1 info; `pnpm vitest run` 297 tests en verde; `pnpm --filter @vtm/storybook build` exit 0; en Docker, `a11y/dialog.spec.ts` (axe 0 violaciones, `z-index` 1050 en overlay y contenido, ARIA `dialog.yml`) y `keyboard/dialog.spec.ts` en verde, y los goldens `dialog-default-light.png` / `dialog-default-dark.png` escritos con `-u` y reverificados con `maxDiffPixelRatio: 0`.
- L6 (evidencia, tras el verificador): el verificador independiente dio MET en S1, S2, S3, S4, S5, S7, S8 y S11, y MET con nota en S6, S9 y S10 (la ejecución de axe y del teclado quedó en la evidencia de L5; los goldens visuales se reejecutaron en verde). Dos sondas suyas se agregaron como tests: el barrel re-exporta las diez partes y `aria-modal={false}` del llamador gana sobre el valor por defecto.
