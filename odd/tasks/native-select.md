# native-select

Issue #36 (gate-key M4-05, `epic:forms`), milestone v1.3 Formularios, depende de M1-01, M1-06, M1-13. Rama `issue/36-native-select`.
Rutas: `packages/ui/src/components/native-select.tsx`, `native-select.stories.tsx`, `native-select.test.tsx`, `tests/playwright/a11y/native-select.spec.ts`, `tests/playwright/keyboard/native-select.spec.ts`, `tests/playwright/visual/native-select.spec.ts`, `tests/playwright/__snapshots__/aria/native-select.yml`, `tests/playwright/__snapshots__/visual/native-select-*.png`.

## Specs

- S1: `packages/ui/src/components/native-select.tsx` con `NativeSelect` (envuelve un `<select>` real con `appearance-none`), `NativeSelectOption` y `NativeSelectOptGroup`. El envoltorio es el dueño del borde `--input`, el fondo `--background` y el anillo `--ring` con offset de 2 px en `:focus-within`; `aria-invalid="true"` deja `data-invalid` en la raíz y pinta el borde con `--destructive`; `disabled` deja `data-disabled` con `--muted` y `--muted-foreground`. Altura mínima 44 px sin altura fija, `padding-inline` hasta el chevron y el chevron de `lucide-react` con `aria-hidden="true"` y `pointer-events-none`. La lista la dibuja el sistema operativo, así que el popup no consume `--popover` ni `--accent`. `data-slot` en `native-select`, `native-select-option` y `native-select-optgroup`. Exportado desde `packages/ui/src/index.ts`.
- S2: Exclusiones: no sustituye a `select` de M2 (Radix, listbox dentro de la página); no agrega `onKeyDown` propio, typeahead, búsqueda ni estilizado del popup; no agrega `size` ni `multiple` estilizados.
- S3: 1. `native-select.tsx` exporta `NativeSelect`, `NativeSelectOption` y `NativeSelectOptGroup`, se re-exportan desde `packages/ui/src/index.ts` y el render incluye un `<select>` nativo con `data-slot="native-select"` y un chevron con `aria-hidden="true"`.
- S4: 2. `selectOptions` de `user-event` elige una opción y llama `onChange` con el valor; el valor por defecto se refleja en el `<select>`.
- S5: 3. `aria-invalid="true"` deja `data-invalid` en la raíz y aplica la clase que enlaza `--destructive`; `disabled` aplica el par `--muted` y `--muted-foreground` y el control no acepta cambio de opción.
- S6: 4. La altura renderizada del `<select>` en la story es `>= 44` px, medida en Playwright.
- S7: 5. El control se consulta con `getByRole("combobox")` y su nombre accesible es el del `label` asociado; todas las `NativeSelectOption` de la story son `<option>` reales con `value` y texto.
- S8: 6. El test unitario cierra con `expect(await axe(container)).toHaveNoViolations()`.
- S9: 7. El contrato de controles de `native-select.stories.tsx` cumple CSF3: cada prop pública listada tiene `argTypes` con `control`, `options` cuando corresponde y `description` en español, `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global, y `parameters.docs.description.component` en español que explica cuándo usar `native-select` y cuándo `select` de M2; `argTypes` de `disabled` e `invalid` (`control: "boolean"`) y `name` (`control: "text"`); stories `Default`, `Deshabilitado`, `Invalido`, `ConGrupo`.
- S10: 8. `tests/playwright/a11y/native-select.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/native-select.yml` y los goldens `native-select-default-light.png`, `native-select-default-dark.png`, `native-select-disabled-light.png` y `native-select-invalid-light.png` con `maxDiffPixelRatio: 0`.
- S11: 9. `tests/playwright/keyboard/native-select.spec.ts` declara en su encabezado que la lista la dibuja el sistema operativo y por eso no simula el popup: afirma que un `Tab` enfoca el `<select>`, que `ArrowDown` cambia el valor con el control cerrado y que el `Tab` siguiente sale al control siguiente sin trampa de foco.
- S12: 10. `docs/components.md` tiene la fila de `native-select` con su primitivo (`select` nativo), variantes, tokens, la razón por la que su popup no usa `--popover` y la suite que lo cubre.
- S13: Validación: `pnpm vitest run packages/ui/src/components/native-select.test.tsx`, las tres corridas de Playwright, `pnpm tsc --noEmit`, `pnpm biome ci`, `pnpm storybook build` con el story id de `native-select` en `index.json`.

## Tasks

- T1 — Componente `NativeSelect`, `NativeSelectOption` y `NativeSelectOptGroup` con `lucide-react` en `packages/ui/package.json` y los re-exports (S1–S3): inline, commit `feat(ui): add the NativeSelect wrapper over the real select`.
- T2 — Stories `Default`, `Deshabilitado`, `Invalido`, `ConGrupo` con `argTypes` en español (S9): inline, mismo commit.
- T3 — Vitest con `user-event`, valor por defecto, inválido, deshabilitado, `optgroup` y `axe` (S3–S8): inline, mismo commit.
- T4 — Specs Playwright a11y, teclado y visual, ARIA y goldens (S10, S11): inline, mismo commit.
- T5 — Fila en `docs/components.md` (S12): inline, mismo commit.
- T6 — Validación completa, commit, push y PR con `Closes #36` (S13): inline.

