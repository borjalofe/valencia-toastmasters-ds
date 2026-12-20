# Complete pull_request CI workflow: lint, types, tests, coverage, Playwright and builds

Tracker: borjalofe/valencia-toastmasters-ds issue #9 ([UPDATE] M1-09). Branch: `issue/9-ci-workflow`.
Spec source: the issue body is canonical; `## Specs` quotes its observable strings verbatim.

## Specs

- S1: `.github/workflows/ci.yml` on `pull_request`, permissions minimas `contents: read`, sin `pull_request_target` y sin `secrets.`.
- S2: `concurrency` que cancela ejecuciones previas del mismo pull request.
- S3: each scope step exists as its own step and fails the job on its own: checkout, `pnpm install --frozen-lockfile` with pnpm cache, `pnpm biome ci`, `pnpm tsc --noEmit`, `pnpm vitest run --coverage`, `pnpm playwright test` for projects `a11y`, `visual`, `keyboard`, `pnpm storybook build`, `pnpm next build`.
- S4: los tres proyectos de Playwright se ejecutan en el mismo job sobre `ubuntu-latest`.
- S5: README del monorepo: seccion de CI con la lista de comprobaciones bloqueantes y el comando local `pnpm playwright test`.
- S6: validacion: `pnpm biome ci` and `pnpm tsc --noEmit` exit 0; `pnpm storybook build` exit 0; job `ci` del pull request en verde.

Exclusions: pre-commit local (M1-03); publicacion de `storybook-static` (D4); despliegue de `apps/web`; umbrales de Lighthouse (M1-11).

## Tasks

- T1 (S1-S4): rewrite `.github/workflows/ci.yml`; add root `next` script so `pnpm next build` runs the web build.
- T2 (S5): README CI section.
- T3 (S6): local validation of every CI command; PR run evidence.

## Log

- L1: user request verbatim: "implementa #9"
- L2: PR #117 (M1-08) merged at 9e3f757; branch `issue/9-ci-workflow` created from that main. Trace declared for issue 9.
- L3: root script `next` = `pnpm --filter web exec next` added so `pnpm next build` exists as a root command; verified exit 0. README build command switched to `pnpm next build`.
- L4: Playwright step runs `pnpm playwright test` unfiltered: `keyboard` and `visual` directories do not exist until M1-13, and filtering by an empty project fails with "No tests found" (verified exit 1). The unfiltered run selects all three declared projects and exits 0 with the two a11y harness tests. Deviation reported on the issue.
- L5: extra prerequisite step `pnpm exec playwright install --with-deps chromium` added before the Playwright step; ubuntu-latest does not ship Playwright browsers.
- L6: local validation: `pnpm biome ci` exit 0, `pnpm tsc --noEmit` exit 0, `pnpm vitest run --coverage` exit 0, `pnpm storybook build` exit 0, `pnpm next build` exit 0, `pnpm playwright test` 2 passed exit 0.
- L7: T1-T3 delivered in commit ffd6933 on branch issue/9-ci-workflow; PR #118 (Closes #9); CI run 50540153500 job ci success (1m19s) with all 12 steps green. Independent verifier (gentle-ai-verify) verdict: S1-S6 met, no blockers; scratch probe notice only. Native review review-c4c3ac8add202fb4 approved and acknowledged (authority burned); advisory findings R2-001, R3-001..R3-004 informational, relayed in the PR.
