import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

type SheetLado = {
  story: string;
  id: string;
  title: string;
  side: "top" | "right" | "bottom" | "left";
};

const DERECHA: SheetLado = {
  story: "derecha",
  id: "overlays-sheet--derecha",
  title: "Filtros del directorio",
  side: "right",
};

const IZQUIERDA: SheetLado = {
  story: "izquierda",
  id: "overlays-sheet--izquierda",
  title: "Historial de evaluaciones",
  side: "left",
};

const INFERIOR: SheetLado = {
  story: "inferior",
  id: "overlays-sheet--inferior",
  title: "Elegí una mesa",
  side: "bottom",
};

const LADOS: SheetLado[] = [DERECHA, IZQUIERDA, INFERIOR];

function storyUrl(id: string, extra = ""): string {
  return `${STORYBOOK_URL}/iframe.html?id=${id}&viewMode=story&args=open:true${extra}`;
}

test("the Sheet story passes axe with zero violations", async ({ page }) => {
  await page.goto(storyUrl(DERECHA.id));

  await expect(page.getByRole("dialog", { name: DERECHA.title })).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Sheet overlay and content sit on the 1040 sheet layer", async ({ page }) => {
  await page.goto(storyUrl(DERECHA.id));

  await expect(page.getByRole("dialog", { name: DERECHA.title })).toBeVisible();
  await expect(page.locator('[data-slot="sheet-overlay"]')).toHaveCSS("z-index", "1040");
  await expect(page.locator('[data-slot="sheet-content"]')).toHaveCSS("z-index", "1040");
});

test("the Sheet story keeps its ARIA tree", async ({ page }) => {
  await page.goto(storyUrl(DERECHA.id));

  await expect(page.getByRole("dialog", { name: DERECHA.title })).toBeVisible();
  await checkAriaSnapshot(page, "sheet");
});

for (const lado of LADOS) {
  test(`the ${lado.story} Sheet touches its edge of the viewport`, async ({ page }) => {
    await page.goto(storyUrl(lado.id));

    const panel = page.locator('[data-slot="sheet-content"]');
    await expect(panel).toBeVisible();
    await expect(panel).toHaveAttribute("data-side", lado.side);

    // La entrada desliza el panel desde su borde: la caja se mide cuando la
    // animación terminó y `translate` vuelve a `none`, que es la posición base.
    await expect
      .poll(async () => panel.evaluate((el) => getComputedStyle(el).translate))
      .toBe("none");

    const caja = await panel.boundingBox();
    const viewport = page.viewportSize();
    expect(caja).not.toBeNull();
    expect(viewport).not.toBeNull();
    if (!caja || !viewport) {
      throw new Error(`El panel ${lado.story} no tiene caja medible contra el viewport`);
    }

    if (lado.side === "right") {
      expect(caja.x + caja.width).toBeCloseTo(viewport.width, 0);
      expect(caja.y).toBeCloseTo(0, 0);
      expect(caja.height).toBeCloseTo(viewport.height, 0);
      expect(caja.width).toBeGreaterThanOrEqual(300);
      expect(caja.width).toBeLessThanOrEqual(viewport.width);
    }
    if (lado.side === "left") {
      expect(caja.x).toBeCloseTo(0, 0);
      expect(caja.y).toBeCloseTo(0, 0);
      expect(caja.height).toBeCloseTo(viewport.height, 0);
      expect(caja.width).toBeLessThanOrEqual(viewport.width);
    }
    if (lado.side === "bottom") {
      expect(caja.y + caja.height).toBeCloseTo(viewport.height, 0);
      expect(caja.x).toBeCloseTo(0, 0);
      expect(caja.width).toBeCloseTo(viewport.width, 0);
      expect(caja.height).toBeGreaterThan(0);
      expect(caja.height).toBeLessThanOrEqual(viewport.height * 0.8 + 1);
    }
  });
}
