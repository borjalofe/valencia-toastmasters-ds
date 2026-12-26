import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const DEFAULT_STORY = `${STORYBOOK_URL}/iframe.html?id=blocks-expander-list--default&viewMode=story`;

test("Enter and Space toggle a row and the closed panel is hidden", async ({ page }) => {
  await page.goto(DEFAULT_STORY);

  const trigger = page.getByRole("button", { name: "¿Cómo me hago socio?" });
  await expect(trigger).toBeVisible({ timeout: 30_000 });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");

  const panelId = await trigger.getAttribute("aria-controls");
  if (!panelId) throw new Error("trigger without aria-controls");
  const panel = page.locator(`#${panelId}`);
  await expect(panel).toBeHidden();

  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(panel).toBeVisible();

  await page.keyboard.press("Space");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(panel).toBeHidden();
});

test("Tab reaches each row trigger in order", async ({ page }) => {
  await page.goto(DEFAULT_STORY);

  const first = page.getByRole("button", { name: "¿Cómo me hago socio?" });
  await expect(first).toBeVisible({ timeout: 30_000 });

  await first.focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "¿Cuánto cuesta la cuota?" })).toBeFocused();
});
