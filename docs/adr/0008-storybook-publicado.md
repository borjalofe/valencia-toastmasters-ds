# ADR 0008: Storybook is published to Netlify on every release

- Status: accepted
- Date: 2026-12-27
- Supersedes: `docs/adr/0003-storybook-local.md`
- Amended by: `docs/adr/0009-netlify-cli-por-dlx.md` (the devDependency paragraph)

## Context

ADR 0003 kept Storybook local and stated that hosting it, in any host or as a per
pull request preview, needed a new decision replacing it. Issue #156 asks for a
catalog reviewers can open without running `pnpm storybook` on their machines, and it
fixes three limits: the catalog is for internal review, it is published only from a
release on `main`, and `@vtm/ui` and `@vtm/tokens` stay in the repository instead of
going to npmjs or any other registry.

## Decision

The static build in `apps/storybook/storybook-static` is published to the Netlify
project `valencia-toastmasters-ds` by `.github/workflows/deploy-storybook.yml`, which
runs on `release: types: [published]` only. The workflow checks out
`github.event.release.tag_name`, installs at the repository root with
`pnpm install --frozen-lockfile`, runs `pnpm storybook build` and uploads the result
with `netlify deploy --prod --dir=apps/storybook/storybook-static`, authenticating with
`NETLIFY_SITE_ID` and `NETLIFY_AUTH_TOKEN` from repository secrets. Installing at the
root is required: `apps/storybook` depends on `@vtm/tokens` and `@vtm/ui` through
`workspace:*`, so an install inside the app cannot resolve them.

`netlify-cli ^23.11.0` is a devDependency of the root workspace, not a `dlx` or global
install, so the CLI that publishes is the version in `pnpm-lock.yaml`. Releases from
23.11.0 on support skew protection, which keeps a visitor holding an open catalog tab
from requesting assets the new deploy removed.

The project has no Git link and no continuous deployment: a push or merge to `main`
publishes nothing, and only a published release does. The site stays private in
Netlify, which is the internal review boundary: on credit-based Free plans a private
project is visible to the team owner only, inviting more reviewers needs a Pro plan,
and shared-password protection is a Pro feature as well.

The workflow uploads prebuilt files; it never builds on Netlify. `netlify deploy
--prod` replaces the whole deploy atomically, so a half-uploaded catalog is never
served.

## Rejected alternatives

- A Netlify build hook called from a GitHub workflow: cheaper in secrets but the hook
  builds the tip of `main` instead of the release tag, and moves the build from the
  repository workflow to Netlify, leaving two places that decide what a deploy is.
- Connecting the Netlify project to the GitHub repository: Netlify then deploys
  production on every push to the production branch and offers Deploy Previews on pull
  requests, which contradicts publishing only on releases.
- Deploy Previews per pull request: out of scope for an internal review catalog, and on
  Free plans a preview is public.
- Publishing `@vtm/ui` and `@vtm/tokens` to npmjs: the issue keeps the library inside
  the repository; the catalog is the only artifact that leaves it.
- Uploading the static build to the LucusHost cPanel account over SFTP: it was the
  earlier target and needs an FTP user, an AutoSSL certificate and an upload script that
  does not exist, while Netlify gives atomic deploys and managed TLS.
- A `workflow_dispatch` trigger next to the release event: one more way into
  production that no reviewer asked for.

## Consequences

- A published release deploys the catalog; merging to `main` does not.
- The workflow needs `NETLIFY_SITE_ID` and `NETLIFY_AUTH_TOKEN`. Until both secrets
  exist the job fails, and the deploy stays unverified rather than assumed.
- CI is untouched: it still runs `pnpm storybook build` on every pull request to prove
  the configuration compiles, and adds no secret.
- `apps/storybook/.netlify/` holds the CLI link state written by a local
  `netlify deploy`, so it is gitignored and never committed.
- The custom domain `ds.valenciatoastmasters.club` is outside this decision; adding it
  needs a `CNAME` to the Netlify project and the certificate Netlify issues for it.
