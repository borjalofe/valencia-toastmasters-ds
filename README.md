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

Run the test suite:

```bash
pnpm test
```

Root `pnpm test` runs the Vitest projects defined in `packages/ui/vitest.config.ts` through the root `vitest.config.ts`. The `unit` project uses jsdom with Testing Library, jest-dom, user-event, vitest-axe and MSW; the `typecheck` project runs the `*.test-d.ts` type tests.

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

Build the web app:

```bash
pnpm --filter web build
```

## Githook pre-commit

The repository ships a versioned pre-commit hook in `.githooks/pre-commit`. The root `prepare` script runs `git config core.hooksPath .githooks` on `pnpm install`, so a fresh clone wires the hook without extra setup. To wire it by hand:

```bash
git config core.hooksPath .githooks
```

pnpm only runs `prepare` when `pnpm install` actually changes the workspace, so an existing checkout that reports "Already up to date" may still need the command above.

The hook runs three steps in order and stops at the first failure, printing the step and the files that broke it:

1. `pnpm exec biome check --staged` checks formatting and lint on the files in the git index. It reports and fails; it never rewrites files, and unstaged changes are not analyzed by this step.
2. `pnpm tsc --noEmit` typechecks the whole workspace from the working tree, because a type error can cross package boundaries.
3. `pnpm vitest run --typecheck` runs the unit and type tests from the working tree.

Steps 2 and 3 read the working tree, not the index, so an unstaged edit with a type error or a failing test still stops the hook and shows up in its output.

Playwright, Lighthouse and Docker stay in CI: they need browsers and containers, they take minutes, and the hook has to stay fast enough to run on every commit.

## Layout

- `packages/tokens`: design tokens (`@vtm/tokens`).
- `packages/ui`: UI components (`@vtm/ui`).
- `apps/storybook`: component documentation (Storybook arrives in M1-07).
- `apps/web`: Next.js App Router site.

Packages are workspace-internal only; nothing is published to npm. See `docs/adr/0001-estructura-monorepo.md`.
