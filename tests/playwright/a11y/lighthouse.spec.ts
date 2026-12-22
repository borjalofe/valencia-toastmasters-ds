import { test } from "@playwright/test";
import { STORYBOOK_URL, WEB_URL } from "../../../playwright.config";
import { checkLighthouse } from "../utils/lighthouse";

/**
 * Story id of apps/storybook/stories/smoke.stories.tsx: title "Smoke/Button"
 * and story "Labelled" resolve to `smoke-button--labelled` in the Storybook
 * index. The sheet keeps an icon-only button whose name comes from the
 * aria-label, so dropping it leaves the button unnamed and fails the audit.
 */
const STORYBOOK_SHEET_URL = `${STORYBOOK_URL}/iframe.html?id=smoke-button--labelled`;

test("the Storybook smoke story sheet meets the Lighthouse thresholds", async () => {
  await checkLighthouse(STORYBOOK_SHEET_URL);
});

test("the web app smoke route meets the Lighthouse thresholds", async () => {
  await checkLighthouse(`${WEB_URL}/`);
});
