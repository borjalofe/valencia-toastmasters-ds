import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

/** Canonical story of the label; the id follows Components/Label. */
const LABEL_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-label--default&viewMode=story`;

test("the Label story passes axe with zero violations", async ({ page }) => {
  await page.goto(LABEL_STORY_URL);

  await expect(page.getByLabel("Email")).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Label story keeps its ARIA tree", async ({ page }) => {
  await page.goto(LABEL_STORY_URL);

  await expect(page.getByLabel("Email")).toBeVisible();
  await checkAriaSnapshot(page, "label");
});
