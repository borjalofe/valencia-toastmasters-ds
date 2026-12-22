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
- L4: Storybook no tenía hoja de Tailwind, así que las variantes del botón salían sin estilos (golden de 85x23 px). Se agregó `apps/storybook/.storybook/preview.css` con `@import "tailwindcss"`, los tokens y los `@source` de `packages/ui/src`, `stories` y `src`; `preview.tsx` importa solo ese archivo. Con eso el golden de `default` mide 108x36 px (h-9) y los png de claro y oscuro difieren.
- L5: El addon a11y de Storybook inyecta su propio axe-core 4.14.1 en el iframe y lo corre al renderizar la story; @axe-core/playwright inyecta 4.10.1 y la superposición hacía fallar axe con "Result for unknown rule" (1 de 3 corridas). `button.spec.ts` espera a que aparezca el axe del addon y a que termine su corrida (`waitForStorybookA11yRun`) antes de llamar a `checkA11y`; después 5 corridas seguidas pasaron.
- L6: Los goldens visuales cubren las seis variantes más `disabled` y `aschild` en tema claro y oscuro (16 png). Se generaron en el host con el Chromium 1.49 de Playwright y el arnés temporal en el puerto 6017 porque el 6007 sigue ocupado por otro proyecto; el CI los corre en los puertos reales.
- L7: El CI falló los 16 goldens por ancho de fuente: el host mide 108 px (y 110 px en outline/aschild) y el runner 111 px (113 px), con `maxDiffPixelRatio: 0`. Los goldens se regeneraron dentro de `mcr.microsoft.com/playwright:v1.49.0-noble`, donde el botón mide 100x36 px con la fuente por defecto de la imagen. Generarlos en el host queda descartado por ADR 0005.
- L8: La imagen fijada trae Node 22.11 y Storybook 11 exige 22.12, así que el `webServer` no podía construir dentro del contenedor. `playwright:visual:docker` ahora construye el Storybook estático en el host y `playwright.visual.config.ts` reutiliza `VISUAL_PROJECT` del config raíz para servir solo los archivos construidos dentro del contenedor; el CI corre `a11y` y `keyboard` en el runner y `visual` con ese script. La espera de visibilidad del spec visual sube a 30 s porque el arranque del preview bajo workers paralelos pasaba los 5 s por defecto.
- Scope limit: la slice de #13 cambia 577 líneas autoradas en 2 commits, por encima de las ~400 que protegen la revisión; el límite queda registrado aquí y la entrega se decide al revisar el PR (M1-13 es una unidad atómica del backlog, sin corte natural que deje los tests en verde).
- Evidence: `pnpm vitest run packages/ui/src/components/button.test.tsx` 6 passed; Playwright con arnés local: a11y 2 passed, keyboard 3 passed, visual 16 passed (dos corridas estables); mutación con `<img>` sin `alt` → `checkA11y` falla con `image-alt (critical)`; `pnpm tsc --noEmit` OK; `pnpm biome ci` 0 errores, 21 warnings (regla de plugin preexistente).
- L9: La revisión nativa de RDD quedó en `reviewing` (`review-7da59aa706833f69`, riesgo high por el ítem 5 al tocar `.github/workflows/ci.yml`): el revisor `nan/glm5.3-flash` gastó 49.712 tokens de razonamiento sobre el tope de 65.536 y el proveedor cortó por longitud sin veredicto en `review-reliability`. El humano decidió desactivar RDD para este clon (`gentle-ai review mode disable --scope=clone`); el PR #122 sigue por política ordinaria con CI verde (run 51146326857: a11y+keyboard 9 passed, visual en Docker 16 passed).
