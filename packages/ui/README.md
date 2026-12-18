# @vtm/ui

UI components and design-system helpers for Valencia Toastmasters.

## Tests

Run the Vitest harness from `packages/ui`:

```bash
cd packages/ui
pnpm vitest run
```

The run includes two projects:

- `unit`: jsdom environment with `src/test/setup.ts`, Testing Library, jest-dom, user-event, vitest-axe and MSW.
- `typecheck`: type tests matching `src/**/*.test-d.ts`.

Run only the typecheck project or a single project with `--project`:

```bash
pnpm vitest run --typecheck
pnpm vitest run --project unit
```

Generate coverage from the package root:

```bash
pnpm vitest run --coverage
```

Coverage uses the v8 provider with `text` and `lcov` reporters. The generated report is written to `packages/ui/coverage/`, including `coverage/lcov.info`. Coverage configuration lives at the root of `packages/ui/vitest.config.ts` because Vitest 5 treats coverage as a root-level test option, not a per-project option.

## Test setup

`src/test/setup.ts` registers jest-dom and vitest-axe matchers, runs `afterEach(cleanup)`, and starts MSW with `onUnhandledRequest: "error"`. Tests fail on `console.error` and `console.warn` calls; the console output is forwarded to the terminal and never silenced.

MSW handlers are reset between tests. The base handler in `src/test/msw-handlers.ts` serves `GET /api/health` with `{ "status": "ok" }`.

Add a handler for a single test with `mswServer.use`:

```tsx
import { HttpResponse, http } from "msw";
import { mswServer } from "./msw-server";

mswServer.use(http.get("/api/x", () => HttpResponse.json({ handled: true })));
```

## Type tests

Type tests use the `*.test-d.ts` suffix and live next to the source they describe. The current suite covers `brandColor`. Component type tests from the archived design-system repository were not migrated because those components do not exist in `@vtm/ui` yet; each component issue adds its own type tests when it introduces the component.
