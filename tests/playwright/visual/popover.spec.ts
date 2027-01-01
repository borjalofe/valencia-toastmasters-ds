import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

type PopoverShot = {
  shot: string;
  id: string;
  args: string;
  theme: "claro" | "oscuro";
};

const SHOTS: PopoverShot[] = [
  {
    shot: "popover-default-light",
    id: "overlays-popover--default",
    args: "defaultOpen:true",
    theme: "claro",
  },
  {
    shot: "popover-default-dark",
    id: "overlays-popover--default",
    args: "defaultOpen:true",
    theme: "oscuro",
  },
  {
    shot: "popover-izquierda-light",
    id: "overlays-popover--default",
    args: "defaultOpen:true;side:left",
    theme: "claro",
  },
];

for (const { shot, id, args, theme } of SHOTS) {
  test(`the ${shot} Popover keeps its pixels`, async ({ page }) => {
    // El contenido vive en un portal al final de body, fuera de
    // `#storybook-root`, así que la captura es la página entera.
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}&args=${args}`,
    );
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 30_000 });

    await expect(page).toHaveScreenshot(`${shot}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
