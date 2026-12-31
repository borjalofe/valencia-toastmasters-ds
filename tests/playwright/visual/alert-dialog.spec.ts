import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

type AlertDialogShot = {
  shot: string;
  theme: "claro" | "oscuro";
};

const SHOTS: AlertDialogShot[] = [
  { shot: "alert-dialog-default-light", theme: "claro" },
  { shot: "alert-dialog-default-dark", theme: "oscuro" },
];

for (const { shot, theme } of SHOTS) {
  test(`the ${shot} AlertDialog keeps its pixels`, async ({ page }) => {
    // El diálogo abierto vive en un portal al final de body, fuera de
    // `#storybook-root`, así que la captura es la página entera: incluye el
    // telón `--brand-scrim` sobre la story y el contenido centrado encima.
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=overlays-alertdialog--default&viewMode=story&globals=theme:${theme}&args=open:true`,
    );
    await expect(
      page.getByRole("alertdialog", { name: "¿Dar de baja la inscripción?" }),
    ).toBeVisible({ timeout: 30_000 });

    await expect(page).toHaveScreenshot(`${shot}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
