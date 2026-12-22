import { defineConfig, devices, type PlaywrightTestConfig } from "@playwright/test";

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

type Project = NonNullable<PlaywrightTestConfig["projects"]>[number];

/**
 * The visual project as the Docker image runs it: `playwright.visual.config.ts`
 * reuses this definition so the snapshot template and the diff tolerance have
 * a single owner.
 */
export const VISUAL_PROJECT: Project = {
  name: "visual",
  testDir: "tests/playwright/visual",
  metadata: { dockerImage: VISUAL_DOCKER_IMAGE },
  snapshotPathTemplate: VISUAL_SNAPSHOTS,
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0 },
  },
  use: { ...devices["Desktop Chrome"] },
};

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
        "cd apps/storybook && ./node_modules/.bin/storybook build && cd ../.. && ./node_modules/.bin/http-server apps/storybook/storybook-static -p 6007 --silent",
      url: STORYBOOK_URL,
      reuseExistingServer: false,
      timeout: 240_000,
    },
    {
      command:
        "cd apps/web && ./node_modules/.bin/next build && ./node_modules/.bin/next start -p 3000",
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
    VISUAL_PROJECT,
  ],
});
