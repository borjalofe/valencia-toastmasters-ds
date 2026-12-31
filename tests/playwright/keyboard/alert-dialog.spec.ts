import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const STORY_URL = `${STORYBOOK_URL}/iframe.html?id=overlays-alertdialog--default&viewMode=story`;

test("Enter opens the alert dialog on cancel, Tab reaches the action and Escape returns focus to the trigger", async ({
  page,
}) => {
  await page.goto(STORY_URL);
  const trigger = page.getByRole("button", { name: "Dar de baja la inscripción" });
  const siguiente = page.getByRole("button", { name: "Siguiente parada" });
  await expect(trigger).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Enter");
  const dialog = page.getByRole("alertdialog", { name: "¿Dar de baja la inscripción?" });
  await expect(dialog).toBeVisible();

  const cancel = page.getByRole("button", { name: "Conservar mi lugar" });
  const action = page.getByRole("button", { name: "Dar de baja" });

  await expect(cancel).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(action).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(cancel).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(action).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(siguiente).toBeFocused();
});
