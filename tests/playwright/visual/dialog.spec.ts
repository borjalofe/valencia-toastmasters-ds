import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

type DialogShot = {
  shot: string;
  theme: "claro" | "oscuro";
};

const SHOTS: DialogShot[] = [
  { shot: "dialog-default-light", theme: "claro" },
  { shot: "dialog-default-dark", theme: "oscuro" },
];

for (const { shot, theme } of SHOTS) {
  test(`the ${shot} Dialog keeps its pixels`, async ({ page }) => {
    // El diálogo abierto vive en un portal al final de body, fuera de
    // `#storybook-root`, así que la captura es la página entera: incluye el
    // telón `--brand-scrim` sobre la story y el contenido centrado encima.
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=overlays-dialog--default&viewMode=story&globals=theme:${theme}&args=open:true`,
    );
    await expect(page.getByRole("dialog", { name: "Reservá tu lugar" })).toBeVisible({
      timeout: 30_000,
    });

    await expect(page).toHaveScreenshot(`${shot}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
