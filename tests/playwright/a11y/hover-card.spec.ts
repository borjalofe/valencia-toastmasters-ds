import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

function storyUrl(id: string, args: string): string {
  return `${STORYBOOK_URL}/iframe.html?id=${id}&viewMode=story&args=${args}`;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** La entrada anima opacidad y escala: se espera a que `scale` vuelva a none. */
async function waitForOpenContent(page: import("@playwright/test").Page) {
  const content = page.locator('[data-slot="hover-card-content"]');
  await expect(content).toBeVisible();
  await expect.poll(async () => content.evaluate((el) => getComputedStyle(el).scale)).toBe("none");
  return content;
}

test("the HoverCard story passes axe with zero violations", async ({ page }) => {
  await page.goto(storyUrl("overlays-hovercard--default", "defaultOpen:true"));

  await expect(page.locator('[data-slot="hover-card-content"]')).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the HoverCard story keeps its ARIA tree", async ({ page }) => {
  await page.goto(storyUrl("overlays-hovercard--default", "defaultOpen:true"));

  await expect(page.locator('[data-slot="hover-card-content"]')).toBeVisible();
  await checkAriaSnapshot(page, "hover-card");
});

test("the HoverCard content sits on the 1030 layer and writes the requested side", async ({
  page,
}) => {
  await page.goto(storyUrl("overlays-hovercard--default", "defaultOpen:true"));

  const content = await waitForOpenContent(page);
  await expect(content).toHaveCSS("z-index", "1030");
  await expect(content).toHaveAttribute("data-side", "bottom");

  await page.goto(storyUrl("overlays-hovercard--lado-derecho", "defaultOpen:true"));
  const derecha = await waitForOpenContent(page);
  await expect(derecha).toHaveAttribute("data-side", "right");
});

for (const id of [
  "overlays-hovercard--default",
  "overlays-hovercard--con-texto-duplicado",
  "overlays-hovercard--lado-derecho",
]) {
  test(`the ${id} HoverCard has no focusable element inside its content`, async ({ page }) => {
    await page.goto(storyUrl(id, "defaultOpen:true"));

    const content = await waitForOpenContent(page);
    const enfocables = await content.evaluate(
      (elemento, selector) => elemento.querySelectorAll(selector).length,
      FOCUSABLE_SELECTOR,
    );
    expect(enfocables).toBe(0);
  });
}

test("the ConTextoDuplicado HoverCard repeats its text outside the content", async ({ page }) => {
  await page.goto(storyUrl("overlays-hovercard--con-texto-duplicado", "defaultOpen:true"));

  await expect(page.locator('[data-slot="hover-card-content"]')).toBeVisible();
  const menciones = await page
    .getByText(
      "Coordina el cronometraje de la reunión del primer jueves y avisa cuando el discurso pasa de los siete minutos.",
    )
    .count();
  expect(menciones).toBeGreaterThan(1);
});
