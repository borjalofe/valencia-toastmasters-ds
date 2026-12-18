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

## Layout

- `packages/tokens`: design tokens (`@vtm/tokens`).
- `packages/ui`: UI components (`@vtm/ui`).
- `apps/storybook`: component documentation (Storybook arrives in M1-07).
- `apps/web`: Next.js App Router site.

Packages are workspace-internal only; nothing is published to npm. See `docs/adr/0001-estructura-monorepo.md`.
