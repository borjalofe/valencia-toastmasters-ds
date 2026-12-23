import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const STORY = (id: string) =>
  `${STORYBOOK_URL}/iframe.html?id=components-breadcrumb--${id}&viewMode=story`;

for (const id of ["default", "con-etiqueta-propia"]) {
  test(`the ${id} Breadcrumb story passes axe with zero violations`, async ({ page }) => {
    await page.goto(STORY(id));

    await expect(page.locator("[data-slot='breadcrumb']")).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the Breadcrumb story keeps its ARIA tree with no separator", async ({ page }) => {
  await page.goto(STORY("default"));

  await expect(page.locator("[data-slot='breadcrumb']")).toBeVisible();
  await checkAriaSnapshot(page, "breadcrumb");
});
