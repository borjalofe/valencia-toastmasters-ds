import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const SWITCH_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-switch--default&viewMode=story`;

test("Tab focuses the switch, Space toggles it and Tab leaves", async ({ page }) => {
  await page.goto(SWITCH_STORY_URL);
  const control = page.getByRole("switch", { name: "Recibir recordatorios" });
  await expect(control).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(control).toBeFocused();
  await expect(control).toHaveAttribute("aria-checked", "false");

  await page.keyboard.press("Space");
  await expect(control).toHaveAttribute("aria-checked", "true");

  await page.keyboard.press("Space");
  await expect(control).toHaveAttribute("aria-checked", "false");

  await page.keyboard.press("Tab");
  await expect(control).not.toBeFocused();
});
