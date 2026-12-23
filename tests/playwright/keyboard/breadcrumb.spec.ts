import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const STORY = `${STORYBOOK_URL}/iframe.html?id=components-breadcrumb--default&viewMode=story`;

test("Tab walks the links in order and never lands on the current page", async ({ page }) => {
  await page.goto(STORY);
  await expect(page.locator("[data-slot='breadcrumb']")).toBeVisible();

  const links = page.locator("#storybook-root [data-slot='breadcrumb-link']");
  await expect(links).toHaveCount(2);

  await links.first().focus();
  await expect(links.nth(0)).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(links.nth(1)).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(links.nth(0)).not.toBeFocused();
  await expect(links.nth(1)).not.toBeFocused();
  await expect(page.locator("#storybook-root [data-slot='breadcrumb-page']")).not.toBeFocused();
});
