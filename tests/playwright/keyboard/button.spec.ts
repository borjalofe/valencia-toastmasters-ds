import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { activateWithEnter, activateWithSpace, tabTo } from "../utils/keyboard";

const BUTTON_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-button--default&viewMode=story`;
const DISABLED_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-button--disabled&viewMode=story`;

test("Tab reaches the Button, leaves it and returns without a focus trap", async ({ page }) => {
  await page.goto(BUTTON_STORY_URL);
  const button = page.getByRole("button", { name: "Inscribirme" });
  await expect(button).toBeVisible();

  expect(await tabTo(page)).toEqual({ role: "button", name: "Inscribirme" });
  await expect(button).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(button).not.toBeFocused();

  await page.keyboard.press("Shift+Tab");
  await expect(button).toBeFocused();
});

test("Enter and Space activate the Button and stay on the story", async ({ page }) => {
  await page.goto(BUTTON_STORY_URL);
  await expect(page.getByRole("button", { name: "Inscribirme" })).toBeVisible();
  await tabTo(page);

  const origin = page.url();
  await activateWithEnter(page);
  await activateWithSpace(page);

  expect(page.url()).toBe(origin);
  await expect(page.getByRole("button", { name: "Inscribirme" })).toBeFocused();
});

test("a disabled Button stays out of the Tab order", async ({ page }) => {
  await page.goto(DISABLED_STORY_URL);
  const button = page.getByRole("button", { name: "Inscribirme" });
  await expect(button).toBeDisabled();

  await tabTo(page);

  await expect(button).not.toBeFocused();
});
