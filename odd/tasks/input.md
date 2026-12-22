# Input: borde --input, foco --ring y estado inválido accesible

Tracker: borjalofe/valencia-toastmasters-ds issue #14 ([UPDATE] M2-01). Branch: `issue/14-input`.
Spec source: the issue body is canonical; `## Specs` quotes its observable strings verbatim.

## Specs

- S1: "`packages/ui/src/components/input.tsx`: `Input` de shadcn sin primitiva Radix (`<input>` HTML), `data-slot="input"`, borde `--input`, `--background`, `min-h-11` (44 px), foco `--ring`, `aria-invalid` con `--destructive`, `disabled` en `--muted`; exportado en `packages/ui/src/index.ts`."
- S2: "1. `input.tsx` enlaza `--input` y `--background`, no usa `--border`, y `disabled` aplica `--muted`."
- S3: "2. `aria-invalid=\"true\"` aplica `--destructive` y conserva el anillo `--ring`; `getByLabelText(\"Email\")` resuelve el campo."
- S4: "3. `min-h-11` es la única clase de altura; el test cierra con `expect(await axe(container)).toHaveNoViolations()`."
- S5: "4. `input.stories.tsx` declara `argTypes` con `control`, `options` y `description` en español por prop pública, y una story por estado."
- S6: "5. `tests/playwright/a11y/input.spec.ts`: axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`) sin violations, ARIA en `__snapshots__/aria/input.yml`, png por estado y tema en `__snapshots__/visual/` (`maxDiffPixelRatio: 0`), y teclado (`Tab`, `keyboard.type`, `Tab` sale)."
- S7: "`parameters.docs.description.component` en español; fila en `docs/components.md` con slug, primitivo `input HTML sin Radix`, variantes, tokens y suite."
- S8: "`pnpm vitest run packages/ui/src/components/input.test.tsx` → exit 0. `pnpm playwright test --project=a11y tests/playwright/a11y/input.spec.ts` → `violations: 0`. `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0."

Exclusions: "Validación y `aria-describedby` (`field` M4-01, `form` M4-02); `input-group` M4-03, `input-otp` M4-04, `native-select` M4-05."

## Tasks

- T1 (S1, S2, S3, S4): `packages/ui/src/components/input.tsx`, export in `index.ts`, `input.test.tsx` written first (vitest-axe).
- T2 (S5, S7): `input.stories.tsx` with reviewer controls and one story per state, Spanish component description.
- T3 (S6): Playwright a11y (`input.yml`), keyboard and visual specs; goldens `input-<state>-<theme>.png` generated inside the pinned Docker image.
- T4 (S7): row in `docs/components.md`.
- T5 (S8): local validation, work-unit commits, PR, CI.

## Log

- L1: user request verbatim: "implementa #14"
