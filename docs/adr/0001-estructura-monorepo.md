# ADR 0001: Monorepo with pnpm workspaces

- Status: accepted
- Date: 2026-12-18

## Context

The design system ships tokens, a component library, a documentation site (Storybook) and a marketing site (Next.js). These parts share types constantly and change together in the same pull requests. Splitting them across repositories forces lockstep releases, duplicated tooling and cross-repo pull requests for every token rename.

## Decision

Keep every package in one repository managed by pnpm workspaces:

- `pnpm-workspace.yaml` lists exactly `packages/*` and `apps/*`.
- `packages/tokens` holds the design tokens (`@vtm/tokens`).
- `packages/ui` holds the component library (`@vtm/ui`) and consumes `@vtm/tokens` with `workspace:*`.
- `apps/storybook` documents the components.
- `apps/web` is the Next.js App Router site and consumes `@vtm/ui` and `@vtm/tokens` with `workspace:*`.

A shared `tsconfig.base.json` enables `strict` and maps the `@vtm/tokens` and `@vtm/ui` aliases to package sources so the whole repository typechecks from the root with `tsc --noEmit`.

## Formatting and linting

Biome (version 2.6.11) formats and lints the whole repository from the root `biome.json`. The formatter uses spaces with an indent width of 2, a line width of 100, double quotes and always adds semicolons. The linter enables Biome's recommended rules and loads two GritQL plugin packages declared in the root `devDependencies`: `biome-security` (its recommended preset) and `biome-quality` (its individual rules). Story files under `packages/ui/src/components/*.stories.tsx` relax the unused-variable check for Storybook `args`, and test files disable `noExplicitAny` for fixtures. Playwright snapshot files (`tests/playwright/__snapshots__/**/*.yml` and `*.png`), `storybook-static`, `.next` and `pnpm-lock.yaml` are excluded from checks.

## Distribution boundary

The packages are workspace-internal only. Nothing is published to npm, no package is consumed outside this repository, and every `package.json` is `private`. Changing that boundary requires a new ADR.

## Rejected alternatives

- **Separate repositories.** Guarantees independent release cycles, but every change crossing tokens, components and apps becomes a chain of coordinated pull requests and version bumps. The design system is too small and too coupled to pay that cost now.
- **npm workspaces.** Works, but pnpm gives stricter dependency resolution, faster installs through a content-addressed store and native `workspace:*` protocol support. The team already standardizes on pnpm.
- **Husky.** Discarded. A versioned `.githooks/pre-commit` wired by the root `prepare` script with `git config core.hooksPath .githooks` gives the same behavior with no extra dependency, no `node_modules` install step inside the hook and no generated hook files. The hook keeps Biome on the staged files only, then runs the root `tsc --noEmit` and `vitest run --typecheck`.
