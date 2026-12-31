import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const DIALOG_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=overlays-dialog--default&viewMode=story&args=open:true`;

test("the Dialog story passes axe with zero violations", async ({ page }) => {
  await page.goto(DIALOG_STORY_URL);

  await expect(page.getByRole("dialog", { name: "Reservá tu lugar" })).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Dialog overlay and content share the modal z-index", async ({ page }) => {
  await page.goto(DIALOG_STORY_URL);

  await expect(page.getByRole("dialog", { name: "Reservá tu lugar" })).toBeVisible();
  await expect(page.locator('[data-slot="dialog-content"]')).toHaveCSS("z-index", "1050");
  await expect(page.locator('[data-slot="dialog-overlay"]')).toHaveCSS("z-index", "1050");
});

test("the Dialog story keeps its ARIA tree", async ({ page }) => {
  await page.goto(DIALOG_STORY_URL);

  await expect(page.getByRole("dialog", { name: "Reservá tu lugar" })).toBeVisible();
  await checkAriaSnapshot(page, "dialog");
});
