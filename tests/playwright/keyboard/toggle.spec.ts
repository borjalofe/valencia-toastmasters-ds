import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const STORY_URL = `${STORYBOOK_URL}/iframe.html?id=forms-toggle--default&viewMode=story`;

test("Tab focuses the toggle, Space and Enter flip aria-pressed and Tab leaves", async ({
  page,
}) => {
  await page.goto(STORY_URL);
  const toggle = page.getByRole("button", { name: "Destacar" });
  const apply = page.getByRole("button", { name: "Aplicar" });
  await expect(toggle).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");

  await page.keyboard.press("Space");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");

  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");

  await page.keyboard.press("Tab");
  await expect(toggle).not.toBeFocused();
  await expect(apply).toBeFocused();
});