## Log

- L1 (humano): «continúa con #36».
- L2 (decisión): los goldens usan los nombres que pide la issue (`native-select-default-light.png`, `-default-dark.png`, `-disabled-light.png`, `-invalid-light.png`); el `globals=theme:` de Storybook sigue usando `claro`/`oscuro`, que es el id del toolbar global.
- L3 (desviación): la validación de la issue escribe `--project=visual tests/playwright/a11y/native-select.spec.ts`; el spec visual vive en `tests/playwright/visual/native-select.spec.ts` como el resto del catálogo, y la corrida visual se hace con `pnpm playwright:visual:docker` sobre ese path.
- L4 (decisión): `lucide-react ^1.96.0` entra como dependencia de `packages/ui` porque la issue pide el chevron de ese paquete; hasta ahora el repo dibujaba sus íconos a mano. Lo usan `NativeSelect` y ninguna otra parte del catálogo.
- L5 (decisión): el envoltorio dibuja el borde, el fondo, el anillo y los estados inválido y deshabilitado, y el `<select>` queda transparente con `appearance-none`, `pr-9` y `border-0`: así el anillo no se pinta dos veces, el chevron se posiciona sobre la caja del envoltorio y el `data-slot="native-select"` queda en el control real como pide la aceptación.
- L6 (decisión): `data-invalid` y `data-disabled` se derivan de `aria-invalid` y `disabled` en el mismo componente, sin contexto ni `useEffect`, porque `NativeSelect` rinde el envoltorio y el control en la misma función; el `aria-invalid` sigue viajando al `<select>` para que el lector lo anuncie.
- L7 (decisión): el story id que genera Storybook para `Forms/NativeSelect` es `forms-nativeselect--*`, sin partir el camelCase; los tres specs usan ese prefijo.
- L8 (decisión): la story añade un botón `Confirmar` después del campo para que el spec de teclado pueda afirmar que el `Tab` siguiente sale del `<select>` sin trampa de foco.
- L9 (evidencia): `vitest` 6/6 (`Type Errors no errors`), Playwright a11y+keyboard 7/7 (`axe violations: 0`), visual Docker 4/4 (goldens 1248×132), `tsc --noEmit` OK, `biome ci --diagnostic-level=error` 234 archivos sin fixes, `storybook build` con `forms-nativeselect--default|deshabilitado|invalido|con-grupo`.
- L10 (decisión): `Scope limit`: el componente, las stories, el test unitario, los tres specs de Playwright, los snapshots y la fila de `docs/components.md` suman 537 líneas en 15 archivos, por encima de las ~400 de una unidad revisable; se registra como una sola unidad de comportamiento, como en `input-group` e `input-otp`, porque el componente no existe sin sus pruebas y su documentación.
- L11 (evidencia): commit `452f90e` («feat(ui): add the NativeSelect wrapper over the real select») en `issue/36-native-select` y PR #151 con `Closes #36`.
