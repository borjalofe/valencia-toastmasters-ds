import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const CHECKBOX_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-checkbox--default&viewMode=story`;

test("Tab reaches the checkbox, Space toggles it and Tab leaves", async ({ page }) => {
  await page.goto(CHECKBOX_STORY_URL);
  const checkbox = page.getByRole("checkbox", { name: "Acepto los términos" });
  await expect(checkbox).toBeVisible();
  await expect(checkbox).toHaveAttribute("aria-checked", "false");

  await page.keyboard.press("Tab");
  await expect(checkbox).toBeFocused();

  await page.keyboard.press("Space");
  await expect(checkbox).toHaveAttribute("aria-checked", "true");

  await page.keyboard.press("Space");
  await expect(checkbox).toHaveAttribute("aria-checked", "false");

  await page.keyboard.press("Tab");
  await expect(checkbox).not.toBeFocused();
});
