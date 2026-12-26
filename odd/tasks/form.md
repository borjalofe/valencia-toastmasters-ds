# form

Issue #33 (gate-key M4-02, `epic:forms`), milestone v1.3 Formularios. Rama `issue/33-form`.
Rutas: `packages/ui/src/components/form.tsx`, `form.stories.tsx`, `form.test.tsx`, `tests/playwright/a11y/form.spec.ts`, `tests/playwright/keyboard/form.spec.ts`, `tests/playwright/visual/form.spec.ts`.

## Specs

- S1: `packages/ui/src/components/form.tsx` con `Form` (envoltorio de `FormProvider` de react-hook-form con `noValidate` en el `<form>`), `FormField` (envoltorio de `Controller`), `FormItem` (`Field` de M4-01 con `data-slot="form-item"`), `FormLabel` (`FieldLabel` con el `htmlFor` que genera `FormControl`), `FormControl` (el `Slot` que inyecta `id`, `aria-describedby` y `aria-invalid`), `FormDescription` (`FieldDescription`) y `FormMessage` (`FieldError` con `role="alert"` y el mensaje del esquema). Cada parte lleva su `data-slot`: `form`, `form-item`, `form-label`, `form-control`, `form-description`, `form-message`. Dependencias nuevas en `packages/ui/package.json`: `react-hook-form`, `zod` y `@hookform/resolvers`. Token del mensaje: `--destructive`; el resto hereda de `Field`. Exportado desde `packages/ui/src/index.ts`.
- S2: Exclusiones: sin validación fuera de zod ni registro de esquemas compartido; no se reescriben `Field`, `input` ni `label`; sin `useFieldArray` ni formularios por pasos; sin envío a red (la story registra los datos, no monta MSW).
- S3: 1. `form.tsx` exporta las siete partes con su `data-slot` y todas se re-exportan desde `packages/ui/src/index.ts`.
- S4: 2. Enviar con el campo vacío deja un elemento con `role="alert"` y el texto del esquema zod, y el control tiene `aria-invalid="true"` con `aria-describedby` apuntando al id del mensaje; el test lo afirma con `user-event` y `toHaveAccessibleDescription`.
- S5: 3. Enviar con el campo válido no deja ningún `role="alert"` y el `onSubmit` de `vi.fn()` recibe los datos ya parseados por zod.
- S6: 4. `FormControl` sin `id` explícito recibe el id generado y `FormLabel` lo nombra: hacer click en el label enfoca el control.
- S7: 5. El `<form>` renderizado tiene `novalidate`.
- S8: 6. El test unitario cierra con `expect(await axe(container)).toHaveNoViolations()` sobre el estado con error.
- S9: 7. Contrato de controles de `form.stories.tsx` en CSF3: cada prop pública con `argTypes` (`control`, `options` cuando corresponde, `description` en español), `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global y `parameters.docs.description.component` en español; `argTypes` de `mode` (`control: "select"`, `options: ["onSubmit", "onTouched", "onChange"]`) y `disabled` (`control: "boolean"`); stories `Default`, `ConError`, `Enviado`.
- S10: 8. `tests/playwright/a11y/form.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/form.yml` y los goldens `tests/playwright/__snapshots__/visual/form-default-light.png`, `form-default-dark.png`, `form-error-light.png` y `form-error-dark.png` con `maxDiffPixelRatio: 0`.
- S11: 9. `tests/playwright/keyboard/form.spec.ts` recorre con `Tab` del campo al botón de envío, activa el envío con `Enter` sobre el campo y con `Enter` sobre el botón, y comprueba que aparece el mensaje con `role="alert"` sin trampa de foco.
- S12: 10. `docs/components.md` tiene la fila de `form` con react-hook-form y zod como base, variantes de `mode`, tokens y suite que lo cubre.
- S13: Validación: `pnpm vitest run packages/ui/src/components/form.test.tsx`, las tres corridas de Playwright, `pnpm tsc --noEmit`, `pnpm biome ci`, `pnpm storybook build` con el story id de `form` en `index.json`.

## Tasks

- T1 — Componente `Form` con las siete partes sobre `Field` y `Slot`, dependencias nuevas y export (S1, S2, S3): inline, commit `feat(ui): add the Form integration with react-hook-form and zod`.
- T2 — Stories `Default`, `ConError`, `Enviado` con `argTypes` en español (S9): inline, mismo commit.
- T3 — Vitest con axe y las aserciones de asociación y envío (S3–S8): inline, mismo commit.
- T4 — Specs Playwright a11y, teclado y visual, ARIA y goldens (S10, S11): inline, mismo commit.
- T5 — Fila en `docs/components.md` (S12): inline, mismo commit.
- T6 — Validación completa, commit, push y PR con `Closes #33` (S13): inline.

