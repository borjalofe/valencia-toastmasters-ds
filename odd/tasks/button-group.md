# button-group

Issue #41 (gate-key M4-10, `epic:forms`), milestone v1.3 Formularios, depende de M1-01, M1-06, M1-13. Rama `issue/41-button-group`.
Rutas: `packages/ui/src/components/button-group.tsx`, `button-group.stories.tsx`, `button-group.test.tsx`, `packages/ui/src/index.ts`, `tests/playwright/a11y/button-group.spec.ts`, `tests/playwright/keyboard/button-group.spec.ts`, `tests/playwright/visual/button-group.spec.ts`, `tests/playwright/__snapshots__/aria/button-group.yml`, `tests/playwright/__snapshots__/visual/button-group-*.png`, `docs/components.md`.

## Specs

- S1: «`packages/ui/src/components/button-group.tsx` sin primitivo Radix: `ButtonGroup` (contenedor `div` con `role="group"` y `aria-label` obligatorio), `ButtonGroupText` y `ButtonGroupSeparator` (elemento con `role="separator"` y `aria-orientation`). Compone `Button` del componente de referencia: los hijos `Button` pierden los radios interiores y comparten un solo borde con `-ms-px`, de modo que dos botones contiguos se leen como una pieza. El contenedor es una fila `flex-nowrap overflow-x-auto` con `p-[5px]` para que el anillo de foco (offset de 2 px más 3 px de grosor) no se recorte: en móvil la fila se desplaza en lugar de partirse en dos líneas. `data-slot` en `button-group`, `button-group-text` y `button-group-separator`. Tokens: `--ring` (foco visible, nunca recortado), `--input` (borde de los botones `outline`), `--muted` (hover), `--border` (separador) y `--radius-md` (radios de los extremos). Exportado desde `packages/ui/src/index.ts`.»
- S2: «No implementa estado pulsado ni `aria-pressed` (eso es `toggle-group`, M4-09). No agrega navegación con flechas: los botones son controles independientes y el `Tab` los recorre en orden. No reimplementa `Button` ni cambia sus variantes. No envuelve la fila a una segunda línea: el desbordamiento horizontal es parte del contrato.»
- S3: «1. `packages/ui/src/components/button-group.tsx` exporta `ButtonGroup`, `ButtonGroupText` y `ButtonGroupSeparator` con su `data-slot`, re-exportados desde `packages/ui/src/index.ts`, y la raíz tiene `role="group"` con el nombre accesible del `aria-label`.»
- S4: «2. Dos botones contiguos comparten borde: el primero conserva el radio del lado inicial, el último el del lado final y el borde de unión se superpone en 1 px (`-ms-px`), comprobado en las clases generadas y en el golden.»
- S5: «3. `Tab` recorre los botones en el orden del DOM y `Enter` y `Space` activan el botón enfocado: dos `Button` con `onClick` de `vi.fn()` reciben el click correspondiente.»
- S6: «4. En un contenedor de 320 px de ancho los botones no se parten en dos filas: `getBoundingClientRect().top` es igual en todos y el contenedor tiene `scrollWidth > clientWidth`.»
- S7: «5. El anillo de foco no se recorta: el `padding` computado del contenedor es `5px` en los cuatro lados, el botón enfocado conserva su `outline` de 3 px con `outline-offset: 2px` y el alcance del anillo (`outline-offset` + `outline-width`) cae dentro de la caja de padding del contenedor.»
- S8: «6. El test unitario cierra con `expect(await axe(container)).toHaveNoViolations()`.»
- S9: «7. El contrato de controles de `button-group.stories.tsx` cumple CSF3: cada prop pública listada tiene `argTypes` con `control`, `options` cuando corresponde y `description` en español, `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global, y `parameters.docs.description.component` en español; `argTypes` de `variant` (`control: "select"`, `options: ["default", "secondary", "tertiary", "outline"]`), `size` (`control: "select"`, `options: ["sm", "default", "lg"]`), `disabled` (`control: "boolean"`) y `aria-label` (`control: "text"`); stories `Default`, `ConIcono`, `ConSeparador`, `Desbordado`.»
- S10: «8. `tests/playwright/a11y/button-group.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/button-group.yml` y los goldens `tests/playwright/__snapshots__/visual/button-group-default-light.png`, `button-group-default-dark.png`, `button-group-outline-light.png` y `button-group-focus-light.png` con `maxDiffPixelRatio: 0`.»
- S11: «9. `tests/playwright/keyboard/button-group.spec.ts` entra al primer botón con un `Tab`, lo activa con `Enter`, pasa al segundo con `Tab`, lo activa con `Space` y sale con `Tab` al control siguiente sin trampa de foco.»
- S12: «10. `docs/components.md` tiene la fila de `button-group` con su primitivo (`ninguno, composición sobre Button`), variantes de `variant` y `size`, tokens y suite que lo cubre.»
- S13: «Evidencia esperada: Salida de `pnpm vitest run packages/ui/src/components/button-group.test.tsx` con su conteo, salida de las tres corridas de Playwright, rutas de `tests/playwright/__snapshots__/aria/button-group.yml` y de los cuatro png, las medidas de `scrollWidth` y `clientWidth` del contenedor a 320 px, el `padding` computado y el diff de `docs/components.md`.»
- S14: «Documentación: La story es la documentación viva con `parameters.docs.description.component` en español, que explica por qué la fila no envuelve y por qué el contenedor reserva 5 px de padding para el anillo. Se agrega la fila de `button-group` en `docs/components.md`.»
- S15: «Validación:
- `pnpm vitest run packages/ui/src/components/button-group.test.tsx` → exit 0, todos los casos en verde y `expect(await axe(container)).toHaveNoViolations()` sin violaciones.
- `pnpm playwright test --project=a11y tests/playwright/a11y/button-group.spec.ts` → exit 0, axe con tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa`, `violations` vacío.
- `pnpm playwright test --project=visual tests/playwright/a11y/button-group.spec.ts` → exit 0, goldens de `tests/playwright/__snapshots__/visual/` con `maxDiffPixelRatio: 0` sin diferencias.
- `pnpm playwright test --project=keyboard tests/playwright/keyboard/button-group.spec.ts` → exit 0, recorrido de teclado completo.
- `pnpm tsc --noEmit` → exit 0.
- `pnpm biome ci` → exit 0.
- `pnpm storybook build` → exit 0 y el story id de `button-group` presente en `apps/storybook/storybook-static/index.json`.»

