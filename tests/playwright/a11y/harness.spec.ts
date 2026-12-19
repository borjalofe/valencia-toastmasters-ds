import { expect, test } from "@playwright/test";
import { STORYBOOK_URL, WEB_URL } from "../../../playwright.config";

test("the Storybook static build responds 200", async ({ page }) => {
  const response = await page.goto(STORYBOOK_URL);

  expect(response?.status()).toBe(200);
  await expect(page.locator("#storybook-root, body").first()).toBeVisible();
});

test("the built web app landing route responds 200", async ({ page }) => {
  const response = await page.goto(`${WEB_URL}/`);

  expect(response?.status()).toBe(200);
  await expect(page.locator("body")).toBeVisible();
});
