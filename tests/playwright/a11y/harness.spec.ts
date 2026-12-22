import { expect, test } from "@playwright/test";
import { STORYBOOK_URL, WEB_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y } from "../utils/axe";

test("the Storybook static build responds 200", async ({ page }) => {
  const response = await page.goto(STORYBOOK_URL);

  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("Storybook");
  await expect(page.locator("#storybook-preview-wrapper")).toBeVisible();
});

test("the built web app landing route responds 200", async ({ page }) => {
  const response = await page.goto(`${WEB_URL}/`);

  expect(response?.status()).toBe(200);
  await expect(page.locator("body")).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 1, name: "Valencia Toastmasters" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Join us" })).toBeVisible();
  await checkA11y(page);
  await checkAriaSnapshot(page, "harness-web");
});
