import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

function storyUrl(id: string, args: string): string {
  return `${STORYBOOK_URL}/iframe.html?id=${id}&viewMode=story&args=${args}`;
}

/** La entrada anima opacidad y escala: la caja se mide cuando `scale` vuelve a none. */
async function waitForOpenContent(page: import("@playwright/test").Page, selector: string) {
  const content = page.locator(selector);
  await expect(content).toBeVisible();
  await expect.poll(async () => content.evaluate((el) => getComputedStyle(el).scale)).toBe("none");
  return content;
}

test("the Popover story passes axe with zero violations", async ({ page }) => {
  await page.goto(storyUrl("overlays-popover--default", "defaultOpen:true"));

  await expect(page.getByRole("dialog")).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Popover story keeps its ARIA tree", async ({ page }) => {
  await page.goto(storyUrl("overlays-popover--default", "defaultOpen:true"));

  await expect(page.getByRole("dialog")).toBeVisible();
  await checkAriaSnapshot(page, "popover");
});

test("the Popover content sits on the 1000 layer and writes the requested side", async ({
  page,
}) => {
  await page.goto(storyUrl("overlays-popover--default", "defaultOpen:true;side:bottom"));

  const content = await waitForOpenContent(page, '[data-slot="popover-content"]');
  await expect(content).toHaveCSS("z-index", "1000");
  await expect(content).toHaveAttribute("data-side", "bottom");

  await page.goto(storyUrl("overlays-popover--default", "defaultOpen:true;side:left"));
  const izquierda = await waitForOpenContent(page, '[data-slot="popover-content"]');
  await expect(izquierda).toHaveAttribute("data-side", "left");
});

test("the popover lands below the trigger with side bottom and at its right with side right", async ({
  page,
}) => {
  await page.goto(storyUrl("overlays-popover--default", "defaultOpen:true;side:bottom"));

  const trigger = page.getByRole("button", { name: "Abrir filtros" });
  const content = await waitForOpenContent(page, '[data-slot="popover-content"]');
  const cajaTrigger = await trigger.boundingBox();
  const cajaContenido = await content.boundingBox();
  if (!cajaTrigger || !cajaContenido) {
    throw new Error("El trigger o el contenido de Popover no tienen caja medible");
  }
  expect(cajaContenido.y).toBeGreaterThanOrEqual(cajaTrigger.y + cajaTrigger.height);
  expect(cajaContenido.y).toBeCloseTo(cajaTrigger.y + cajaTrigger.height + 4, 0);

  await page.goto(storyUrl("overlays-popover--default", "defaultOpen:true;side:right"));
  const derecha = await waitForOpenContent(page, '[data-slot="popover-content"]');
  const cajaDerecha = await derecha.boundingBox();
  if (!cajaDerecha) {
    throw new Error("El contenido de Popover con side right no tiene caja medible");
  }
  expect(cajaDerecha.x).toBeGreaterThanOrEqual(cajaTrigger.x + cajaTrigger.width);
  expect(cajaDerecha.x).toBeCloseTo(cajaTrigger.x + cajaTrigger.width + 4, 0);
});

test("the CercaDelBorde popover stays inside the viewport with collisionPadding 8", async ({
  page,
}) => {
  await page.goto(storyUrl("overlays-popover--cerca-del-borde", "defaultOpen:true"));

  const content = await waitForOpenContent(page, '[data-slot="popover-content"]');
  const caja = await content.boundingBox();
  const viewport = page.viewportSize();
  if (!caja || !viewport) {
    throw new Error("El popover CercaDelBorde no tiene caja medible contra el viewport");
  }
  expect(caja.x).toBeGreaterThanOrEqual(0);
  expect(caja.y).toBeGreaterThanOrEqual(0);
  expect(caja.x + caja.width).toBeLessThanOrEqual(viewport.width);
  expect(caja.y + caja.height).toBeLessThanOrEqual(viewport.height);
  expect(caja.x).toBeLessThan(viewport.width - 100);
});
