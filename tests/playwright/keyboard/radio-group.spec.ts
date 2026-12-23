/**
 * Radix schedules the roving-focus move for after the keydown, and only clicks
 * the item it focuses when the arrow key is still held (radix-ui/primitives
 * issue 4094). A zero-delay synthetic press releases the key before that move
 * runs, so the press keeps the key down briefly, like a human press.
 */
const PRESS_DELAY_MS = 80;

import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const RADIO_GROUP_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-radiogroup--default&viewMode=story`;

test("Tab enters the group, ArrowDown moves focus and selection, Tab leaves", async ({ page }) => {
  await page.goto(RADIO_GROUP_STORY_URL);
  const llamada = page.getByRole("radio", { name: "Llamada" });
  const correo = page.getByRole("radio", { name: "Correo" });
  await expect(llamada).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(llamada).toBeFocused();
  await expect(llamada).toBeChecked();

  await page.keyboard.press("ArrowDown", { delay: PRESS_DELAY_MS });
  await expect(correo).toBeFocused();
  await expect(correo).toBeChecked();
  await expect(llamada).not.toBeChecked();

  await page.keyboard.press("ArrowUp", { delay: PRESS_DELAY_MS });
  await expect(llamada).toBeFocused();
  await expect(llamada).toBeChecked();

  await page.keyboard.press("Tab");
  await expect(llamada).not.toBeFocused();
});

test("a disabled item is skipped by the arrow keys", async ({ page }) => {
  await page.goto(
    `${STORYBOOK_URL}/iframe.html?id=components-radiogroup--con-deshabilitado&viewMode=story`,
  );
  const visita = page.getByRole("radio", { name: "Visita" });
  await expect(visita).toBeDisabled();

  await page.keyboard.press("Tab");
  await page.keyboard.press("End", { delay: PRESS_DELAY_MS });

  await expect(visita).not.toBeFocused();
  await expect(visita).not.toBeChecked();
});
