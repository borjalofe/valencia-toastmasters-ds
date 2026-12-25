import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const STORY = (id: string) =>
  `${STORYBOOK_URL}/iframe.html?id=blocks-section-menu--${id}&viewMode=story`;

for (const id of ["default", "seis-items"]) {
  test(`the ${id} SectionMenu story passes axe with zero violations`, async ({ page }) => {
    await page.goto(STORY(id));

    await expect(page.locator("[data-slot='section-menu']")).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the SectionMenu story keeps its ARIA tree", async ({ page }) => {
  await page.goto(STORY("default"));

  await expect(page.locator("[data-slot='section-menu']")).toBeVisible();
  await checkAriaSnapshot(page, "section-menu");
});
