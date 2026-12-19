# ADR 0005: Playwright test policy

- Status: accepted
- Date: 2026-12-19

## Context

Issue M1-08 asks for the Playwright harness that the component issues will use from M1-13 on. The repository already ships Vitest for unit and hook tests, but accessibility, ARIA snapshots, keyboard navigation and visual regressions need a real browser. The harness has to run without manual setup: one command must build the static Storybook and the web app, serve both and run the specs against them.

The issue names `docs/adr/0002-politica-de-tests.md` as the destination. ADR 0002 is already taken by `0002-pre-commit-scope.md`, so this decision is recorded in the next free number, `0005`, and the deviation is reported on the issue.

## Decision

`playwright.config.ts` at the repository root declares three projects over `tests/playwright/**`:

| Project    | Spec directory              | Suite it covers                                                                       | Golden path                                        |
| ---------- | --------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `a11y`     | `tests/playwright/a11y`     | axe-core audits with the WCAG A and AA tags, including `wcag22aa`, and ARIA snapshots | `tests/playwright/__snapshots__/aria/{arg}{ext}`   |
| `keyboard` | `tests/playwright/keyboard` | Keyboard-only navigation: Tab traversal, Enter and Space activation                   | `tests/playwright/__snapshots__/aria/{arg}{ext}`   |
| `visual`   | `tests/playwright/visual`   | Screenshot regressions with `maxDiffPixelRatio: 0`                                    | `tests/playwright/__snapshots__/visual/{arg}{ext}` |

`webServer` has two entries, so `pnpm playwright test` needs no manual `pnpm storybook`:

1. Builds `@vtm/storybook` and serves `apps/storybook/storybook-static` with `http-server` on `http://127.0.0.1:6007`.
2. Builds `apps/web` and starts the Next.js production server on `http://127.0.0.1:3000`.

Helpers live in `tests/playwright/utils/`:

- `axe.ts` exports `AXE_TAGS` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`) and `checkA11y`, which runs axe-core and fails on any violation.
- `aria.ts` exports `checkAriaSnapshot`, which serializes the ARIA tree and compares it with a `.yml` snapshot through `toMatchSnapshot`, so `{arg}` drops the extension and `{ext}` keeps `.yml`.
- `keyboard.ts` exports `tabTo`, `keyboardWalk`, `activateWithEnter` and `activateWithSpace`; every interaction goes through `page.keyboard`, never through clicks.

The snapshot templates are the flat layout the issue asks for, so a golden is keyed only by its snapshot name: two specs that pass the same name share one file and `--update-snapshots` rewrites it for both. Snapshot names are therefore unique across suites and follow `<component>--<state>` (for example `button--primary` for ARIA and `button--primary.png` for visual).

The `visual` project runs on the Docker image `mcr.microsoft.com/playwright:v1.49.0-noble`, pinned through `VISUAL_DOCKER_IMAGE` in the config and used by `pnpm playwright:visual:docker`. `@playwright/test` is pinned to `1.49.0` so the locally installed browser build matches the one inside the image.

## Alternatives considered

- **Compare screenshots on the host browser**: rejected. Font rasterization and subpixel rendering differ between hosts, and `maxDiffPixelRatio: 0` turns those differences into noise. A fixed image makes the browser build and its libraries part of the golden.
- **Floating Playwright version with `:latest` image**: rejected. A browser bump would rewrite every golden at once, mixing an infrastructure change with component changes.
- **One project with folder-based test selection**: rejected. Each suite needs its own snapshot template and tolerance; separate projects keep `--project=visual` from running axe audits and let the visual project carry the stricter diff setting alone.
- **Serving Storybook with `storybook dev`**: rejected. The harness tests the built artifact that CI produces, and a dev server compiles stories on demand, which hides build-only failures.

## Consequences

- Any Playwright run pays the Storybook and Next.js builds before the first spec starts (about a minute on a clean cache).
- The `visual` project needs Docker on the host; the `a11y` and `keyboard` projects only need the locally installed browser.
- `tests/playwright/a11y/harness.spec.ts` is the first spec: it proves both served origins answer 200.
- Specs of real components arrive from M1-13; CI execution and the Lighthouse budget are separate issues (M1-09 and M1-11).
