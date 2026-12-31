# ADR 0009: netlify-cli runs through pnpm dlx instead of a workspace devDependency

- Status: accepted
- Date: 2026-12-31
- Amends: `docs/adr/0008-storybook-publicado.md` (the devDependency paragraph)

## Context

ADR 0008 added `netlify-cli` as a root devDependency so the release workflow publishes
the catalog with the version in `pnpm-lock.yaml`. The production dependency tree is
clean (`pnpm audit --prod` reports no known vulnerabilities), but the full tree reports
99 advisories (6 low, 38 moderate, 53 high, 2 critical) and every one of them enters
through that devDependency and its 800 transitively installed packages. Issue #160 asks
to remove it without changing what the release publishes.

## Decision

`netlify-cli` leaves the workspace. The release workflow and the local bootstrap run a
pinned CLI through `pnpm dlx`:

```bash
pnpm --package=netlify-cli@23.15.1 dlx netlify deploy --prod --dir=apps/storybook/storybook-static
```

The `--package` form is required: `netlify-cli` publishes two binaries, `ntl` and
`netlify`, so `pnpm dlx netlify-cli@23.15.1` stops with
`ERR_PNPM_DLX_MULTIPLE_BINS` instead of choosing one.

`pnpm-workspace.yaml` drops the `netlify-cli: false` entry from `allowBuilds`, because no
package in the workspace installs it any more. The version is pinned in the workflow
command, next to the other values the release uses, and `docs/storybook.md` states the
invocation for the local bootstrap. The rest of the workflow is unchanged: same trigger,
same checkout of the release tag, same `pnpm install --frozen-lockfile`, same
`pnpm storybook build`, same deploy arguments.

## Rejected alternatives

- Keeping `netlify-cli` as a devDependency and accepting the advisories: they never reach
  a consumer of `@vtm/ui` or `@vtm/tokens`, but they stay in the audit report that every
  developer reads, and the entry adds 801 packages to the install for one command.
- A global install in the workflow: it drops the version pin, so two releases could
  publish with different CLIs, and the skew protection ADR 0008 relies on would depend on
  whatever the runner image installed.
- `npx netlify-cli@23.15.1`: it works, but the repository already runs pnpm and `pnpm dlx`
  reuses the same registry and lockfile-free resolution path without adding a second
  package manager to the job.

## Consequences

- The full-tree audit drops from 99 advisories to 3 moderate ones, all in `minimatch`
  under `apps/storybook > shadcn > ts-morph` and development only; nothing high or
  critical remains. The lockfile shrinks by about 8000 lines.
- The release job downloads the CLI on every run, which adds a few seconds and needs the
  npm registry to be reachable during a release; a failed download fails the job before
  the deploy step, so no partial publish happens.
- Upgrading the CLI is a one-line edit in `.github/workflows/deploy-storybook.yml` and
  `docs/storybook.md`; the two pins have to move together.
