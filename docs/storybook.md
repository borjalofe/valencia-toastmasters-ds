# Storybook and the control contract

Storybook lives in `apps/storybook` and runs only locally: `pnpm storybook` serves
http://localhost:6006 and `pnpm storybook build` writes the static build in
`apps/storybook/storybook-static` (gitignored, never published; see
`docs/adr/0003-storybook-local.md`).

The stories it shows live in `packages/ui/src/**/*.stories.@(ts|tsx)`. The preview
imports `@vtm/tokens/tokens.css` and `@vtm/tokens/theme.css`, wraps every story in a
container with `data-theme="light"` or `data-theme="dark"` and adds the `dark` class
for the dark choice, so one story can be reviewed in both themes from the `Tema`
toolbar.

The Accessibility panel runs axe-core with the `wcag2a`, `wcag2aa`, `wcag21a` and
`wcag21aa` tags and is configured to fail the story on a violation.

No story exists yet, so this contract has no automated enforcement: `pnpm storybook
build` proves the configuration compiles but runs no axe check. The first story added
must be checked in the Accessibility panel, and wiring the a11y checks into CI needs a
story to run against and a browser test runner, which belongs with the stories and the
Playwright-against-Storybook issue rather than with this configuration.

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
      options: ["primary", "secondary", "ghost"],
      description: "Visual weight of the button. Use ghost for tertiary actions.",
      table: { defaultValue: { summary: "primary" } },
    },
    disabled: {
      control: { type: "boolean" },
      description: "Blocks clicks and shows the button as unavailable.",
      table: { defaultValue: { summary: "false" } },
    },
  },
} satisfies Meta<typeof Button>;
```
