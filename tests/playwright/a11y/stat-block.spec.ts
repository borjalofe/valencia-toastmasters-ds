import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const STORY = (id: string) =>
  `${STORYBOOK_URL}/iframe.html?id=blocks-stat-block--${id}&viewMode=story`;

for (const id of ["default", "navy"]) {
  test(`the ${id} StatBlock story passes axe with zero violations`, async ({ page }) => {
    await page.goto(STORY(id));

    await expect(page.locator("[data-slot='stat-block']")).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the StatBlock story keeps its ARIA tree", async ({ page }) => {
  await page.goto(STORY("default"));

  await expect(page.locator("[data-slot='stat-block']")).toBeVisible();
  await checkAriaSnapshot(page, "stat-block");
});
