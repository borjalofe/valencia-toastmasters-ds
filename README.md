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

Typecheck the whole workspace:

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
