# Next.js App Router web app with Tailwind v4 and a smoke route

Tracker: borjalofe/valencia-toastmasters-ds issue #10 ([UPDATE] M1-10). Branch: `issue/10-web-app-router`.
Spec source: the issue body is canonical; `## Specs` quotes its observable strings verbatim.

## Specs

- S1: `apps/web/package.json` declares `workspace:*` toward `packages/tokens` and `packages/ui`, and scripts `pnpm --filter web dev`, `build` and `start`.
- S2: `apps/web/` uses Next.js App Router and Tailwind v4: `apps/web/app/globals.css` contains `@import "tailwindcss"`, `apps/web/next.config.ts` exists.
- S3: `apps/web/app/layout.tsx` imports a `<Button>` from `packages/ui` and renders it on the page, next to an `h1`.
- S4: route `/` in `apps/web/app/page.tsx` responds 200 and contains a visible `h1` and an accessible `<button>`.
- S5: `pnpm next build` exits 0 with `/` listed as static; `pnpm tsc --noEmit` and `pnpm biome ci` exit 0.
- S6: README section for `apps/web` with the three scripts and the local URL `http://localhost:3000`.
- S7: `docs/adr/0003-app-router-web.md` with the App Router and workspace consumption decision (never npm).

Exclusions: templates and example pages (M10); new tokens (M1-02); Lighthouse thresholds on `/` (M1-11); reference component styles (M1-13).

## Tasks

- T1 (S1-S2): Tailwind v4 setup in `apps/web` (`tailwindcss` and `@tailwindcss/postcss` devDependencies, `postcss.config.mjs`, `app/globals.css`, `next.config.ts` replacing `next.config.mjs`).
- T2 (S3-S4): minimal `Button` export in `packages/ui`, `layout.tsx` with `h1` and `Button`, smoke `page.tsx`, Playwright harness assertions and updated ARIA golden.
- T3 (S5): validation commands and `pnpm playwright test` green.
- T4 (S6-S7): README `apps/web` section and ADR.

## Log

- L1: user request verbatim: "implementa #10"
- L2: PR #118 (M1-09) merged at a4a3066; branch `issue/10-web-app-router` created from that main. Trace declared for issue 10.
- L3: `docs/adr/0003-app-router-web.md` requested by the issue is taken by `0003-storybook-local.md`; the ADR is written as `docs/adr/0006-app-router-web.md` (deviation).
- L4: `packages/ui` had no `Button`; a minimal placeholder component is added in `packages/ui/src/button.tsx` and exported from `packages/ui/src/index.ts`. M1-13 owns the full reference `Button` in `packages/ui/src/components/button.tsx`.
