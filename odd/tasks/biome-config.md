# biome.json with formatter, linter and the biome-security / biome-quality plugins

Tracker: borjalofe/valencia-toastmasters-ds issue #2 ([UPDATE] M1-02). Branch: `issue/2-biome-config`.
Spec source: the issue body is canonical; `## Specs` quotes its observable strings verbatim.

## Specs

- S1: root `biome.json` formatter with `indentStyle: "space"`, `indentWidth: 2`, `lineWidth: 100`, `quoteStyle: "double"`, `semicolons: "always"`.
- S2: linter with recommended rules.
- S3: `plugins` loading the plugins of npm packages `biome-security` and `biome-quality` from `node_modules`, declared in root `devDependencies`.
- S4: overrides: `packages/ui/src/components/*.stories.tsx` relaxes `noUnusedVariables` for the `args`; `**/*.test.ts` and `**/*.test.tsx` disable `noExplicitAny` in the fixtures.
- S5: `files.includes` excludes `tests/playwright/__snapshots__/**/*.yml`, `tests/playwright/__snapshots__/**/*.png`, `storybook-static`, `.next` and `pnpm-lock.yaml`.
- S6: root scripts `biome` = `biome check .` and `biome ci` = `biome ci .`.
- S7: a story with control `args` unused in the body passes the linter.
- S8: a `.ts` with single quotes and 120 columns fails `pnpm biome ci .` with exit 1; corrected, it passes with exit 0.
- S9: both plugins declared in `biome.json` and in root `devDependencies`.
- S10: `.yml` and `.png` under `tests/playwright/__snapshots__/` do not appear in the `pnpm biome check .` output.
- S11: `docs/adr/0001-estructura-monorepo.md` notes the formatting rules and the two plugins; `README.md` adds `pnpm biome check .`.

Exclusions: git hook `pre-commit` (M1-03), Vitest setup (M1-06). No reformatting of files outside the configured patterns.

## Tasks

- T1 (S1-S6, S9): install `biome-security` and `biome-quality` as root devDependencies, wire `biome.json` (formatter, linter, plugins, overrides, excludes) and the root `biome`/`biome ci` scripts; reformat the repository with the configured defaults.
- T2 (S11): ADR note and README command.
- T3 (S7, S8, S10): verify the three observable behaviors with temporary fixtures, the `pnpm biome ci .` failure and the exclusion output.

## Log

- L1: user request verbatim: "implementa #2"
- L2: issue #1 merged (PR #98); branch `issue/2-biome-config` created from updated `main` (c6ee357). Trace declared with issue 2 and this branch.
- L3: S6 script value deviation: with root script `biome` = `biome check .`, pnpm 11 appends the CLI args, so `pnpm biome check .` ran `biome check . check .` and failed with exit 1 (verified). Script `biome` is the pass-through `biome`, so `pnpm biome check .` and `pnpm biome ci .` both run as the acceptance requires; script `biome ci` = `biome ci .` is kept. Reported as a comment on the issue.
- L4: verified exit 0: `pnpm biome check .` (21 files, 1 biome-quality warning), `pnpm biome ci .` (21 files), `pnpm tsc --noEmit`. Probes: single quotes plus a 120-column line in `packages/ui/src/probe-acceptance.ts` made `pnpm biome ci .` exit 1; a story with unused `args` passed lint; `tests/playwright/__snapshots__/probe.yml` did not appear in verbose output. Probes deleted afterwards.