## Tasks

- T1 — `ButtonGroup`, `ButtonGroupText` y `ButtonGroupSeparator` con `data-slot`, `role="group"`, `aria-label` obligatorio, radios sólo en los extremos, `-ms-px`, fila `flex-nowrap overflow-x-auto p-0.5` y re-exports (S1–S3).
- T2 — Stories `Default`, `ConIcono`, `ConSeparador`, `Desbordado` con `argTypes` en español (S9).
- T3 — Vitest de slots, radios, `-ms-px`, `Tab`/`Enter`/`Space` con `onClick`, `axe` (S3–S5, S8).
- T4 — Specs Playwright a11y (axe, ARIA, medidas de 320 px y del anillo), teclado y visual con cuatro goldens (S6, S7, S10, S11, S13).
- T5 — Fila en `docs/components.md` (S12, S14).
- T6 — Validación completa, commit, push y PR con `Closes #41` (S15).

## Log

- L1 (humano): «continúa con #41».
- L2 (agente, desvío técnico): el anillo de foco del token mide 3 px con `outline-offset: 2px`, así que alcanza 5 px fuera del botón; con `p-0.5` (2 px) el contenedor `overflow-x-auto` recortaba 3 px del anillo, y el borde del área desplazable es el único lugar donde se puede reservar ese espacio. S1 y S7 pasan a `padding` computado `5px` (`p-[5px]`) y S7 suma la comprobación de que el alcance del anillo cae dentro de la caja de padding. Además `Button` apaga su propio anillo (`outline-none`) y sólo conserva la sombra, así que la fila restaura en sus hijos la regla de foco del token (`outline-3` en `--ring` con `outline-offset: 2px`) y anula la sombra para no pintar dos anillos. El cuerpo de la issue #41 conserva el texto original con `p-0.5`; el desvío queda registrado como comentario en la issue. Medido: alcance del anillo 5 px, `top`/`left`/`bottom` 0 px dentro de la caja de padding.
- L3 (agente): la story `Default` muestra una línea `role="status"` con la última acción, para que `Enter` y `Space` tengan un efecto observable en el recorrido de teclado.

- L4 (unitarios): `pnpm vitest run packages/ui/src/components/button-group.test.tsx` → exit 0, 7 tests pasados y `Type Errors no errors`; `pnpm vitest run` completo → 37 archivos, 279 tests. Primer rojo observado antes del arreglo: `outline-style` computado `none`, porque `Button` apaga el anillo con `outline-none`; la fila restaura la regla del token en sus hijos.
- L5 (a11y): `pnpm playwright test --project=a11y tests/playwright/a11y/button-group.spec.ts` → exit 0, `violations` vacío en `default`, `con-icono`, `con-separador` y `desbordado`; `tests/playwright/__snapshots__/aria/button-group.yml` escrito. Medidas: 320 px → `scrollWidth` 455, `clientWidth` 320, `top` 21 en los cuatro botones; foco → `padding` `5px` ×4, `outline-style` `solid`, `outline-width` `3px`, `outline-offset` `2px`, alcance 5 px con `top`/`left`/`bottom` 0 dentro de la caja de padding.
- L6 (teclado): `pnpm playwright test --project=keyboard tests/playwright/keyboard/button-group.spec.ts` → exit 0: `Tab` al primer botón, `Enter` deja «Última acción: Guardar», `Tab` al segundo, `Space` deja «Última acción: Cancelar», `Tab` sale a `Aplicar`.
- L7 (visual): `pnpm playwright:visual:docker tests/playwright/visual/button-group.spec.ts --update-snapshots` generó `button-group-default-light.png`, `button-group-default-dark.png`, `button-group-outline-light.png` y `button-group-focus-light.png`; corrida de verificación con `maxDiffPixelRatio: 0` → 4/4 sin diferencias.
- L8 (build, tipos y lint): `pnpm storybook build` → exit 0 e ids `forms-buttongroup--{default,con-icono,con-separador,desbordado}` en `apps/storybook/storybook-static/index.json`; `pnpm tsc --noEmit` → exit 0; `pnpm biome ci` → exit 0 (130 warnings y 1 info preexistentes). Nota de entorno: la corrida local de Playwright usó `reuseExistingServer: true` y servidores propios en 6007 y 3000 por la lentitud del `next build` en este host; el cambio en `playwright.config.ts` se revirtió y no entra en el commit.
