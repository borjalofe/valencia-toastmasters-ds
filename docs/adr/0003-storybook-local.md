# ADR 0003: Storybook runs locally and is never published

- Status: superseded by `docs/adr/0008-storybook-publicado.md`
- Date: 2026-12-18

## Context

Issue M1-07 asks for a local Storybook in `apps/storybook` with the Next.js Vite framework, an accessibility panel, a theme toolbar and a control contract for non-technical reviewers. The planning run of this repository decided (D4) that Storybook is a local review tool and that no host ever serves its static build.

The three addons named by the issue are `@storybook/addon-a11y`, `@storybook/addon-docs` and `@storybook/addon-controls`. Storybook 11.0.7 is the current release and supports Next 15 and React 19; `@storybook/addon-controls` was merged into Storybook core in version 9 and its last publication is 8.6.20, whose manager bundle imports `WithTooltip`, `FlexBar` and `IconButton` from `storybook/internal/components` symbols that Storybook 11 no longer exports, so `storybook build` fails with unresolved-export errors when that package is listed.

`@vtm/tokens/tokens.css` starts with `@import "tailwindcss"` and `@import "shadcn/tailwind.css"` and ends with `@layer base` rules that use `@apply`, so the tokens sheet only compiles under a Tailwind v4 pipeline.

## Decision

Storybook runs only locally. `pnpm storybook` starts the dev server on port 6006; `pnpm storybook build` writes `apps/storybook/storybook-static`, which is gitignored. No workflow in this repository deploys or uploads that directory: continuous integration builds it to prove the configuration compiles, and stops there. Hosting Storybook, in any host or as a preview per pull request, needs a new decision that replaces this one.

The framework is `@storybook/nextjs-vite` (11.0.7) with `@storybook/addon-a11y` and `@storybook/addon-docs`. Controls are part of Storybook core since version 9, so the controls panel of every story works without the deprecated `@storybook/addon-controls` package; the package is not installed and not listed in `addons`. The control contract reviewers rely on is documented in `docs/storybook.md` instead of being tied to an addon package.

`apps/storybook/.storybook/main.ts` adds the Tailwind v4 Vite plugin through `viteFinal`, and `apps/storybook` depends on `tailwindcss`, `@tailwindcss/vite` and `shadcn` so the `@import` and `@apply` in `@vtm/tokens/tokens.css` resolve during both dev and build.

`apps/storybook/.storybook/preview.tsx` imports `@vtm/tokens/theme.css` and `@vtm/tokens/tokens.css`, declares the `theme` global with the `claro` and `oscuro` toolbar choices, and installs a decorator that wraps every story in a container carrying `data-theme="light"` or `data-theme="dark"`. The dark choice also adds the class `dark`, because the sheet selects its dark overrides with `.dark` and its `@custom-variant dark` matches `.dark *`; an attribute alone would flip no token value. The `a11y` parameters set `test: "error"` and restrict axe to the WCAG 2.0 and 2.1 A and AA tags, which include `wcag2aa`, so the Accessibility panel reports the same rule set for every story.

## Superseded

The rule that Storybook is never published no longer holds: ADR 0008 publishes the
static build to Netlify on every release. Everything else here, the framework, the
Tailwind pipeline and the theme decorator, still stands.

## Rejected alternatives

- Pin Storybook 8.6.20 to keep `@storybook/addon-controls`: it would satisfy the issue's addon list literally, at the price of freezing the repository on a release older than the current one, with the addon already merged into core. Storybook 11 with built-in controls is the supported path.
- Install `@storybook/addon-controls` 8.6.20 next to Storybook 11: the manager bundle fails to resolve, and the build breaks.
- Import the tokens sheet without Tailwind: `@apply` in `@layer base` cannot resolve, and the build fails on `tokens.css`. Installing Tailwind is the smaller dependency than rewriting the literal token copy that ADR 0004 pins.
- Serve `storybook-static` from a host or a per-pull-request preview: rejected by the planning decision D4. CI compiles the storybook, it never uploads it.

## Consequences

- Every story in `packages/ui/src` is rendered inside a themed container, so a story written against the tokens sees `--background`, `--foreground` and every other semantic token in both themes.
- `storybook build` is part of CI, so a broken import, a missing Tailwind rule or a bad `main.ts` fails a pull request; nothing is published, and no repository secret is needed for it.
- Zero stories exist until the component issues land; the build still succeeds with an empty index, so the first story added in M1 must be checked in the Accessibility panel rather than assumed to pass. The a11y contract therefore has no automated enforcement in CI yet: enforcing it needs a story and a browser test runner, so it arrives with the stories and the Playwright-against-Storybook issue, not with this configuration.
- Tailwind v4, its Vite plugin and the `shadcn` CLI package are dependencies of the Storybook app only; neither `apps/web` nor `packages/ui` takes them yet.
