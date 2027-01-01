import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const DEFAULT_ID = "overlays-drawer--default";
const SNAP_ID = "overlays-drawer--snap-medio";
const TITLE = "Filtros del directorio";

function storyUrl(id: string, extra = ""): string {
  return `${STORYBOOK_URL}/iframe.html?id=${id}&viewMode=story&args=open:true${extra}`;
}

test("the Drawer story passes axe with zero violations", async ({ page }) => {
  await page.goto(storyUrl(DEFAULT_ID));

  await expect(page.getByRole("dialog", { name: TITLE })).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Drawer overlay paints --brand-scrim and both surfaces sit on the 1040 sheet layer", async ({
  page,
}) => {
  await page.goto(storyUrl(DEFAULT_ID));

  await expect(page.getByRole("dialog", { name: TITLE })).toBeVisible();

  const overlay = page.locator('[data-slot="drawer-overlay"]');
  const panel = page.locator('[data-slot="drawer-content"]');
  await expect(overlay).toHaveCSS("z-index", "1040");
  await expect(panel).toHaveCSS("z-index", "1040");

  // El scrim se compara contra el token resuelto en el mismo documento, sin
  // copiar el valor a mano: un div de sonda toma `var(--brand-scrim)`.
  const scrim = await page.evaluate(() => {
    const probe = document.createElement("div");
    probe.style.backgroundColor = "var(--brand-scrim)";
    document.body.append(probe);
    const value = getComputedStyle(probe).backgroundColor;
    probe.remove();
    return value;
  });
  await expect(overlay).toHaveCSS("background-color", scrim);
});

test("the Drawer story keeps its ARIA tree", async ({ page }) => {
  await page.goto(storyUrl(DEFAULT_ID));

  await expect(page.getByRole("dialog", { name: TITLE })).toBeVisible();
  await checkAriaSnapshot(page, "drawer");
});

test("the SnapMedio Drawer renders half the viewport with its bottom edge flush", async ({
  page,
}) => {
  await page.goto(storyUrl(SNAP_ID));

  const panel = page.locator('[data-slot="drawer-content"]');
  await expect(panel).toBeVisible();
  await expect(panel).toHaveAttribute("data-snap-point", "0.5");

  const viewport = page.viewportSize();
  expect(viewport).not.toBeNull();
  if (!viewport) {
    throw new Error("El viewport no está definido para medir el cajón");
  }

  // vaul entra deslizando el panel hasta su punto de apoyo: la caja se mide
  // cuando la animación terminó y el borde inferior ya está a ras.
  await expect
    .poll(async () => {
      const caja = await panel.boundingBox();
      return caja ? Math.abs(caja.y + caja.height - viewport.height) : Number.NaN;
    })
    .toBeLessThanOrEqual(2);

  const caja = await panel.boundingBox();
  expect(caja).not.toBeNull();
  if (!caja) {
    throw new Error("El panel del cajón no tiene caja medible contra el viewport");
  }
  expect(Math.abs(caja.height - viewport.height / 2)).toBeLessThanOrEqual(2);
  expect(Math.abs(caja.y + caja.height - viewport.height)).toBeLessThanOrEqual(2);
  expect(caja.x).toBeCloseTo(0, 0);
  expect(Math.abs(caja.width - viewport.width)).toBeLessThanOrEqual(2);
});
