import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const STORY_URL = `${STORYBOOK_URL}/iframe.html?id=overlays-drawer--default&viewMode=story`;

test("Tab focuses the trigger, Enter opens the drawer, Tab reaches Cerrar and Enter closes it", async ({
  page,
}) => {
  await page.goto(STORY_URL);
  const trigger = page.getByRole("button", { name: "Abrir cajón" });
  const siguiente = page.getByRole("button", { name: "Siguiente parada" });
  await expect(trigger).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Enter");
  const drawer = page.getByRole("dialog", { name: "Filtros del directorio" });
  await expect(drawer).toBeVisible();

  // El foco entra al contenido al abrir; Tab recorre el pie y vuelve al cierre.
  const close = page.getByRole("button", { name: "Cerrar" });
  const descartar = page.getByRole("button", { name: "Descartar" });
  const guardar = page.getByRole("button", { name: "Guardar filtros" });

  await expect(close).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(descartar).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(guardar).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(drawer).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(siguiente).toBeFocused();
});

test("Escape closes the drawer and returns the focus to the trigger", async ({ page }) => {
  await page.goto(STORY_URL);
  const trigger = page.getByRole("button", { name: "Abrir cajón" });
  const siguiente = page.getByRole("button", { name: "Siguiente parada" });
  await expect(trigger).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Enter");

  const drawer = page.getByRole("dialog", { name: "Filtros del directorio" });
  await expect(drawer).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(siguiente).toBeFocused();
});
