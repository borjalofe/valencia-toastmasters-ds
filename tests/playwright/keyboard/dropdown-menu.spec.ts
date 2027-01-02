import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const STORY_URL = `${STORYBOOK_URL}/iframe.html?id=overlays-dropdownmenu--default&viewMode=story`;

test("Tab focuses the trigger, Enter opens, ArrowDown walks, Enter activates, Escape closes and Tab leaves", async ({
  page,
}) => {
  await page.goto(STORY_URL);
  const trigger = page.getByRole("button", { name: "Acciones de la reunión" });
  const siguiente = page.getByRole("button", { name: "Siguiente parada" });
  await expect(trigger).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Enter");
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();
  await expect(page.getByRole("menuitem", { name: /Editar/ })).toBeFocused();

  await page.keyboard.press("ArrowDown");
  const duplicar = page.getByRole("menuitem", { name: "Duplicar" });
  await expect(duplicar).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(menu).toBeVisible();
  await expect(page.getByRole("menuitem", { name: /Editar/ })).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(siguiente).toBeFocused();
});
