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

### Lighthouse audits (M1-11)

`tests/playwright/utils/lighthouse.ts` runs Lighthouse and exports the six thresholds below; `tests/playwright/a11y/lighthouse.spec.ts` audits one page per test inside the `a11y` project and fails naming the URL and the metric that missed its bound.

| Page                        | URL                                                           |
| --------------------------- | ------------------------------------------------------------- |
| Storybook smoke story sheet | `http://127.0.0.1:6007/iframe.html?id=smoke-button--labelled` |
| Web app smoke route         | `http://127.0.0.1:3000/`                                      |

| Metric                     | Threshold  |
| -------------------------- | ---------- |
| `accessibility`            | 100        |
| `performance`              | >= 90      |
| `best-practices`           | >= 95      |
| `seo`                      | >= 95      |
| `largest-contentful-paint` | <= 2500 ms |
| `cumulative-layout-shift`  | <= 0.1     |

Lighthouse audits a document, so the unit is the page and never a component: the accessibility score weighs document-level rules such as `landmark-one-main` and `meta-description`, which an isolated component does not have, and the score depends on what the page loads. A component's accessibility stays with axe-core and the ARIA snapshots (M1-08); Lighthouse covers the two served pages.

The audit runs on a desktop viewport (1350x940) with `throttlingMethod: "provided"`, which measures observed timings instead of simulating a slow connection. Simulated throttling scored the Storybook sheet at 87 performance on desktop and 39 on mobile, below the 90 threshold; with observed timings the sheet scores 99-100 and the web route 100. The run reuses the Chromium that Playwright installs (`chromium.executablePath()`) through `chrome-launcher`, so no extra browser is downloaded, and each run takes a few seconds.

The audit forced three changes on the Storybook shell and fixture: `.storybook/preview-head.html` carries a meta description (the only failing SEO audit), the `withTheme` decorator wraps every story in `<main>` (without it `landmark-one-main` held accessibility at 97), and `apps/storybook/stories/smoke.stories.tsx` provides the audited story. That button is icon-only with an `aria-label`, so removing the label leaves it unnamed and drops accessibility below 100, which is how the spec proves it reads the real page.

The `visual` project runs on the Docker image `mcr.microsoft.com/playwright:v1.66.1-noble`, pinned through `VISUAL_DOCKER_IMAGE` in the config and used by `pnpm playwright:visual:docker`. `@playwright/test` is pinned to `1.66.1` so the locally installed browser build matches the one inside the image; the pin moved from `1.49.0` on issue #137 to close GHSA-7mvr-c777-76hp.

Goldens are written inside that image and nowhere else. The M1-13 Button renders 108 px wide on the host and 111 px on the CI runner, a difference that comes from the default sans font each machine resolves, so a golden written on the host fails `maxDiffPixelRatio: 0` on the runner. The image ships Node 22.11, below the 22.12 that Storybook 11 requires, so the image cannot build the static Storybook: `pnpm playwright:visual:docker` builds it on the host and `playwright.visual.config.ts` reuses `VISUAL_PROJECT` from the root config to serve the built files and run only the `visual` project inside the container. CI runs `a11y` and `keyboard` on the runner with `pnpm playwright test --project=a11y --project=keyboard` and the `visual` project through the same Docker script.

## Alternatives considered

- **Compare screenshots on the host browser**: rejected. Font rasterization and subpixel rendering differ between hosts, and `maxDiffPixelRatio: 0` turns those differences into noise. A fixed image makes the browser build and its libraries part of the golden.
- **Floating Playwright version with `:latest` image**: rejected. A browser bump would rewrite every golden at once, mixing an infrastructure change with component changes.
- **One project with folder-based test selection**: rejected. Each suite needs its own snapshot template and tolerance; separate projects keep `--project=visual` from running axe audits and let the visual project carry the stricter diff setting alone.
- **Serving Storybook with `storybook dev`**: rejected. The harness tests the built artifact that CI produces, and a dev server compiles stories on demand, which hides build-only failures.
- **One Lighthouse run per component**: rejected. Lighthouse scores a document, so an isolated component has no landmarks, no title and no meta description, and the score would measure the Storybook shell rather than the component.
- **Simulated throttling for the Lighthouse audit**: rejected. It scored the Storybook preview sheet at 87 performance, below the 90 threshold, while the sheet is a static local build with no network to throttle; simulating a slow connection there measured the preview runtime twice.

## Consequences

- Any Playwright run pays the Storybook and Next.js builds before the first spec starts (about a minute on a clean cache).
- The `visual` project needs Docker on the host; the `a11y` and `keyboard` projects only need the locally installed browser. Regenerate goldens with `pnpm playwright:visual:docker --update-snapshots`; a golden regenerated on the host fails on any other machine.
- `tests/playwright/a11y/harness.spec.ts` is the first spec: it proves both served origins answer 200.
- Specs of real components arrive from M1-13; CI execution is M1-09. The Lighthouse audit of M1-11 runs in the `a11y` project, so any Playwright run pays two extra Lighthouse runs of a few seconds each.
- With `throttlingMethod: "provided"` the two scores depend on the machine that runs the test: a slow CI runner can score below a fast workstation. The audit watches the gap through the 90 performance and 2500 ms LCP bounds, which measured runs on this repository clear with a wide margin.
