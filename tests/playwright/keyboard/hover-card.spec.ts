import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const STORY_URL = `${STORYBOOK_URL}/iframe.html?id=overlays-hovercard--default&viewMode=story`;

test("Tab focuses the trigger and opens the hover card, Escape closes it and Tab leaves", async ({
  page,
}) => {
  await page.goto(STORY_URL);
  const trigger = page.getByRole("link", { name: "Socia del mes" });
  const siguiente = page.getByRole("button", { name: "Siguiente parada" });
  await expect(trigger).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(trigger).toBeFocused();

  const content = page.locator('[data-slot="hover-card-content"]');
  await expect(content).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(content).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(siguiente).toBeFocused();
});
