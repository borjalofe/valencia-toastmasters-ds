/**
 * Radix schedules the roving-focus move for after the keydown. A zero-delay
 * synthetic press releases the key before that move runs, so the press keeps
 * the key down briefly, like a human press.
 */
const PRESS_DELAY_MS = 80;

import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const STORY_URL = `${STORYBOOK_URL}/iframe.html?id=forms-togglegroup--simple&viewMode=story`;

test("Tab enters the group, ArrowRight moves focus, Space toggles and Tab leaves", async ({
  page,
}) => {
  await page.goto(STORY_URL);
  const negrita = page.getByRole("button", { name: "Negrita" });
  const cursiva = page.getByRole("button", { name: "Cursiva" });
  const apply = page.getByRole("button", { name: "Aplicar" });
  await expect(negrita).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(negrita).toBeFocused();
  await expect(negrita).toHaveAttribute("aria-pressed", "true");
  await expect(cursiva).toHaveAttribute("aria-pressed", "false");

  await page.keyboard.press("ArrowRight", { delay: PRESS_DELAY_MS });
  await expect(cursiva).toBeFocused();

  await page.keyboard.press("Space");
  await expect(cursiva).toHaveAttribute("aria-pressed", "true");
  await expect(negrita).toHaveAttribute("aria-pressed", "false");

  await page.keyboard.press("Tab");
  await expect(cursiva).not.toBeFocused();
  await expect(apply).toBeFocused();
});
