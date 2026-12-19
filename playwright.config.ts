import { defineConfig, devices } from "@playwright/test";

/** Origin of the static Storybook build served by the webServer entry below. */
export const STORYBOOK_URL = "http://127.0.0.1:6007";

/** Origin of the built Next.js app served by the webServer entry below. */
export const WEB_URL = "http://127.0.0.1:3000";

/**
 * Image the visual project runs in. The tag is pinned to the Playwright
 * version in package.json so the browser build inside the image matches the
 * one that wrote the goldens.
 */
export const VISUAL_DOCKER_IMAGE = "mcr.microsoft.com/playwright:v1.49.0-noble";

const ARIA_SNAPSHOTS = "tests/playwright/__snapshots__/aria/{arg}{ext}";
const VISUAL_SNAPSHOTS = "tests/playwright/__snapshots__/visual/{arg}{ext}";

export default defineConfig({
  testDir: "tests/playwright",
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: "list",
  snapshotPathTemplate: ARIA_SNAPSHOTS,
  use: {
    trace: "retain-on-failure",
  },
  webServer: [
    {
      command:
        "pnpm --filter @vtm/storybook build && pnpm exec http-server apps/storybook/storybook-static -p 6007 --silent",
      url: STORYBOOK_URL,
      reuseExistingServer: false,
      timeout: 240_000,
    },
    {
      command: "pnpm --filter web build && pnpm --filter web exec next start -p 3000",
      url: WEB_URL,
      reuseExistingServer: false,
      timeout: 240_000,
    },
  ],
  projects: [
    {
      name: "a11y",
      testDir: "tests/playwright/a11y",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "keyboard",
      testDir: "tests/playwright/keyboard",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "visual",
      testDir: "tests/playwright/visual",
      metadata: { dockerImage: VISUAL_DOCKER_IMAGE },
      snapshotPathTemplate: VISUAL_SNAPSHOTS,
      expect: {
        toHaveScreenshot: { maxDiffPixelRatio: 0 },
      },
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
