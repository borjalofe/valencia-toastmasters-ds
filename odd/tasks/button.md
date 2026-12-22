# Button: reference component with stories, tests and goldens

Tracker: borjalofe/valencia-toastmasters-ds issue #13 ([UPDATE] M1-13). Branch: `issue/13-button`.
Spec source: the issue body is canonical; `## Specs` quotes its observable strings verbatim.

## Specs

- S1: `packages/ui/src/components/button.tsx`: `Button` sobre `@radix-ui/react-slot` y CVA, `data-slot="button"`, variantes `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`, tallas `default`, `sm`, `lg`, `icon` y `asChild`; exportado en `packages/ui/src/index.ts`.
- S2: `button.stories.tsx` con controles `variant`, `size`, `asChild` y `disabled`; `parameters.docs.description.component` en español.
- S3: `tests/playwright/a11y/button.spec.ts` con axe (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`), ARIA en `tests/playwright/__snapshots__/aria/button.yml`, goldens `tests/playwright/__snapshots__/visual/button-<state>-<theme>.png` con `maxDiffPixelRatio: 0` y recorrido sólo de teclado.
- S4: `Button` renderiza seis variantes y cuatro tallas y fusiona `className` con CVA; con `asChild` el hijo recibe `data-slot="button"` sin `<button>` anidado; `disabled` ignora Enter y Space.
- S5: `button.test.tsx` (vitest-axe) afirma rol, nombre accesible, variantes y `disabled` con `toHaveNoViolations()`.
- S6: Playwright deja `violations: 0`, `button.yml`, los png y `Tab`/`Enter`/`Space` sin trampa de foco.
- S7: `docs/components.md` lleva la fila de `button` con `@radix-ui/react-slot`, `--primary`, `--ring`, vitest y playwright.
- S8: Validación: `pnpm vitest run packages/ui/src/components/button.test.tsx` → exit 0; `pnpm playwright test --project=a11y tests/playwright/a11y/button.spec.ts` → `violations: 0`; `pnpm biome ci` y `pnpm tsc --noEmit` → exit 0.

Exclusions: `button-group` (M4-10); el resto de componentes.

## Tasks

- T1 (S1, S4, S5): dependencies, `packages/ui/src/components/button.tsx`, export in `index.ts`, placeholder removal, `button.test.tsx` written first (vitest-axe).
- T2 (S2): `button.stories.tsx` following the control contract of `docs/storybook.md` (argTypes, descriptions, defaults, autodocs).
- T3 (S3, S6): Playwright a11y spec (axe + `button.yml`), keyboard spec (Tab/Enter/Space, no focus trap), visual spec with `button-<state>-<theme>.png` goldens generated in the pinned Docker image.
- T4 (S7): row in `docs/components.md`, README updates if a user action changes.
- T5 (S8): local validation, work-unit commits, PR, CI, native review assessment.

## Log

- L1: user request verbatim: "implementa #13"
- L2: deps added to `packages/ui`: `@radix-ui/react-slot ^1.5.4`, `class-variance-authority ^0.7.1`, and `@storybook/nextjs-vite 11.0.7` as devDependency so `button.stories.tsx` can import `Meta`/`StoryObj`. `Button` uses token utilities only (`bg-primary`, `text-primary-foreground`, `border-border`, `text-link`, `ring-ring/50`) and `buttonVariants` is exported alongside the component. The placeholder `packages/ui/src/button.tsx` is removed and `packages/ui/src/index.ts` exports from `./components/button`.
- L3: story controls follow `docs/storybook.md`: `variant`, `size`, `type` as `select` with Spanish `labels`, `asChild` and `disabled` as `boolean`, `children` and `className` as `text`, every one with description and `table` default/type. Because Radix Slot requires a single element child, the meta `render` wraps the text in an `<a href="#inscripcion">` when `asChild` is on, so the control can be toggled safely from the panel.
