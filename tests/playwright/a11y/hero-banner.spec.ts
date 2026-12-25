import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const STORY = (id: string) =>
  `${STORYBOOK_URL}/iframe.html?id=blocks-hero-banner--${id}&viewMode=story`;

for (const id of ["sin-imagen", "con-imagen"]) {
  test(`the ${id} HeroBanner story passes axe with zero violations`, async ({ page }) => {
    await page.goto(STORY(id));

    await expect(page.locator("[data-slot='hero-banner']")).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the HeroBanner story keeps its ARIA tree", async ({ page }) => {
  await page.goto(STORY("sin-imagen"));

  await expect(page.locator("[data-slot='hero-banner']")).toBeVisible();
  await checkAriaSnapshot(page, "hero-banner");
});
