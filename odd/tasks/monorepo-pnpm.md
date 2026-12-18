# Monorepo pnpm + CI desde el primer work unit

Tracker: borjalofe/valencia-toastmasters-ds issue #1 ([UPDATE] M1-01). Branch: `issue/1-monorepo-pnpm`.
Spec source: the issue body is canonical; `## Specs` quotes its observable strings verbatim.

## Specs

- S1: `pnpm-workspace.yaml` declares exactly `packages/*` and `apps/*`.
- S2: `tsconfig.base.json` with `strict`, alias `@vtm/tokens` and `@vtm/ui`.
- S3: root `package.json` with scripts `biome`, `typecheck`, `test` and `storybook`.
- S4: `.gitignore` with `node_modules`, `.next`, `storybook-static` and `playwright-report`.
- S5: four `package.json`: `@vtm/tokens`, `@vtm/ui`, `apps/storybook`, `apps/web` (Next.js App Router) consuming `workspace:*`.
- S6: `docs/adr/0001-estructura-monorepo.md` with the decision, discarded alternatives (repos separados, npm workspaces) and internal-workspace-only distribution.
- S7: `.github/workflows/ci.yml` with `on: pull_request` against `main` and Node 22: `pnpm install --frozen-lockfile`, `pnpm biome ci .`, `pnpm tsc --noEmit` and `pnpm vitest run --passWithNoTests`.
- S8: `README.md` with `pnpm install`, `pnpm storybook` and `pnpm test`.
- S9: `pnpm install --frozen-lockfile` exits 0 and `pnpm -r list --depth -1` lists the four workspaces.
- S10: `pnpm --filter web build` exits 0; `pnpm tsc --noEmit` exits 0; `pnpm vitest run --passWithNoTests` exits 0.

Exclusions: Biome rules (M1-02), githook (M1-03), tokens (M1-04), Vitest harness (M1-06), Storybook (M1-07), Playwright.

## Tasks

- T1 (S1-S6, S8): scaffold pnpm workspaces, tsconfig base, root scripts, gitignore, four package.json with a minimal Next App Router app, ADR 0001 and README.
- T2 (S7): CI workflow on pull_request against main with Node 22 and the four steps.

## Log

- L1: user request verbatim: "implementa #1"
- L2: repo had no commits; branch `issue/1-monorepo-pnpm` created from unborn main; trace declared at /home/borjalofe/.gentle-shell/agent/trace/637402090a5cee25.json.
- L3: pnpm's `packages/*` glob matches only direct children, so `packages/@vtm/tokens` was not discovered as a workspace. Decision: keep `pnpm-workspace.yaml` exactly `packages/*` and `apps/*` (S1) and place the libraries at `packages/tokens` and `packages/ui`, keeping the names `@vtm/tokens` and `@vtm/ui` (S5 fixes names, not directories). No change to the issue text.
- L4: `pnpm biome ci .` failed without config and scanned `.next`. Added a minimal `biome.json` with only VCS gitignore integration and build-output excludes (no rule or formatter settings; M1-02 owns the rules) and formatted with Biome defaults. Recorded on the issue as a comment.
- L5: verified exit 0: `pnpm install --frozen-lockfile`, `pnpm -r list --depth -1` (5 projects: root, @vtm/storybook, web, @vtm/tokens, @vtm/ui), `pnpm tsc --noEmit`, `pnpm vitest run --passWithNoTests`, `pnpm biome ci .`, `pnpm --filter web build`.
