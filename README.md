# Valencia Toastmasters Design System

pnpm workspaces repository for the Valencia Toastmasters design system: tokens, UI components, a Storybook app and a Next.js site.

## Requirements

- Node 22
- pnpm 11

## Install

```bash
pnpm install
```

## Development

Run the documentation app:

```bash
pnpm storybook
```

Storybook serves on http://localhost:6006 from `apps/storybook`. `pnpm storybook build` writes the static build to `apps/storybook/storybook-static`, which is gitignored; CI builds it to prove the configuration compiles, and a published release deploys it to Netlify as the internal review catalog (`docs/adr/0008-storybook-publicado.md`). The `Tema` toolbar switches every story between `claro` and `oscuro`, and the Accessibility panel runs axe-core with the WCAG A and AA tags. The control contract for reviewers and the addon decision are in `docs/storybook.md` and `docs/adr/0003-storybook-local.md`.

Run the test suite:

```bash
pnpm test
```

Root `pnpm test` runs the Vitest projects defined in `packages/ui/vitest.config.ts` and `tests/vitest.config.ts` through the root `vitest.config.ts`. The `unit` project uses jsdom with Testing Library, jest-dom, user-event, vitest-axe and MSW; the `typecheck` project runs the `*.test-d.ts` type tests. The `hook` project runs `tests/hook/pre-commit.test.ts`, which drives `.githooks/pre-commit` with a stub `pnpm` and pins the banner, the remediation line and the exit code of every step.

Run the Playwright harness (accessibility, keyboard and visual projects):

```bash
pnpm playwright test --project=a11y
pnpm playwright:visual:docker
```

`pnpm playwright test` builds and serves the static Storybook on http://127.0.0.1:6007 and the built web app on http://127.0.0.1:3000, so no separate `pnpm storybook` is needed. Specs live in `tests/playwright/<project>/` with helpers in `tests/playwright/utils/`: `axe.ts` runs axe-core with the `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` and `wcag22aa` tags, `aria.ts` compares `.yml` ARIA snapshots under `tests/playwright/__snapshots__/aria`, and `keyboard.ts` drives Tab, Enter and Space only. `lighthouse.ts` runs Lighthouse on the Storybook smoke story sheet and the web smoke route, fails naming the URL and the metric that misses its threshold, and reuses the Chromium that Playwright installs. Golden names are unique across suites and follow `<component>--<state>`, because the flat snapshot templates key a golden by its name alone. The `visual` project stores goldens in `tests/playwright/__snapshots__/visual` with `maxDiffPixelRatio: 0` and runs in the pinned Docker image `mcr.microsoft.com/playwright:v1.66.1-noble` through `pnpm playwright:visual:docker`; glyph widths come from the fonts the image ships, so a golden written on the host fails on another machine (`pnpm playwright:visual:docker --update-snapshots` rewrites them). The image ships Node 26.15.1, but that script still builds the static Storybook on the host and the container only serves the built files and runs the `visual` project, so the golden run does not depend on the Node version inside the image. The policy is in `docs/adr/0005-politica-de-tests.md`.

Run the token audit (WCAG 2.1 contrast of `packages/tokens/tokens.css`, ported from `scripts/verify_tokens.py` in the archive repository):

```bash
pnpm vitest run packages/tokens/src/tokens.test.ts
```

The `tokens` Vitest project runs `packages/tokens/src/**/*.test.ts` in a Node environment. Its 71 named contrast checks cover the light text and non-text pairs, the dark pairs, the forbidden white-on-strong-gold pair in both themes and the documented decorative border exception; `EXPECTED_CHECKS = 71` fails the suite if a check is dropped. The negative fixture `packages/tokens/src/__fixtures__/contrast-broken.css` proves the assertion reports the computed ratio and the threshold.

Run the UI harness directly, including coverage or the typecheck project:

```bash
pnpm --filter @vtm/ui vitest run
pnpm --filter @vtm/ui vitest run --coverage
pnpm --filter @vtm/ui vitest run --typecheck
```

Coverage writes the `text` summary and `packages/ui/coverage/lcov.info`. See `packages/ui/README.md` for the harness setup and how to add MSW handlers.

Typecheck the whole workspace, including the `packages/ui/src/**/*.test-d.ts` type tests:

```bash
pnpm typecheck
```

Check formatting and lint with Biome:

```bash
pnpm biome check .
```

## Web app

`apps/web` is the Next.js App Router site with Tailwind v4 (`apps/web/app/globals.css` imports `tailwindcss` and the `@vtm/tokens` stylesheets, and `apps/web/postcss.config.mjs` loads `@tailwindcss/postcss`). It consumes `@vtm/tokens` and `@vtm/ui` with `workspace:*`, imports the layout `h1` and the `Button` from `@vtm/ui`, and serves the smoke route `/`.

Run it locally on http://localhost:3000 with the three package scripts:

```bash
pnpm --filter web dev
pnpm --filter web build
pnpm --filter web start
```

The root shortcut for the build is:

```bash
pnpm next build
```

The root `next` script forwards to `pnpm --filter web exec next`, so `pnpm next build` and `pnpm --filter web build` run the same Next.js build. The App Router and workspace-consumption decision is in `docs/adr/0006-app-router-web.md`.

## CI

`.github/workflows/ci.yml` runs on every pull request with `permissions: contents: read`, no `pull_request_target` and no `secrets`, and cancels previous runs of the same pull request through `concurrency`. A single job on `ubuntu-latest` runs these blocking checks, each as its own step so any failure fails the job:

