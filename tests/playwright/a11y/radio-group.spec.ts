import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const RADIO_GROUP_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-radiogroup--default&viewMode=story`;

test("the RadioGroup story passes axe with zero violations", async ({ page }) => {
  await page.goto(RADIO_GROUP_STORY_URL);

  await expect(page.getByRole("radiogroup", { name: "Canal" })).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the RadioGroup story keeps its ARIA tree", async ({ page }) => {
  await page.goto(RADIO_GROUP_STORY_URL);

  await expect(page.getByRole("radiogroup", { name: "Canal" })).toBeVisible();
  await checkAriaSnapshot(page, "radio-group");
});
