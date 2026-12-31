import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const ALERT_DIALOG_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=overlays-alertdialog--default&viewMode=story&args=open:true`;

test("the AlertDialog story passes axe with zero violations", async ({ page }) => {
  await page.goto(ALERT_DIALOG_STORY_URL);

  await expect(
    page.getByRole("alertdialog", { name: "¿Dar de baja la inscripción?" }),
  ).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the AlertDialog overlay and content share the modal z-index", async ({ page }) => {
  await page.goto(ALERT_DIALOG_STORY_URL);

  await expect(
    page.getByRole("alertdialog", { name: "¿Dar de baja la inscripción?" }),
  ).toBeVisible();
  await expect(page.locator('[data-slot="alert-dialog-content"]')).toHaveCSS("z-index", "1050");
  await expect(page.locator('[data-slot="alert-dialog-overlay"]')).toHaveCSS("z-index", "1050");
});

test("the AlertDialog story keeps its ARIA tree", async ({ page }) => {
  await page.goto(ALERT_DIALOG_STORY_URL);

  await expect(
    page.getByRole("alertdialog", { name: "¿Dar de baja la inscripción?" }),
  ).toBeVisible();
  await checkAriaSnapshot(page, "alert-dialog");
});
