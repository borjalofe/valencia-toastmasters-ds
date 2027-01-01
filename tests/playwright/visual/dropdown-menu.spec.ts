import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

type DropdownMenuShot = {
  shot: string;
  id: string;
  args: string;
  theme: "claro" | "oscuro";
  abrirSubmenu?: boolean;
};

const SHOTS: DropdownMenuShot[] = [
  {
    shot: "dropdown-menu-default-light",
    id: "overlays-dropdownmenu--default",
    args: "defaultOpen:true",
    theme: "claro",
  },
  {
    shot: "dropdown-menu-default-dark",
    id: "overlays-dropdownmenu--default",
    args: "defaultOpen:true",
    theme: "oscuro",
  },
  {
    shot: "dropdown-menu-submenu-light",
    id: "overlays-dropdownmenu--con-submenu",
    args: "defaultOpen:true",
    theme: "claro",
    abrirSubmenu: true,
  },
  {
    shot: "dropdown-menu-destructive-light",
    id: "overlays-dropdownmenu--destructivo",
    args: "defaultOpen:true",
    theme: "claro",
  },
];

for (const { shot, id, args, theme, abrirSubmenu } of SHOTS) {
  test(`the ${shot} DropdownMenu keeps its pixels`, async ({ page }) => {
    // El contenido vive en un portal al final de body, fuera de
    // `#storybook-root`, así que la captura es la página entera.
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}&args=${args}`,
    );
    await expect(page.getByRole("menu")).toBeVisible({ timeout: 30_000 });

    if (abrirSubmenu) {
      await page.getByRole("menuitem", { name: "Enviar a" }).hover();
      await expect(page.locator('[data-slot="dropdown-menu-sub-content"]')).toBeVisible();
    }

    await expect(page).toHaveScreenshot(`${shot}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
