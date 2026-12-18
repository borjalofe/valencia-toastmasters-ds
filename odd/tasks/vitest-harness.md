# Vitest harness in packages/ui with jsdom, Testing Library, MSW and typecheck project

Tracker: borjalofe/valencia-toastmasters-ds issue #6 ([UPDATE] M1-06). Branch: `issue/6-vitest-harness`.
Spec source: the issue body is canonical; `## Specs` quotes its observable strings verbatim.

## Specs

- S1: `packages/ui/vitest.config.ts` with two projects: `unit` (environment `jsdom`, `setupFiles`, `coverage.provider: "v8"`, `coverage.reporter: ["text", "lcov"]`) and `typecheck` (`typecheck.include: ["src/**/*.test-d.ts"]`).
- S2: dependencies in `packages/ui`: `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `vitest-axe`, `msw` and `@vitest/coverage-v8`.
- S3: `packages/ui/src/test/setup.ts` with `afterEach(() => cleanup())`, jest-dom matchers and `vitest-axe` matchers, `failOnConsole: true` and `mswServer.listen({ onUnhandledRequest: "error" })`.
- S4: `packages/ui/src/test/msw-server.ts` and `packages/ui/src/test/msw-handlers.ts` with the base handlers.
- S5: type tests `*.test-d.ts` migrated from the archive repo (`~/Pro/mygit/valencia-toastmasters-design-system`, archived).
- S6: acceptance 1 - `pnpm vitest run` in `packages/ui` runs the `unit` and `typecheck` projects, both visible in the output.
- S7: acceptance 2 - a test that calls `console.error` fails because of `failOnConsole`.
- S8: acceptance 3 - a test that does `fetch("/api/x")` fails without a handler; with a handler it passes.
- S9: acceptance 4 - `expect(await axe(container)).toHaveNoViolations()` and `toBeInTheDocument` compile without additional setup.
- S10: acceptance 5 - `pnpm vitest run --coverage` reports coverage and generates the `lcov` report.
- S11: documentation - `packages/ui/README.md` with `pnpm vitest run`, `--coverage` and `--typecheck`; root `README.md` updates the tests section with the harness and the type tests.
- S12: validation - `pnpm vitest run` exit 0 and `pnpm tsc --noEmit` exit 0.

Exclusions: Playwright and its projects (Playwright issue of this milestone). Component tests: each component issue brings its own. `failOnConsole` is never silenced.

## Tasks

- T1 (S1-S5): vitest config with the two projects, deps, setup, msw server and handlers, migrated type tests.
- T2 (S6-S10): verify the five observable acceptance behaviors and the two validation commands.
- T3 (S11): `packages/ui/README.md` and root README tests section.

## Log

- L1: user request verbatim: "implementa #3"
- L2: issue #3 declares "Depende de: M1-02, M1-06"; M1-06 (issue #6) was open and `pnpm vitest run --typecheck` exits 1 with no tests, so the #3 hook could never reach exit 0. User chose option 1: implement #6 first and then #3.
- L3: branch `issue/6-vitest-harness` created from `main` (f2ce8e7, PR #99 merged). Trace declared for issue 6.
