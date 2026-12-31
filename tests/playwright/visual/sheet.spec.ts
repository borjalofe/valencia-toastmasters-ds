import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

type SheetShot = {
  shot: string;
  id: string;
  title: string;
  theme: "claro" | "oscuro";
};

const SHOTS: SheetShot[] = [
  {
    shot: "sheet-right-light",
    id: "overlays-sheet--derecha",
    title: "Filtros del directorio",
    theme: "claro",
  },
  {
    shot: "sheet-right-dark",
    id: "overlays-sheet--derecha",
    title: "Filtros del directorio",
    theme: "oscuro",
  },
  {
    shot: "sheet-left-light",
    id: "overlays-sheet--izquierda",
    title: "Historial de evaluaciones",
    theme: "claro",
  },
  {
    shot: "sheet-bottom-dark",
    id: "overlays-sheet--inferior",
    title: "Elegí una mesa",
    theme: "oscuro",
  },
];

for (const { shot, id, title, theme } of SHOTS) {
  test(`the ${shot} Sheet keeps its pixels`, async ({ page }) => {
    // El panel vive en un portal al final de body, fuera de `#storybook-root`,
    // así que la captura es la página entera: el telón `--brand-scrim` sobre la
    // story y el panel anclado a su borde.
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}&args=open:true`,
    );
    await expect(page.getByRole("dialog", { name: title })).toBeVisible({ timeout: 30_000 });

    await expect(page).toHaveScreenshot(`${shot}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