## Log

- L1 (2026-12-26, pedido del humano): «continúa con #33»
- L2 (decisión): `Form` recibe `form` (`UseFormReturn`) y envuelve a `FormProvider` con el `<form data-slot="form" noValidate>`; así el consumidor no reparte las props de RHF a mano y el `noValidate` no se puede olvidar (S1, S7).
- L3 (decisión): `getFieldState` se toma de `useFormContext()` (react-hook-form no lo exporta en la raíz) y el mensaje de `FormMessage` se lee con `get(error, "message")`, así el texto del esquema llega tal cual al `FieldError`, que conserva `role="alert"` y el registro en `aria-describedby` (S1, S4).
- L4 (decisión): zod 4 se usa con `z.email("El correo no tiene un formato válido.")`; el campo vacío produce ese mensaje, no el genérico de tipo (S4).
- L5 (desviación): la issue pide `form-default-light.png`, `form-default-dark.png`, `form-error-light.png` y `form-error-dark.png`; las stories fijadas por la aceptación son `Default` y `ConError`, así que los goldens siguen el id de la story y la convención de temas del repo: `visual/form-default-{claro,oscuro}.png` (1248×143) y `visual/form-con-error-{claro,oscuro}.png` (1248×168). El estado inválido de `ConError` se documenta con `errorOnMount`, que dispara `trigger("email")` al montar; el spec visual espera al `role="alert"` antes de capturar.
- L6 (evidencia): `vitest run packages/ui/src/components/form.test.tsx` → 6 passed; `vitest run --maxWorkers=4` → 29 archivos, 214 tests, `Type Errors: no errors` (con los 25 workers por defecto el host satura y 3–4 archivos de M2/M3 sin tocar superan los 5 s; `select.test.tsx` aislado pasa 5/5); `playwright a11y/form.spec.ts` → 4 passed con `axe violations: 0` en las tres stories y `aria/form.yml` nuevo (textbox + párrafo de descripción + botón); `keyboard/form.spec.ts` → 3 passed; visual en Docker → 4 passed contra los goldens nuevos y repetición sin `--update-snapshots` → 4 passed; `index.json` lista `forms-form--default`, `--con-error`, `--enviado`; `biome ci` 0 errores en 214 archivos; `tsc --noEmit` 0; grep de colores literales en `form.tsx` → 0.
- L7 (evidencia): primera prueba unitaria simplificada a aserciones de render (sin `click`) para no acercarla al límite de 5 s; la aserción de `data-slot="form-message"` vive ahora en el caso de error.
- L8 (2026-12-26, Scope limit): el commit `feat(ui): add the Form integration with react-hook-form and zod` entrega 657 líneas autoradas en 16 archivos, por encima del umbral de ~400. La unidad es atómica —el componente `Form` con sus siete partes sobre `Field`, las tres stories, el test de vitest, los tres specs de Playwright, el ARIA, los cuatro goldens, el diff de `packages/ui/package.json` con las tres dependencias y la fila en `docs/components.md`— y se revisa como una sola slice porque separar el componente de sus tests dejaría commits sin comportamiento observable.
