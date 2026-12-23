import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const SELECT_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-select--default&viewMode=story`;

test("Escape closes the select without changing the value", async ({ page }) => {
  await page.goto(SELECT_STORY_URL);
  // While the popup is open Radix hides the trigger value from the accessible
  // name, so the open-state assertions address the trigger by its slot.
  const byName = page.getByRole("combobox", { name: "Fruta" });
  const trigger = page.locator("[data-slot='select-trigger']");
  await expect(byName).toBeVisible();

  await byName.focus();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");

  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toHaveText(/Elegí una fruta/);
});

test("Home and End reach the extremes and a disabled item is never selected", async ({ page }) => {
  await page.goto(SELECT_STORY_URL);
  const trigger = page.getByRole("combobox", { name: "Fruta" });
  await expect(trigger).toBeVisible();

  // End jumps to the last enabled option.
  await trigger.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveText(/Durazno/);

  // Home jumps back to the first enabled option.
  await page.keyboard.press("Enter");
  await page.keyboard.press("Home");
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveText(/Manzana/);

  // ArrowDown moves one enabled option at a time; ArrowUp from the last
  // option skips the disabled Cereza and lands on Banana.
  await page.keyboard.press("Enter");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveText(/Banana/);

  await page.keyboard.press("Enter");
  await page.keyboard.press("End");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveText(/Banana/);
  await expect(page.getByRole("option", { name: "Cereza" })).toHaveCount(0);
});
