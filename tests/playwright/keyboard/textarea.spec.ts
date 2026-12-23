import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { tabTo } from "../utils/keyboard";

const TEXTAREA_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-textarea--default&viewMode=story`;

test("Tab reaches the textarea, Enter adds a line and Tab leaves it", async ({ page }) => {
  await page.goto(TEXTAREA_STORY_URL);
  const textarea = page.getByLabel("Mensaje");
  await expect(textarea).toBeVisible();

  const stop = await tabTo(page);
  expect(stop.role).toBe("textarea");
  await expect(textarea).toBeFocused();

  // Enter inside a textarea inserts a newline instead of submitting anything.
  await page.keyboard.type("Primera línea");
  await page.keyboard.press("Enter");
  await page.keyboard.type("Segunda línea");
  await expect(textarea).toHaveValue("Primera línea\nSegunda línea");

  await page.keyboard.press("Tab");
  await expect(textarea).not.toBeFocused();
});
