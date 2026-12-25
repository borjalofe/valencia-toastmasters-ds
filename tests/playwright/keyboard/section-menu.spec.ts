import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const STORY = `${STORYBOOK_URL}/iframe.html?id=blocks-section-menu--default&viewMode=story`;

test("Tab walks the section links in order and leaves the menu after the last one", async ({
  page,
}) => {
  await page.goto(STORY);
  await expect(page.locator("[data-slot='section-menu']")).toBeVisible();

  const links = page.locator("#storybook-root [data-slot='section-menu-link']");
  await expect(links).toHaveCount(3);

  await links.first().focus();
  await expect(links.nth(0)).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(links.nth(1)).toBeFocused();
  await expect(links.nth(1)).toHaveAttribute("aria-current", "page");

  await page.keyboard.press("Tab");
  await expect(links.nth(2)).toBeFocused();

  await page.keyboard.press("Tab");
  for (let index = 0; index < 3; index += 1) {
    await expect(links.nth(index)).not.toBeFocused();
  }
});
