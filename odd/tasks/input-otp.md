# input-otp

Issue #35 (gate-key M4-04, `epic:forms`), milestone v1.3 Formularios, depende de M1-01, M1-06, M1-13. Rama `issue/35-input-otp`.
Rutas: `packages/ui/src/components/input-otp.tsx`, `input-otp.stories.tsx`, `input-otp.test.tsx`, `tests/playwright/a11y/input-otp.spec.ts`, `tests/playwright/keyboard/input-otp.spec.ts`, `tests/playwright/visual/input-otp.spec.ts`, `tests/playwright/__snapshots__/aria/input-otp.yml`, `tests/playwright/__snapshots__/visual/input-otp-*.png`.

## Specs

- S1: `packages/ui/src/components/input-otp.tsx` sobre el paquete `input-otp` (composición shadcn) con `InputOTP`, `InputOTPGroup`, `InputOTPSlot` e `InputOTPSeparator`. Un solo `<input>` real con `inputmode="numeric"`, `autocomplete="one-time-code"`, `pattern` y `maxLength`; los slots son presentación de los caracteres, con `data-active` en el slot que contiene el cursor. `data-slot` en `input-otp`, `input-otp-group`, `input-otp-slot` e `input-otp-separator`. El nombre accesible es obligatorio en el tipo (`aria-label` o `aria-labelledby` en `InputOTP`), y el código incompleto se anuncia por `aria-describedby` con `data-invalid` en la raíz y `aria-invalid` en el input. Tokens: borde del slot `--input`, slot activo `--ring` (el parpadeo del cursor se cancela con `prefers-reduced-motion`), estado inválido `--destructive`, superficie `--background`, deshabilitado `--muted` con `--muted-foreground`. Se re-exporta `REGEXP_ONLY_DIGITS` desde `packages/ui/src/index.ts` junto con las cuatro partes y se declara `input-otp` en `packages/ui/package.json`.
- S2: Exclusiones: no se implementa verificación en dos pasos, cuenta atrás de reenvío ni petición al servidor (el valor lo maneja quien lo usa, la story no hace fetch y no se monta MSW); no se reemplaza `input` de M2 ni se agrega formato de teléfono; no se agrega lector de portapapeles propio, se usa el evento `paste` del input real.
- S3: 1. `packages/ui/src/components/input-otp.tsx` exporta `InputOTP`, `InputOTPGroup`, `InputOTPSlot`, `InputOTPSeparator` y `REGEXP_ONLY_DIGITS`, todos re-exportados desde `packages/ui/src/index.ts`.
- S4: 2. Escribir seis dígitos con `user-event` llena los seis slots y llama `onChange("123456")`; pegar `123456` de una sola vez llena los seis slots y llama `onChange` una sola vez.
- S5: 3. `ArrowLeft` y `ArrowRight` mueven el `data-active` de un slot al vecino; `Backspace` borra el dígito anterior y mueve el slot activo hacia atrás.
- S6: 4. El `<input>` real tiene el nombre accesible de `aria-label`, `autocomplete="one-time-code"` e `inputmode="numeric"` (`toHaveAccessibleName` y `toHaveAttribute`).
- S7: 5. Con `pattern={REGEXP_ONLY_DIGITS}`, teclear `a` no cambia el valor: el test envía la tecla y comprueba que el valor sigue vacío.
- S8: 6. El test unitario cierra con `expect(await axe(container)).toHaveNoViolations()`.
- S9: 7. El contrato de controles de `input-otp.stories.tsx` cumple CSF3: cada prop pública listada tiene `argTypes` con `control`, `options` cuando corresponde y `description` en español, `args` con valor por defecto, una story por variante documentada, tema claro y oscuro por toolbar global, y `parameters.docs.description.component` en español que explica el valor de `autocomplete="one-time-code"` y el anuncio del código incompleto por `aria-describedby`; `argTypes` de `maxLength` (`control: "number"`, valor por defecto 6), `disabled` e `invalid` (`control: "boolean"`) y `pattern` (`control: "select"`, `options: ["digits", "alphanumeric"]`); stories `Default`, `SeisDigitos`, `Invalido`, `Deshabilitado`.
- S10: 8. `tests/playwright/a11y/input-otp.spec.ts` corre axe con los tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` con `violations` vacío, deja `tests/playwright/__snapshots__/aria/input-otp.yml` y los goldens `tests/playwright/__snapshots__/visual/input-otp-default-light.png`, `input-otp-default-dark.png`, `input-otp-invalid-light.png` e `input-otp-invalid-dark.png` con `maxDiffPixelRatio: 0`.
- S11: 9. `tests/playwright/keyboard/input-otp.spec.ts` enfoca el campo con un `Tab`, teclea seis dígitos, retrocede con `ArrowLeft`, borra con `Backspace` y sale con `Tab` al control siguiente sin trampa de foco.
- S12: 10. `docs/components.md` tiene la fila de `input-otp` con el paquete `input-otp` como base, variantes, tokens y suite que lo cubre.
- S13: Validación: `pnpm vitest run packages/ui/src/components/input-otp.test.tsx`, las tres corridas de Playwright, `pnpm tsc --noEmit`, `pnpm biome ci`, `pnpm storybook build` con el story id de `input-otp` en `index.json`.

## Tasks

- T1 — Componente `InputOTP`, sus tres partes y los re-exports, con `input-otp` en `packages/ui/package.json` (S1–S3): inline, commit `feat(ui): add the InputOTP field on the input-otp package`.
- T2 — Stories `Default`, `SeisDigitos`, `Invalido`, `Deshabilitado` con `argTypes` en español (S9): inline, mismo commit.
- T3 — Vitest con `user-event`, pegado único, `data-active`, `pattern`, `axe` (S3–S8): inline, mismo commit.
- T4 — Specs Playwright a11y, teclado y visual, ARIA y goldens (S10, S11): inline, mismo commit.
- T5 — Fila en `docs/components.md` (S12): inline, mismo commit.
- T6 — Validación completa, commit, push y PR con `Closes #35` (S13): inline.

