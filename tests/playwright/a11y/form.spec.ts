import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const url = (id: string) => `${STORYBOOK_URL}/iframe.html?id=forms-form--${id}&viewMode=story`;

for (const id of ["default", "con-error", "enviado"]) {
  test(`the ${id} Form story passes axe with zero violations`, async ({ page }) => {
    await page.goto(url(id));

    await expect(page.locator("[data-slot='form']")).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the Form story keeps its ARIA tree", async ({ page }) => {
  await page.goto(url("default"));

  await expect(page.locator("[data-slot='form']")).toBeVisible();
  await checkAriaSnapshot(page, "form");
});
