# Alert: cuatro variantes de severidad con rol derivado

Tracker: borjalofe/valencia-toastmasters-ds issue #21 ([UPDATE] M2-08). Branch: `issue/21-alert`.

## Specs

- S1: "`packages/ui/src/components/alert.tsx` sin primitiva Radix: `Alert`, `AlertTitle` y `AlertDescription` con `data-slot`; CVA `variant`: `info` (`--info-surface`), `success` (`--success-surface`), `warning` (`--warning`) y `destructive` (`--destructive` en borde y texto); `role=\"alert\"` sólo en `destructive` y `role=\"status\"` en las otras tres; icono opcional que exige `iconLabel` para un `role=\"img\"`; exportado en `packages/ui/src/index.ts`."
- S2: "1. `destructive` monta `role=\"alert\"` y las otras tres `role=\"status\"`; cada variante aplica su pareja de tokens."
- S3: "2. El icono exige `iconLabel` (`@ts-expect-error` sin él) y renderiza `role=\"img\"` con ese nombre."
- S4: "3. El test cierra con `expect(await axe(container)).toHaveNoViolations()`; las stories declaran `argTypes` con `control`, `options` y `description` en español."
- S5: "4. `tests/playwright/a11y/alert.spec.ts`: axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`) sin violations, ARIA en `__snapshots__/aria/alert.yml` y png por variante y tema en `__snapshots__/visual/` (`maxDiffPixelRatio: 0`); sin recorrido de teclado: no tiene enfocables y el spec lo declara."
- S6: "`parameters.docs.description.component` en español; fila en `docs/components.md` con slug, primitivo `HTML sin Radix`, variantes, tokens y suite."
- S7: "`pnpm vitest run packages/ui/src/components/alert.test.tsx` → exit 0. `pnpm playwright test --project=a11y tests/playwright/a11y/alert.spec.ts` → `violations: 0`. `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0."

Exclusions: "Descarte, temporizador, `sonner` (M9-09) y `callout` (M3-04)."

## Tasks

- T1 (S1, S2, S3): `alert.tsx` with CVA variants, derived role, icon union, export, unit and type tests.
- T2 (S4, S6): `alert.stories.tsx` with Spanish `argTypes` and component description naming the roles.
- T3 (S5): Playwright a11y (`alert.yml`, axe on the status and the alert variants, declaration that there is no focusable element) and visual goldens per variant and theme.
- T4 (S6): row in `docs/components.md`.
- T5 (S7): validation, work-unit commit, PR and CI.

## Log

- L1: user request verbatim: "mergeada, continúa con #21"
- L2: the token pairs already exist in `@theme inline`, so the variants read utilities directly: `bg-info-surface text-info-surface-foreground`, `bg-success-surface text-success-surface-foreground`, `bg-warning text-warning-foreground`, and `border-destructive text-destructive` with `bg-background` on `destructive`. No arbitrary values and no tokens package edit.
- L3: `AlertProps` unions two icon shapes so an icon always carries `iconLabel`; `alert.test-d.ts` holds the `@ts-expect-error` for an icon with no label, as in `radio-group.test-d.ts`.
- L4: the component wraps its children in `data-slot="alert-content"` so title and description stack instead of sitting side by side next to the icon.
- L5: the stories drop `component: Alert` because `Meta` type-checks the args against the component props and the story args are wrapper args (`titulo`, `descripcion`, `conIcono`); the `argTypes` declare every control explicitly.
- L6: the a11y spec declares the absent keyboard spec with a test that counts focusable elements inside `#storybook-root`. The first draft queried the whole iframe and matched seven Storybook controls.
- L7: visual goldens: `alert-{info,exito,advertencia,destructivo}-{claro,oscuro}.png`, generated in the pinned Docker image and re-run without updates.
- L8: Scope limit: the single work-unit commit `c72f51d` carries 479 authored changed lines, above the ~400-line review slice. The alert is one behaviour (a component, its stories, its two Playwright specs, eight goldens, one docs row and this document); splitting it would separate the component from the tests that prove it. Review it as one slice.
