import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

type HoverCardShot = {
  shot: string;
  theme: "claro" | "oscuro";
};

const SHOTS: HoverCardShot[] = [
  { shot: "hover-card-default-light", theme: "claro" },
  { shot: "hover-card-default-dark", theme: "oscuro" },
];

for (const { shot, theme } of SHOTS) {
  test(`the ${shot} HoverCard keeps its pixels`, async ({ page }) => {
    // El contenido vive en un portal al final de body, fuera de
    // `#storybook-root`, así que la captura es la página entera.
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=overlays-hovercard--default&viewMode=story&globals=theme:${theme}&args=defaultOpen:true`,
    );
    await expect(page.locator('[data-slot="hover-card-content"]')).toBeVisible({
      timeout: 30_000,
    });

    await expect(page).toHaveScreenshot(`${shot}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
