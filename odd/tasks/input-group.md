# input-group

Issue #34 (gate-key M4-03, `epic:forms`), milestone v1.3 Formularios, depende de M1-01, M1-06, M1-13. Rama `issue/34-input-group`.
Rutas: `packages/ui/src/components/input-group.tsx`, `input-group.stories.tsx`, `input-group.test.tsx`, `tests/playwright/a11y/input-group.spec.ts`, `tests/playwright/keyboard/input-group.spec.ts`, `tests/playwright/visual/input-group.spec.ts`.

## Specs

- S1: `packages/ui/src/components/input-group.tsx` con `InputGroup`, `InputGroupAddon` (`align`: `inline-start` o `inline-end`), `InputGroupButton` (`size`: `xs`, `sm`, `icon-xs`, `icon-sm`, con las variantes de `Button`), `InputGroupInput`, `InputGroupTextarea` y `InputGroupText`. El envoltorio `InputGroup` es el dueño del borde: `--input` en los cuatro lados, `--ring` con offset de 2 px en `:focus-within`, `--destructive` cuando el control interno tiene `aria-invalid="true"` y `--muted` con `--muted-foreground` cuando está deshabilitado. Los controles internos no pintan borde ni anillo propios (`border-0`, `ring-0`, `focus-visible:ring-0`) para que el anillo no se duplique. El separador interno entre addon y control usa `--input`, nunca `--border`: `--border` agrupa contenido y no puede delimitar un campo. Altura mínima 44 px sin altura fija. `data-slot` en cada parte: `input-group`, `input-group-addon`, `input-group-button`, `input-group-input`, `input-group-textarea`, `input-group-text`. Exportado desde `packages/ui/src/index.ts`.
- S2: Exclusiones: no reimplementa `input` ni `textarea` de M2, los envuelve y les quita el borde propio; no agrega validación, máscaras ni formato de valor (el único campo enmascarado del catálogo es `input-otp`, M4-04); no usa `--border` como borde del campo; no agrega interacción propia más allá de `InputGroupButton`.
- S3: 1. `packages/ui/src/components/input-group.tsx` exporta las seis partes con su `data-slot` y todas se re-exportan desde `packages/ui/src/index.ts`.
- S4: 2. Con el foco en el input interno o en el botón del addon, el envoltorio es el único que pinta anillo: el test afirma que el wrapper tiene la clase de `:focus-within` con `--ring` y que el input interno tiene la clase que anula su anillo propio.
- S5: 3. `aria-invalid="true"` en `InputGroupInput` deja `data-invalid` en la raíz, cambia el borde del envoltorio a `--destructive` y no quita el anillo de foco.
- S6: 4. `InputGroupAddon` con `align="inline-end"` queda después del input en el orden del DOM, y con `align="inline-start"` antes.
- S7: 5. La altura renderizada de `[data-slot="input-group"]` en la story es `>= 44` px, medida en Playwright.
- S8: 6. El test unitario cierra con `expect(await axe(container)).toHaveNoViolations()`.
- S9: 7. El contrato de controles de `input-group.stories.tsx` cumple CSF3: cada prop pública listada tiene `argTypes` con `control`, `options` cuando corresponde y `description` en español, `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global, y `parameters.docs.description.component` en español; `argTypes` de `align` (`control: "select"`, `options: ["inline-start", "inline-end"]`) y `disabled` (`control: "boolean"`); stories `Default`, `ConAddonInicial`, `ConBotonAccion`, `Invalido`.
- S10: 8. `tests/playwright/a11y/input-group.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/input-group.yml` y los goldens `tests/playwright/__snapshots__/visual/input-group-default-light.png`, `input-group-default-dark.png`, `input-group-invalid-light.png` e `input-group-invalid-dark.png` con `maxDiffPixelRatio: 0`.
- S11: 9. `tests/playwright/keyboard/input-group.spec.ts` recorre con `Tab` del input al botón del addon, activa el botón con `Enter` y con `Space`, comprueba que `Escape` no cierra nada y que el `Tab` siguiente sale del grupo sin trampa de foco.
- S12: 10. `docs/components.md` tiene la fila de `input-group` con su primitivo (`ninguno, composición sobre HTML`), variantes de `align` y `size`, tokens y suite que lo cubre.
- S13: Validación: `pnpm vitest run packages/ui/src/components/input-group.test.tsx`, las tres corridas de Playwright, `pnpm tsc --noEmit`, `pnpm biome ci`, `pnpm storybook build` con el story id de `input-group` en `index.json`.

## Tasks

- T1 — Componente `InputGroup` con las seis partes, contexto de invalidez, variantes de addon y botón y export (S1–S3): inline, commit `feat(ui): add the InputGroup composition over the M2 fields`.
- T2 — Stories `Default`, `ConAddonInicial`, `ConBotonAccion`, `Invalido` con `argTypes` en español (S9): inline, mismo commit.
- T3 — Vitest con axe, anillo único, `data-invalid`, orden del DOM, teclado deshabilitado y botón (S3–S8): inline, mismo commit.
- T4 — Specs Playwright a11y, teclado y visual, ARIA, altura y goldens (S10, S11): inline, mismo commit.
- T5 — Fila en `docs/components.md` (S12): inline, mismo commit.
- T6 — Validación completa, commit, push y PR con `Closes #34` (S13): inline.

