import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { tabTo } from "../utils/keyboard";

const INPUT_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-input--default&viewMode=story`;
const DISABLED_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-input--deshabilitado&viewMode=story`;

test("Tab reaches the Input, accepts typed text and Tab leaves it", async ({ page }) => {
  await page.goto(INPUT_STORY_URL);
  const input = page.getByLabel("Email");
  await expect(input).toBeVisible();

  const stop = await tabTo(page);
  expect(stop.role).toBe("input");
  await expect(input).toBeFocused();

  await page.keyboard.type("socia@valenciatoastmasters.es");
  await expect(input).toHaveValue("socia@valenciatoastmasters.es");

  await page.keyboard.press("Tab");
  await expect(input).not.toBeFocused();
});

test("a disabled Input stays out of the Tab order", async ({ page }) => {
  await page.goto(DISABLED_STORY_URL);
  const input = page.getByLabel("Email");
  await expect(input).toBeDisabled();

  const stop = await tabTo(page);
  expect(stop.role).not.toBe("input");
  await expect(input).not.toBeFocused();
});
