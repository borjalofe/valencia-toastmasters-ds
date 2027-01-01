import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

type DrawerShot = {
  shot: string;
  id: string;
  theme: "claro" | "oscuro";
};

const SHOTS: DrawerShot[] = [
  {
    shot: "drawer-default-light",
    id: "overlays-drawer--default",
    theme: "claro",
  },
  {
    shot: "drawer-default-dark",
    id: "overlays-drawer--default",
    theme: "oscuro",
  },
  {
    shot: "drawer-snap-light",
    id: "overlays-drawer--snap-medio",
    theme: "claro",
  },
  {
    shot: "drawer-snap-dark",
    id: "overlays-drawer--snap-medio",
    theme: "oscuro",
  },
];

for (const { shot, id, theme } of SHOTS) {
  test(`the ${shot} Drawer keeps its pixels`, async ({ page }) => {
    // El cajón vive en un portal al final de body, fuera de `#storybook-root`,
    // así que la captura es la página entera: el telón `--brand-scrim` sobre la
    // story y el panel anclado al borde inferior.
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}&args=open:true`,
    );
    await expect(page.getByRole("dialog", { name: "Filtros del directorio" })).toBeVisible({
      timeout: 30_000,
    });

    await expect(page).toHaveScreenshot(`${shot}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
