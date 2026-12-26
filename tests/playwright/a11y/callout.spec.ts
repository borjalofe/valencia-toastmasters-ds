import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const url = (id: string) => `${STORYBOOK_URL}/iframe.html?id=blocks-callout--${id}&viewMode=story`;

for (const id of ["info", "success", "warning", "highlight", "con-cta"]) {
  test(`the ${id} Callout story passes axe with zero violations`, async ({ page }) => {
    await page.goto(url(id));

    await expect(page.locator("[data-slot='callout']")).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the Callout story keeps its ARIA tree", async ({ page }) => {
  await page.goto(url("info"));

  await expect(page.locator("[data-slot='callout']")).toBeVisible();
  await checkAriaSnapshot(page, "callout");
});
