import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const url = (id: string) => `${STORYBOOK_URL}/iframe.html?id=forms-field--${id}&viewMode=story`;

for (const id of ["vertical", "horizontal", "responsive", "con-error"]) {
  test(`the ${id} Field story passes axe with zero violations`, async ({ page }) => {
    await page.goto(url(id));

    await expect(page.locator("[data-slot='field']")).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the Field story keeps its ARIA tree", async ({ page }) => {
  await page.goto(url("vertical"));

  await expect(page.locator("[data-slot='field']")).toBeVisible();
  await checkAriaSnapshot(page, "field");
});
