import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const SWITCH_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-switch--default&viewMode=story`;

test("the Switch story passes axe with zero violations", async ({ page }) => {
  await page.goto(SWITCH_STORY_URL);

  await expect(page.getByRole("switch", { name: "Recibir recordatorios" })).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Switch story keeps its ARIA tree", async ({ page }) => {
  await page.goto(SWITCH_STORY_URL);

  await expect(page.getByRole("switch", { name: "Recibir recordatorios" })).toBeVisible();
  await checkAriaSnapshot(page, "switch");
});