## Log

- L1 (humano): «continúa con #35».
- L2 (decisión): los goldens usan los nombres que pide la issue (`input-otp-default-light.png`, `-dark`, `-invalid-light`, `-invalid-dark`); el `globals=theme:` de Storybook sigue usando `claro`/`oscuro`, que es el id del toolbar global.
- L3 (desviación): la validación de la issue escribe `--project=visual tests/playwright/a11y/input-otp.spec.ts`; el spec visual vive en `tests/playwright/visual/input-otp.spec.ts` como el resto del catálogo, y la corrida visual se hace con `pnpm playwright:visual:docker` sobre ese path.
- L4 (decisión): `InputOTP` lleva `"use client"` porque usa `useContext` y porque el paquete `input-otp` crea un contexto en el nivel del módulo; sin la directiva el build de Next falla en `/_not-found` con `createContext is not a function`.
- L5 (decisión): la fila de slots es del contenedor del paquete, que es un `div` en bloque: `InputOTP` le pasa `flex items-center gap-2` por `containerClassName` y compone la clase del consumidor. Sin `flex` los dos grupos de un código partido se apilan en vez de quedar en fila.
- L6 (decisión): los slots llevan `aria-hidden="true"` porque el valor ya se lee del `<input>` real; `InputOTPSeparator` es un `<hr>` (el rol `separator` viene del elemento, no de un `div` con rol) que pinta `--muted-foreground` y no recibe foco.
- L7 (decisión): el parpadeo del cursor es `animate-pulse` con `motion-reduce:animate-none`; `InputOTP` fija `pushPasswordManagerStrategy="none"` porque la sonda del paquete mide el layout con `elementFromPoint` en un temporizador, que jsdom no implementa, y `defaultValue` queda fuera de los props porque el paquete lo reenvía junto a su propio `value` y React rechaza los dos en el mismo input.
- L8 (decisión): jsdom no emite `selectionchange`, que es el evento que el paquete escucha para seguir el cursor; el test unitario despacha `selectionchange` después de `ArrowRight` como hace el navegador. Con el código completo el `data-active` queda en el slot 5, con `ArrowLeft` pasa al 4 y con `Backspace` borra el quinto dígito y baja al 3.
- L9 (decisión): el story id que genera Storybook para `Forms/InputOTP` es `forms-inputotp--*`, sin partir el camelCase; los tres specs usan ese prefijo.
- L10 (evidencia): `vitest` 9/9 (`Type Errors no errors`), Playwright a11y+keyboard 7/7 (`axe violations: 0`), visual Docker 4/4 (goldens 280×44 para `default` y 300×44 para `invalid`), `tsc --noEmit` OK, `biome ci --diagnostic-level=error` 227 archivos sin fixes, `storybook build` con `forms-inputotp--default|seis-digitos|invalido|deshabilitado`.
- L11 (decisión): `Scope limit`: el componente, sus stories, el test unitario, los tres specs de Playwright, los snapshots y la fila de `docs/components.md` suman 809 líneas en 14 archivos, por encima de las ~400 de una unidad revisable; se registra como una sola unidad de comportamiento, como en `input-group`, porque el componente no existe sin sus pruebas y su documentación.
- L12 (evidencia): commit `159148d` («feat(ui): add the InputOTP field on the input-otp package») en `issue/35-input-otp` y PR #150 con `Closes #35`.
