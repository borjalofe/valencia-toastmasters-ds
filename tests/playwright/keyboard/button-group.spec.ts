import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const STORY_URL = `${STORYBOOK_URL}/iframe.html?id=forms-buttongroup--default&viewMode=story`;

test("Tab enters the row, Enter activates the first button, Space the second and Tab leaves", async ({
  page,
}) => {
  await page.goto(STORY_URL);
  const guardar = page.getByRole("button", { name: "Guardar" });
  const cancelar = page.getByRole("button", { name: "Cancelar" });
  const aplicar = page.getByRole("button", { name: "Aplicar" });
  const estado = page.getByRole("status");
  await expect(guardar).toBeVisible();
  await expect(estado).toHaveText("Última acción: ninguna");

  await page.keyboard.press("Tab");
  await expect(guardar).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(estado).toHaveText("Última acción: Guardar");

  await page.keyboard.press("Tab");
  await expect(cancelar).toBeFocused();
  await page.keyboard.press("Space");
  await expect(estado).toHaveText("Última acción: Cancelar");

  await page.keyboard.press("Tab");
  await expect(cancelar).not.toBeFocused();
  await expect(aplicar).toBeFocused();
});
