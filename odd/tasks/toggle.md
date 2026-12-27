# toggle

Issue #39 (gate-key M4-08, `epic:forms`), milestone v1.3 Formularios, depende de M1-01, M1-06, M1-13. Rama `issue/39-toggle`.
Rutas: `packages/ui/src/components/toggle.tsx`, `toggle.stories.tsx`, `toggle.test.tsx`, `packages/ui/src/index.ts`, `packages/ui/package.json`, `tests/playwright/a11y/toggle.spec.ts`, `tests/playwright/keyboard/toggle.spec.ts`, `tests/playwright/visual/toggle.spec.ts`, `tests/playwright/__snapshots__/aria/toggle.yml`, `tests/playwright/__snapshots__/visual/toggle-*.png`, `docs/components.md`.

## Specs

- S1: «`packages/ui/src/components/toggle.tsx` sobre `@radix-ui/react-toggle`: `Toggle` y `toggleVariants` con CVA. Variantes `variant` (`default`, `outline`) y `size` (`sm`, `default`, `lg`); props `pressed`, `defaultPressed`, `onPressedChange` y `disabled`. `data-slot="toggle"`, `data-state` (`on` u `off`) y `aria-pressed` los escribe Radix: el componente no declara `aria-pressed` por su cuenta. Tokens: `default` con texto `--foreground` y hover `--muted`, `outline` con borde `--input` sobre `--background`, estado pulsado con `--accent` y `--accent-foreground`, foco con `--ring` de 3 px y offset de 2 px, deshabilitado con `--muted` y `--muted-foreground`, radios `--radius-md`, altura mínima 44 px en los tres tamaños. Los iconos de `lucide-react` van con `aria-hidden="true"` cuando hay texto visible; un toggle sólo con icono exige `aria-label` en el tipo. Exportado desde `packages/ui/src/index.ts`.»
- S2: «No reemplaza a `switch` de M2: un toggle es un botón con estado pulsado y no un control de formulario con etiqueta al lado. No agrupa opciones (`toggle-group`, M4-09). No agrega animación de estado. No implementa estado incontrolado propio: el estado lo lleva Radix.»
- S3: «1. `packages/ui/src/components/toggle.tsx` exporta `Toggle` y `toggleVariants`, re-exportados desde `packages/ui/src/index.ts`, con `data-slot="toggle"` y `data-state`.»
- S4: «2. Click con `user-event` sobre un toggle no pulsado cambia `aria-pressed` de `false` a `true`, deja `data-state="on"` y llama `onPressedChange(true)`; un segundo click lo devuelve a `false` con `onPressedChange(false)`.»
- S5: «3. Con `defaultPressed`, el primer render tiene `aria-pressed="true"` y `data-state="on"`.»
- S6: «4. Con `disabled`, ni el click, ni `Enter`, ni `Space` cambian el estado ni llaman `onPressedChange`.»
- S7: «5. Las dos variantes y los tres tamaños se renderizan; la altura renderizada de `sm` y la de `lg` son `>= 44` px, medidas en Playwright.»
- S8: «6. El toggle sólo con icono recibe su nombre accesible de `aria-label`: el test lo consulta con `getByRole("button", { name: "Negrita" })` y el icono no aporta texto accesible.»
- S9: «7. El test unitario cierra con `expect(await axe(container)).toHaveNoViolations()`.»
- S10: «8. El contrato de controles de `toggle.stories.tsx` cumple CSF3: cada prop pública listada tiene `argTypes` con `control`, `options` cuando corresponde y `description` en español, `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global, y `parameters.docs.description.component` en español; `argTypes` de `variant` (`control: "select"`, `options: ["default", "outline"]`), `size` (`control: "select"`, `options: ["sm", "default", "lg"]`), `pressed` y `disabled` (`control: "boolean"`) y `aria-label` (`control: "text"`); stories `Default`, `Outline`, `ConIcono`, `Pulsado`, `Deshabilitado`.»
- S11: «9. `tests/playwright/a11y/toggle.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/toggle.yml` y los goldens `tests/playwright/__snapshots__/visual/toggle-default-light.png`, `toggle-default-dark.png`, `toggle-outline-light.png`, `toggle-outline-dark.png` y `toggle-pressed-light.png` con `maxDiffPixelRatio: 0`.»
- S12: «10. `tests/playwright/keyboard/toggle.spec.ts` enfoca el botón con un `Tab`, alterna con `Space` y con `Enter` comprobando `aria-pressed` en cada paso y sale con `Tab` al control siguiente sin trampa de foco.»
- S13: «11. `docs/components.md` tiene la fila de `toggle` con `@radix-ui/react-toggle` como primitivo, variantes de `variant` y `size`, tokens y suite que lo cubre.»
- S14: «Evidencia esperada: Salida de `pnpm vitest run packages/ui/src/components/toggle.test.tsx` con su conteo, salida de las tres corridas de Playwright, rutas de `tests/playwright/__snapshots__/aria/toggle.yml` y de los cinco png, las alturas renderizadas de `sm`, `default` y `lg` en píxeles y el diff de `docs/components.md`.»
- S15: «Documentación: La story es la documentación viva con `parameters.docs.description.component` en español, que explica la diferencia entre `toggle` y `switch` y cuándo un toggle necesita `aria-label`. Se agrega la fila de `toggle` en `docs/components.md`.»
- S16: «Validación: `pnpm vitest run packages/ui/src/components/toggle.test.tsx` → exit 0, todos los casos en verde y `expect(await axe(container)).toHaveNoViolations()` sin violaciones. `pnpm playwright test --project=a11y tests/playwright/a11y/toggle.spec.ts` → exit 0, axe con tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa`, `violations` vacío. `pnpm playwright test --project=visual tests/playwright/a11y/toggle.spec.ts` → exit 0, goldens de `tests/playwright/__snapshots__/visual/` con `maxDiffPixelRatio: 0` sin diferencias. `pnpm playwright test --project=keyboard tests/playwright/keyboard/toggle.spec.ts` → exit 0, recorrido de teclado completo. `pnpm tsc --noEmit` → exit 0. `pnpm biome ci` → exit 0. `pnpm storybook build` → exit 0 y el story id de `toggle` presente en `apps/storybook/storybook-static/index.json`.»

