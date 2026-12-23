import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const SELECT_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-select--default&viewMode=story`;

test("the Select story passes axe with zero violations", async ({ page }) => {
  await page.goto(SELECT_STORY_URL);

  await expect(page.getByRole("combobox", { name: "Fruta" })).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Select story keeps its ARIA tree", async ({ page }) => {
  await page.goto(SELECT_STORY_URL);

  await expect(page.getByRole("combobox", { name: "Fruta" })).toBeVisible();
  await checkAriaSnapshot(page, "select");
});