1. `pnpm install --frozen-lockfile` with the pnpm store cached by `actions/setup-node`.
2. `pnpm biome ci`.
3. `pnpm tsc --noEmit`.
4. `pnpm vitest run --coverage`.
5. `pnpm playwright test --project=a11y --project=keyboard` on the runner after installing Chromium with `pnpm exec playwright install --with-deps chromium`, then `pnpm playwright:visual:docker`, which runs the `visual` project inside the pinned image so the goldens match the fonts the image ships.
6. `pnpm storybook build`.
7. `pnpm next build`.

Reproduce the Playwright checks locally with `pnpm playwright test --project=a11y --project=keyboard` and `pnpm playwright:visual:docker`; each run builds and serves the Storybook static output and the web app itself. Only the visual project needs Docker.

## Tokens

`@vtm/tokens` ships two stylesheets:

- `@vtm/tokens/tokens.css` is a literal copy of `preset/tokens.css` from the archive repository `valencia-toastmasters-design-system`: brand layer, semantic `:root` and `.dark` layers, its own `@theme inline` bridge and the `@layer base` rules. Copy it again instead of editing it, and check it with `diff packages/tokens/tokens.css ../valencia-toastmasters-design-system/preset/tokens.css`.
- `@vtm/tokens/theme.css` is an `@theme inline` block with the color, radius and font mappings (`--color-*`, `--radius-*`, `--font-*`), kept by hand from `tokens.css`. A token added to `tokens.css` needs its mapping line there.

An app imports them through the package name:

```css
@import "@vtm/tokens/tokens.css";
@import "@vtm/tokens/theme.css";
```

`tokens.css` already carries a Tailwind import and its own bridge, so loading both repeats the color, radius and font mappings; Tailwind v4 merges identical `@theme inline` declarations. `biome.json` sets `css.parser.tailwindDirectives` so Biome parses `@theme`, `@custom-variant` and `@apply`. The provenance, the reason for the literal copy and the duplication are in `docs/adr/0004-procedencia-tokens.md`.

## Githook pre-commit

The repository ships a versioned pre-commit hook in `.githooks/pre-commit`. In a git work tree the root `prepare` script runs `git config core.hooksPath .githooks` on `pnpm install`, so a fresh clone wires the hook without extra setup. To wire it by hand:

```bash
git config core.hooksPath .githooks
```

pnpm only runs `prepare` when `pnpm install` actually changes the workspace, so an existing checkout that reports "Already up to date" may still need the command above.

Outside a git work tree (a tarball, a Docker build context, a CI step before checkout) the `prepare` script skips the wiring, prints `[prepare] pre-commit hook not wired: not inside a git work tree` and exits 0, so an install there succeeds without a hook.

The hook checks first that every tracked file matches its staged copy, then runs three steps in order and stops at the first failure, printing the step and the files that broke it. When `git diff --name-only` lists a tracked file, the hook prints the paths and fails at step `preflight` without running any step, so the checks never validate content the commit does not carry.

1. `pnpm exec biome check --staged` checks formatting and lint on the files selected by the git index. It reports and fails; it never rewrites files. Biome takes the paths from the index but reads their current on-disk content, so an edit made after staging is what gets checked; only files that were never staged stay out of this step.
2. `pnpm tsc --noEmit` typechecks the whole workspace from the working tree, because a type error can cross package boundaries.
3. `pnpm vitest run --typecheck` runs the unit and type tests from the working tree.

Steps 2 and 3 read the whole working tree; the `preflight` check is what makes that equal to the commit for every tracked file, so a fix counts only once it is staged. `git add` fixes the mismatch; `git stash --keep-index` keeps the staged part and stashes the rest (a plain `git stash` removes the staged changes too). Two cases stay outside the guarantee: untracked files, which `tsc` and `vitest` read and the hook does not refuse, and tracked files marked `assume-unchanged` or `skip-worktree`, which `git diff` skips. If `git diff` itself fails, the hook fails at `preflight` with the git error instead of assuming the tree is clean. The reasoning and the rejected alternatives are in `docs/adr/0002-pre-commit-scope.md`.

Every step prints its own duration when it finishes, so a slow commit shows which step paid for it: each passing step adds a `[pre-commit] 2/3 tsc done in 0.42s` line, and the failure line carries the duration of the step that broke: `[pre-commit] FAILED at step 2/3 tsc after 0.42s.`

A commit that only changes `.githooks/pre-commit` cannot pass step 1 as written. Biome has no parser for an extensionless shell script, so `biome check --staged` gets a path it ignores and exits 1 with "No files were processed in the specified paths". Either stage a file Biome handles (a markdown doc counts), or run the three commands by hand and commit with `git commit --no-verify`.

Playwright, Lighthouse and Docker stay in CI: they need browsers and containers, they take minutes, and the hook has to stay fast enough to run on every commit.

## Layout

- `packages/tokens`: design tokens (`@vtm/tokens`).
- `packages/ui`: UI components (`@vtm/ui`).
- `apps/storybook`: local Storybook with the Next.js Vite framework, addon-a11y and addon-docs; stories live in `packages/ui/src`.
- `apps/web`: Next.js App Router site.

Packages are workspace-internal only; nothing is published to npm. See `docs/adr/0001-estructura-monorepo.md`.