## Tasks

- T1 — `@radix-ui/react-toggle` en `packages/ui/package.json`, `Toggle` y `toggleVariants` con `data-slot="toggle"`, tokens y re-exports (S1–S3): inline, commit `feat(ui): add the Toggle over radix-ui/react-toggle`.
- T2 — Stories `Default`, `Outline`, `ConIcono`, `Pulsado`, `Deshabilitado` con `argTypes` en español (S10): inline, mismo commit.
- T3 — Vitest de click, `defaultPressed`, deshabilitado, variantes, icono con `aria-label` y `axe` (S4–S9): inline, mismo commit.
- T4 — Specs Playwright a11y, teclado y visual, ARIA y goldens (S11, S12, S14): inline, mismo commit.
- T5 — Fila en `docs/components.md` (S13, S15): inline, mismo commit.
- T6 — Validación completa, commit, push y PR con `Closes #39` (S16): inline.

## Log

- L1 (humano): «continúa con #39».
- L2 (decisión): `min-h-11` (44 px) en la clase base de `toggleVariants`; los tres tamaños cambian sólo el padding horizontal y el texto, así `sm`, `default` y `lg` miden 44 px de alto.
- L3 (decisión): el estado pulsado y el deshabilitado se pintan con selectores `data-[state=on]:` y `data-[disabled]:`, porque `data-state` y `data-disabled` los escribe Radix y el componente no declara `aria-pressed` propio.
- L4 (decisión): `ToggleProps` es una unión discriminada: con `children` el `aria-label` es opcional, sin `children` el `aria-label` es obligatorio. Así el toggle sólo con icono no compila sin nombre accesible.
- L5 (decisión): `meta` usa `satisfies Meta<ToggleStoryArgs>` y `args` trae `children: "Destacar"`, porque la unión de `ToggleProps` exige `aria-label` cuando no hay `children` y Storybook deriva los `args` del tipo del componente.
- L6 (evidencia): `pnpm vitest run packages/ui/src/components/toggle.test.tsx` → 7/7; suite completa 34 archivos / 261 tests, `Type Errors no errors`; Playwright a11y 7/7 con `axe violations: 0`, snapshot `tests/playwright/__snapshots__/aria/toggle.yml` y alturas `{"sm":44,"default":44,"lg":44}`; teclado 1/1; visual Docker 5/5 con goldens 1248×44 y `maxDiffPixelRatio: 0`; `pnpm tsc --noEmit` OK; `pnpm biome ci --diagnostic-level=error` 257 archivos, 0 errores; `pnpm storybook build` con `forms-toggle--default`, `--outline`, `--con-icono`, `--pulsado`, `--deshabilitado` en `index.json`.
- L7 (desviación): la issue pide `--project=visual tests/playwright/a11y/toggle.spec.ts`; los goldens viven y se comparan con `tests/playwright/visual/toggle.spec.ts` vía `pnpm playwright:visual:docker`, como el resto del repo.
- L8 (Scope limit): 440 líneas propias en 17 archivos, una sola unidad de comportamiento (componente, stories, tests, specs, snapshots, fila de documentación y bitácora); el commit `6ac1549` es el único slice.
- L9 (evidencia de tipos): verificación independiente señaló que la exigencia de `aria-label` no tenía test; se agrega en `toggle.test.tsx` el caso con `@ts-expect-error` sobre `<Toggle />` sin `children` ni `aria-label`, que `pnpm tsc --noEmit` valida. El tipo exige `aria-label` cuando no se pasan `children`; con `children` (aunque sea un icono) el nombre puede venir del texto o de `aria-label`.
