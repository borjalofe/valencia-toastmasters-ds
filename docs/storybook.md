# Storybook and the control contract

Storybook lives in `apps/storybook`: `pnpm storybook` serves
http://localhost:6006 and `pnpm storybook build` writes the static build in
`apps/storybook/storybook-static` (gitignored). CI builds it to prove the configuration
compiles, and a published release deploys it to Netlify as the internal review
catalog; the decision is in `docs/adr/0008-storybook-publicado.md`.

The stories it shows live in `packages/ui/src/**/*.stories.@(ts|tsx)`. The Storybook
app adds `apps/storybook/stories/smoke.stories.tsx` and the reviewer guide
`apps/storybook/src/GuiaDeRevisores.mdx`.

`apps/storybook/.storybook/preview.css` is the only stylesheet the preview imports:
`@import "tailwindcss"`, `@vtm/tokens/tokens.css` and `@vtm/tokens/theme.css`, plus
`@source` entries for `packages/ui/src`, `../stories` and `../src`. Without it the
component utilities never reach the canvas and every story renders unstyled.

`preview.tsx` wraps every story in `<main>` inside a container with
`data-theme="light"` or `data-theme="dark"` and adds the `dark` class for the dark
choice, so one story can be reviewed in both themes from the `Tema` toolbar. The
Accessibility panel runs axe-core with the `wcag2a`, `wcag2aa`, `wcag21a` and
`wcag21aa` tags and is configured to fail the story on a violation.

## Automated checks

CI enforces the contract against the static build, never against the dev server:

- `pnpm playwright test --project=a11y --project=keyboard` runs on the runner.
  `tests/playwright/a11y/*.spec.ts` checks axe and the ARIA snapshot of each story;
  `tests/playwright/keyboard/*.spec.ts` walks the Tab order. The a11y spec waits for
  the addon's own axe run before calling `checkA11y`, because the addon injects
  axe-core 4.14.1 and `@axe-core/playwright` injects 4.10.1, and the overlap makes
  axe fail with an unknown-rule result.
- `pnpm playwright:visual:docker` runs the `visual` project inside
  `mcr.microsoft.com/playwright:v1.66.1-noble`. Goldens are font-dependent and only
  stable in that image: the button measures 100 px there, 108 px on the host and
  111 px on the runner with `maxDiffPixelRatio: 0`. Regenerate them with
  `pnpm playwright:visual:docker --update-snapshots` and never on the host. The
  image ships Node 26.15.1, but the script still builds the static Storybook on
  the host and the container only serves it, so the golden run does not depend on
  the Node version inside the image.
- `tests/playwright/a11y/lighthouse.spec.ts` holds the six Lighthouse thresholds
  (`tests/playwright/utils/lighthouse.ts`) for the Storybook canvas and `apps/web`.

The reviewer guide page `apps/storybook/src/GuiaDeRevisores.mdx` explains the
contract below inside Storybook, and `docs/components.md` tracks which components
already have a story and the checks that go with it.

## Published catalog

`.github/workflows/deploy-storybook.yml` publishes the catalog on
`release: types: [published]` and on nothing else: a merge to `main` deploys nothing.
The job checks out the release tag, runs `pnpm install --frozen-lockfile` at the
repository root, runs `pnpm storybook build` and uploads
`apps/storybook/storybook-static` with `pnpm --package=netlify-cli@23.15.1 dlx netlify deploy --prod`. The
install has to run at the root because `apps/storybook` pulls `@vtm/tokens` and `@vtm/ui`
through `workspace:*`.

The job reads two repository secrets: `NETLIFY_SITE_ID`, the App ID of the Netlify
project, and `NETLIFY_AUTH_TOKEN`, a personal access token from Netlify. Both live in
GitHub secrets and never in the repository; the Netlify project is not linked to Git.
The site stays private in Netlify, and `@vtm/ui` and `@vtm/tokens` are not published to
any registry.

