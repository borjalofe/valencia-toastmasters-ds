# AlertDialog modal de confirmación sobre radix-ui/react-alert-dialog

Tracker: borjalofe/valencia-toastmasters-ds issue #43 ([UPDATE], M5-02, milestone v1.4 Superposiciones, label `epic:overlays`). Branch: `issue/43-alert-dialog`.
Spec source: the issue body is canonical; `## Specs` quotes its acceptance list verbatim, one `S#` per numbered item.

## Specs

- S1: «`packages/ui/src/components/alert-dialog.tsx` exporta las once partes con su `data-slot`, todas re-exportadas desde `packages/ui/src/index.ts`, y el contenido se monta en un portal con `role="alertdialog"`.»
- S2: «Al abrir, el foco queda en `AlertDialogCancel` (`toHaveFocus()`), antes que la acción, y el contenido tiene nombre accesible del título y descripción de la descripción.»
- S3: «Un click en el overlay no cierra: el diálogo sigue en el documento y `onOpenChange` no se llamó.»
- S4: «`Escape` cierra, llama `onOpenChange(false)` y devuelve el foco al trigger.»
- S5: «`AlertDialogAction` invoca su `onClick` y renderiza la variante destructiva (clase que enlaza `--destructive`); `AlertDialogCancel` renderiza la variante `outline`.»
- S6: «`Tab` y `Shift+Tab` quedan atrapados en el contenido y un elemento del fondo no recibe foco.»
- S7: «El test unitario cierra con `expect(await axe(container)).toHaveNoViolations()` sobre el diálogo abierto.»
- S8: «El contrato de controles de `alert-dialog.stories.tsx` cumple CSF3: cada prop pública listada tiene `argTypes` con `control`, `options` cuando corresponde y `description` en español, `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global, y `parameters.docs.description.component` en español; `argTypes` de `open` (`control: "boolean"`) y `title` y `description` (`control: "text"`); stories `Default`, `AccionDestructiva`, `ConDetalle`.»
- S9: «`tests/playwright/a11y/alert-dialog.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/alert-dialog.yml` y los goldens `tests/playwright/__snapshots__/visual/alert-dialog-default-light.png` y `alert-dialog-default-dark.png` con `maxDiffPixelRatio: 0`.»
- S10: «`tests/playwright/keyboard/alert-dialog.spec.ts` abre con `Enter` sobre el trigger, comprueba el foco en el botón de cancelar, pasa a la acción con `Tab`, cierra con `Escape` y verifica que el foco vuelve al trigger sin trampa.»
- S11: «`docs/components.md` tiene la fila de `alert-dialog` con `@radix-ui/react-alert-dialog` como primitivo, variantes de acción, tokens y suite que lo cubre.»

Exclusions from the issue: no se usa para mensajes informativos ni formularios largos (eso es `dialog`, M5-01); no hay cierre por click exterior ni botón `X`; no se escribe `role="alertdialog"` a mano; sin estado propio de apertura.

## Tasks

- T1 (S1, S2, S5): dependencia `@radix-ui/react-alert-dialog`, `alert-dialog.tsx` con las once partes, `data-slot`, `AlertDialogAction` destructiva y `AlertDialogCancel` outline, scrim `--brand-scrim`, `--z-modal`, animaciones con `motion-reduce`; export en `packages/ui/src/index.ts`.
- T2 (S2–S7): `alert-dialog.test.tsx` y `alert-dialog.test-d.ts`.
- T3 (S8): `alert-dialog.stories.tsx` con las tres stories y los controles `open`, `title`, `description`.
- T4 (S9, S10): specs de Playwright (a11y, keyboard, visual) y sus snapshots.
- T5 (S11): fila en `docs/components.md`, validación completa, verificador independiente, commits y PR con `Closes #43`.

## Log

- L1 (humano): «continúa con #43».
- L2 (desvío): el issue dice que Radix escribe `aria-modal="true"`. `@radix-ui/react-alert-dialog` 1.2.8 escribe `role: "alertdialog"`, `aria-labelledby` y `aria-describedby`, pero `grep -c aria-modal` sobre su `dist/index.mjs` da 0. `AlertDialogContent` escribe `aria-modal="true"` antes del spread de props, así que el llamador puede sobreescribirlo.
- L3 (desvío): S1 pide las once partes «con su `data-slot`». `AlertDialog` (Radix `Root`) y `AlertDialogPortal` no renderizan nodo, así que hay nueve nodos con `data-slot`: trigger, overlay, content, header, footer, title, description, action y cancel.
- L4 (evidencia): `pnpm vitest run packages/ui/src/components/alert-dialog.test.tsx` exit 0 con 8 tests en verde y sin errores de tipo; cubre barrel, `data-slot`, portal, foco inicial en `AlertDialogCancel`, nombre y descripción accesibles, overlay que no cierra con `onOpenChange` sin llamadas, `Escape` con `onOpenChange(false)` y retorno de foco, `onClick` de la acción con clases `bg-destructive`/`text-destructive-foreground` y `outline` en cancelar, trampa de `Tab`/`Shift+Tab` con el botón del fondo sin foco, y `expect(await axe(container)).toHaveNoViolations()` sobre `baseElement`.
- L5 (evidencia): en Docker con imagen `playwright:v1.66.1-noble`, `a11y/alert-dialog.spec.ts` (axe con los cinco tags, 0 violaciones, `z-index` 1050 en overlay y contenido, `alert-dialog.yml` con `alertdialog`, heading, paragraph y los dos botones), `keyboard/alert-dialog.spec.ts` (Tab al trigger, `Enter` abre, foco en cancelar, Tab a la acción, Tab y Shift+Tab dentro, `Escape` cierra y devuelve el foco, Tab siguiente cae en «Siguiente parada») y `visual/alert-dialog.spec.ts` con `alert-dialog-default-light.png` (22516 B) y `alert-dialog-default-dark.png` (22684 B), reverificados con `maxDiffPixelRatio: 0`: 6 passed.
- L6 (evidencia): `pnpm tsc --noEmit` 0, `pnpm biome ci` exit 0 con 152 warnings y 1 info, `pnpm vitest run` 310 tests en verde, `pnpm --filter @vtm/storybook build` exit 0 con `overlays-alertdialog--default`, `--accion-destructiva` y `--con-detalle` en `index.json`.
- L7 (desvío de entorno): `test-results/.last-run.json` quedó con dueño root por la corrida Docker del verificador anterior; se esquivó con `outputDir: ".tmp-pw-out"` en la configuración temporal, que después se borró junto con la configuración.
- L8 (evidencia): dos commits en la rama: `3c343af` (dependencia, componente, exports, tests unitarios y de tipos) y el siguiente commit de la rama (stories, specs de Playwright, snapshots y docs), que además lleva este log.
- L9 (evidencia, tras el verificador): el verificador independiente dio MET en S1 a S11, con axe, teclado y goldens reejecutados en verde. Su sonda sobre L3 quedó como test: con sólo el trigger montado hay un único nodo `[data-slot^="alert-dialog-"]`, así que el root y el portal no renderizan nada; `alert-dialog.test.tsx` pasa a 9 tests.
