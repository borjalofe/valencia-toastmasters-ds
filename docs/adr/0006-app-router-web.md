# ADR 0006: Next.js App Router web app consuming workspaces

- Status: accepted
- Date: 2026-12-20

## Context

`apps/web` is the marketing and smoke-test target for the design system. It has to render the design system components, load the Tailwind v4 pipeline and tokens, and give Playwright a built route on `/`. The issue that requested this ADR named `0003`, but `0003-storybook-local.md` already occupies that number.

## Decision

- `apps/web` uses the Next.js App Router: `app/layout.tsx` owns the document shell (`h1` and a `Button` imported from `@vtm/ui`), `app/page.tsx` renders the `/` smoke route, and `app/globals.css` imports Tailwind v4 plus the `@vtm/tokens` stylesheets. `postcss.config.mjs` loads `@tailwindcss/postcss`.
- `apps/web` consumes `@vtm/tokens` and `@vtm/ui` with the pnpm `workspace:*` protocol, never through npm versions. `next.config.ts` sets `transpilePackages` for both packages so the workspace TypeScript sources compile inside Next.js.
- The web app depends on the design system packages, never the reverse.

## Rejected alternatives

- **Pages Router.** Older model; the App Router is the default in Next.js 15 and does not need a migration later.
- **Consuming the design system from npm.** Contradicts the workspace-internal distribution boundary in ADR 0001; publishing `@vtm/tokens` and `@vtm/ui` would slow every change and require releases.
- **Importing deep file paths from `packages/ui`.** Bypasses the package exports and breaks once the packages have a real boundary; the package name plus `workspace:*` keeps imports honest.
