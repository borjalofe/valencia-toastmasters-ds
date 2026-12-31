import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const STORY_URL = `${STORYBOOK_URL}/iframe.html?id=overlays-sheet--derecha&viewMode=story`;

test("Tab focuses the trigger, Enter opens the sheet, Tab cycles inside and Escape closes it", async ({
  page,
}) => {
  await page.goto(STORY_URL);
  const trigger = page.getByRole("button", { name: "Abrir panel" });
  const siguiente = page.getByRole("button", { name: "Siguiente parada" });
  await expect(trigger).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Enter");
  const sheet = page.getByRole("dialog", { name: "Filtros del directorio" });
  await expect(sheet).toBeVisible();

  const close = page.getByRole("button", { name: "Cerrar" });
  const descartar = page.getByRole("button", { name: "Descartar" });
  const aplicar = page.getByRole("button", { name: "Aplicar" });

  await expect(close).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(descartar).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(aplicar).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(aplicar).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(siguiente).toBeFocused();
});