The CLI is not a workspace dependency: the workflow and the local bootstrap both run the
pinned `netlify-cli@23.15.1` through `pnpm dlx`, so its transitive advisories stay out of
the repository install (ADR 0009).

A step named `Check the Netlify values` runs before the install and the build: when either
value is empty the job fails in that step with the `::error::` annotation `Missing
repository actions values: <name>. Set them in the repository actions settings; the catalog
is not deployed without them.`, naming the missing value, so `Deploy to Netlify` never
reaches the CLI with an empty `--site`.

The project is created once from a machine, not from CI:

```bash
pnpm install --frozen-lockfile
pnpm storybook build
pnpm --package=netlify-cli@23.15.1 dlx netlify deploy --dir=apps/storybook/storybook-static
```

The first run asks for `netlify login`, offers to create a new site and writes the link
state to `apps/storybook/.netlify/`, which is gitignored. After that, publishing happens
only through the release workflow.

## Control contract

This contract is for the people who review a component in Storybook without reading
its source. It applies to every story under `packages/ui/src`, and a review of a new
story checks it.

Every story exposes its props in the Controls panel. Each prop needs two things:

1. a description, written for a reviewer and not for the compiler: what the prop
   changes on screen, when to use it, and what happens when it is omitted;
2. a control type from the list below, chosen so the reviewer can try the real
   values of the prop without typing code.

### Allowed control types

| Control type   | Use it for                                                                     | Reviewer sees                                      |
| -------------- | ------------------------------------------------------------------------------ | -------------------------------------------------- |
| `boolean`      | A prop that turns something on or off, such as a disabled or full-width button | A checkbox                                         |
| `select`       | A prop with a closed list of values, such as a variant, size or tone           | A dropdown with the allowed labels                 |
| `inline-radio` | The same closed list when three or fewer choices exist                         | Inline buttons, so every option is visible at once |
| `text`         | A short free string, such as a label, title or placeholder                     | A text field                                       |
| `number`       | A numeric prop with a known unit or step, such as a column count               | A numeric field with minimum, maximum and step     |
| `range`        | A bounded numeric prop where the effect is visual, such as a progress value    | A slider                                           |
| `color`        | A prop that takes a color value                                                | A color picker                                     |
| `date`         | A prop that takes a calendar date                                              | A date picker                                      |

`object`, `array` and any prop without an explicit `control` are not allowed in a
story: a reviewer cannot read raw JSON in the panel. A prop that needs a structured
value is described with one of the controls above or with dedicated stories that fix
the value and explain it in the story description.

### Rules for each prop

- `name`: the prop name exactly as the component declares it.
- `description`: one plain sentence, no jargon, saying what changes on screen.
  Required for every prop, including required ones.
- `control.type`: one of the types in the table above, plus its options
  (`options` for `select` and `inline-radio`, `min`, `max`, `step` for `number` and
  `range`).
- `control.labels`: readable labels for every option of a `select` or
  `inline-radio` when the raw values are not plain words.
- `table.defaultValue`: the value the component uses when the prop is omitted.
- `table.type.summary`: the TypeScript type a reviewer can read, such as `"button" | "submit"`.
- `options` in `argTypes`: the closed list of values, in the same order the component
  types declare them.

### What a story documents

- `tags: ["autodocs"]` so the Docs panel shows the controls table.
- Every prop of the component appears in `argTypes`. A prop left out of the table is a
  contract defect, not a shortcut.
- The story description says what the story demonstrates and, when it uses a fixed
  value that the Controls panel cannot change, why.
- The story is checked in both themes and with no violation in the Accessibility
  panel before it is proposed for review.

### Example

```ts
const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "destructive", "outline", "secondary", "ghost", "link"],
      description: "Visual weight of the button. Use ghost for tertiary actions.",
      table: { defaultValue: { summary: "default" } },
    },
    disabled: {
      control: { type: "boolean" },
      description: "Blocks clicks and shows the button as unavailable.",
      table: { defaultValue: { summary: "false" } },
    },
  },
} satisfies Meta<typeof Button>;
```
