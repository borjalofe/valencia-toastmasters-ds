import { defineConfig } from "@playwright/test";
import { STORYBOOK_URL, VISUAL_PROJECT } from "./playwright.config";

/**
 * Visual project as the pinned Docker image runs it. The image ships Node
 * 22.11, below the 22.12 that Storybook 11 requires, so the static build is
 * made on the host before the container starts and the container only serves
 * the built files and drives Chromium.
 */
export default defineConfig({
  testDir: "tests/playwright",
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: "list",
  snapshotPathTemplate: VISUAL_PROJECT.snapshotPathTemplate,
  use: { trace: "retain-on-failure" },
  webServer: [
    {
      command: "./node_modules/.bin/http-server apps/storybook/storybook-static -p 6007 --silent",
      url: STORYBOOK_URL,
      reuseExistingServer: false,
      timeout: 60_000,
    },
  ],
  projects: [VISUAL_PROJECT],
});
