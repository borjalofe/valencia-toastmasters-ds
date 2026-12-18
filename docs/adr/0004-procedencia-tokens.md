# ADR 0004: Token provenance and the Tailwind v4 utility bridge

- Status: accepted
- Date: 2026-12-18

## Context

The design tokens live in the archive repository `valencia-toastmasters-design-system`, file `preset/tokens.css` (481 lines, last changed there in commit `a23c746` on 2026-12-14). That sheet holds the brand layer (`--brand-*`), the semantic layer consumed by shadcn/ui (`:root` and `.dark`), and a Tailwind v4 bridge (`@theme inline`) that maps the color, radius, font, spacing, text, shadow, motion and z-index tokens to utilities.

`packages/tokens` in this repository is the workspace package that ships those tokens as `@vtm/tokens`. Issue M1-04 asks for the sheet in the workspace as `packages/tokens/tokens.css` plus a `packages/tokens/theme.css` that exposes the `@theme inline` block, with `./tokens.css` and `./theme.css` as package exports.

The sheet already contains an `@theme inline` block, so the literal copy and the separate `theme.css` would otherwise hold the same mappings twice. Copying only the `:root` and `.dark` parts was not an option: the acceptance criterion for the copy is an empty `diff` against the archive file.

## Decision

`packages/tokens/tokens.css` is a literal copy of `preset/tokens.css`, taken on 2026-12-18, byte for byte, with no custom property renamed, added or removed, and no reformatting. Any edit to a token value happens in the archive first and then as a fresh literal copy; the copy is not edited in place.

The copy is literal because the token values carry the evidence for every color and size (source classes E1, E2, E3 and the derived WCAG values) in their comments, and because a diffable copy is the only way to prove the workspace sheet still matches the archive sheet. A hand-maintained merge, a preprocessor import from another repository, or a renamed token scheme would all break that proof.

`packages/tokens/theme.css` holds a single `@theme inline` block with the color (`--color-*`, 70 entries), radius (`--radius-*`, 9 entries) and font (`--font-*`, 4 entries) mappings, copied from the `@theme inline` block of `tokens.css` and kept by hand. Its header says it is maintained from `tokens.css`. The color and radius keys mirror the archive bridge one for one, including its choice to expose only 18 of the `--brand-*` swatches as utilities; the brand values stay the source of the semantic layer either way.

`packages/tokens/package.json` declares `name: "@vtm/tokens"` and exports `.` (`./src/index.ts`), `./tokens.css` and `./theme.css`, so an app resolves both stylesheets through the package name instead of a relative path.

## Rejected alternatives

- **Strip the `@theme inline` block from the copy.** It would need a transformed copy and lose the empty `diff` against the archive, so drift could no longer be checked with one command.
- **Ship only `tokens.css` and drop `theme.css`.** An app would have to import the sheet that also contains `@import "tailwindcss"`, `@import "shadcn/tailwind.css"` and the `@layer base` rules, and the issue asks for a separate bridge entry point.
- **Generate `theme.css` from `tokens.css` at build time.** The workspace has no build step for `packages/tokens` yet and a generator would add a tool to keep alive for a static block of 83 declarations.
- **Convert the CSS to TypeScript exports.** The Tailwind v4 bridge is a stylesheet feature; a TypeScript object cannot produce `@theme inline` without another generator.

## Consequences

- Drift between the workspace and the archive sheet is one `diff` away. The duplication inside the workspace (the copy already carries its own `@theme inline` block) is accepted and recorded here; if the archive sheet is later slimmed to source tokens only, `theme.css` becomes the sole bridge with no change to consumers.
- `theme.css` is maintained by hand: a token added to `tokens.css` needs its mapping line in `theme.css`. Issue M1-05 ports the archive's `verify_tokens.py` to Vitest, which is the check that should pin this correspondence; this change ships no test for it.
- `biome.json` enables `css.parser.tailwindDirectives` so Biome parses `@theme`, `@custom-variant` and `@apply` in both stylesheets. Without it Biome reports a parse error on every token commit.
- Both stylesheets import the same mappings when an app loads both. Tailwind v4 merges `@theme inline` declarations, so identical values are harmless; the value can later be trimmed to one import once the app CSS entry exists.
- `pnpm storybook build` cannot yet compile an importing file: the Storybook setup lands in M1-07. The check that both stylesheets resolve every `var(--*)` they use is available earlier as a plain comparison against the custom properties declared in `tokens.css`.