## Log

- L1 (humano): «continúa con #34».
- L2 (decisión): los goldens usan los nombres que pide la issue (`input-group-default-light.png`, `-dark`, `-invalid-light`, `-invalid-dark`) aunque el resto del catálogo nombre los temas `claro`/`oscuro`; el `globals=theme:` de Storybook sigue usando `claro`/`oscuro`, que es el id del toolbar global.
- L3 (desviación): la validación de la issue escribe `--project=visual tests/playwright/a11y/input-group.spec.ts`; el spec visual vive en `tests/playwright/visual/input-group.spec.ts` como el resto del catálogo, y la corrida visual se hace con `pnpm playwright:visual:docker` sobre ese path.
- L4 (decisión): `InputGroupButton` usa `Button` con `size` por defecto y sobreescribe altura, padding y texto con el modificador `!` porque el paquete no depende de `tailwind-merge`; los controles internos anulan borde, anillo y relleno deshabilitado con el mismo mecanismo. Sin `!`, el orden de las utilidades generadas decide y el borde de M2 puede ganar.
- L5 (decisión): `InputGroup` registra el `aria-invalid` del control interno con `useEffect` en un contexto de React, así la raíz gana `data-invalid="true"` y el atributo sobrevive a cualquier composición; `useInputGroupInvalid` limpia el registro al desmontar.
- L6 (decisión): `InputGroupAddon` lleva `data-align` y `order-first`/`order-last`, de modo que el addon queda en su lado aunque el consumidor lo declare en otra posición; el orden del DOM se cumple declarando `inline-start` antes del control e `inline-end` después, que es lo que afirman el test unitario y las stories.
- L7 (decisión): el story id que genera Storybook para `Forms/InputGroup` es `forms-inputgroup--*`, sin partir el camelCase; los tres specs usan ese prefijo.
- L8 (evidencia): `vitest` 10/10 (`Type Errors no errors`), Playwright a11y+keyboard 8/8 (`axe violations: 0`), visual Docker 4/4 (goldens 320×46, altura 46 px), `tsc --noEmit` OK, `biome ci --diagnostic-level=error` 221 archivos sin fixes, `storybook build` con `forms-inputgroup--default|con-addon-inicial|con-boton-accion|invalido`.
- L9 (Scope limit): el diff suma 947 líneas en 14 archivos; componente, stories, vitest, tres specs, ARIA, cuatro goldens, fila de documentación y bitácora entran en un solo commit porque son una unidad de comportamiento (el contrato de InputGroup).
- L10 (cierre): T1–T5 en el commit `0f8b945` (971 líneas autoradas, 14 archivos), rama `issue/34-input-group` pusheada y PR #149 abierto con `Closes #34`; comentario de evidencia en la issue #34; memoria Engram 634.
