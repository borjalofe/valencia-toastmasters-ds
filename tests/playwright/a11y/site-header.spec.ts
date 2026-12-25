import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const STORY = (id: string) =>
  `${STORYBOOK_URL}/iframe.html?id=blocks-site-header--${id}&viewMode=story`;

test("the default SiteHeader story passes axe with zero violations", async ({ page }) => {
  await page.goto(STORY("default"));

  await expect(page.locator("[data-slot='site-header']")).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the SiteHeader keeps its ARIA tree", async ({ page }) => {
  await page.goto(STORY("default"));

  await expect(page.locator("[data-slot='site-header']")).toBeVisible();
  await checkAriaSnapshot(page, "site-header");
});
