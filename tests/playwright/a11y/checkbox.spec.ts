import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const CHECKBOX_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-checkbox--default&viewMode=story`;

test("the Checkbox story passes axe with zero violations", async ({ page }) => {
  await page.goto(CHECKBOX_STORY_URL);

  await expect(page.getByRole("checkbox", { name: "Acepto los términos" })).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Checkbox story keeps its ARIA tree", async ({ page }) => {
  await page.goto(CHECKBOX_STORY_URL);

  await expect(page.getByRole("checkbox", { name: "Acepto los términos" })).toBeVisible();
  await checkAriaSnapshot(page, "checkbox");
});
