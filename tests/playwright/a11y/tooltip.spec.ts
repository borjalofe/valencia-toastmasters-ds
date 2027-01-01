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
  const content = page.locator('[data-slot="tooltip-content"]');
  await expect(content).toBeVisible();
  await expect.poll(async () => content.evaluate((el) => getComputedStyle(el).scale)).toBe("none");
  return content;
}

test("the Tooltip story passes axe with zero violations", async ({ page }) => {
  await page.goto(storyUrl("overlays-tooltip--default", "defaultOpen:true"));

  await expect(page.locator('[data-slot="tooltip-content"]')).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Tooltip story keeps its ARIA tree", async ({ page }) => {
  await page.goto(storyUrl("overlays-tooltip--default", "defaultOpen:true"));

  await expect(page.locator('[data-slot="tooltip-content"]')).toBeVisible();
  await checkAriaSnapshot(page, "tooltip");
});

test("the Tooltip content carries role tooltip, links aria-describedby and sits on the 1030 layer", async ({
  page,
}) => {
  await page.goto(storyUrl("overlays-tooltip--default", "defaultOpen:true"));

  const content = await waitForOpenContent(page);
  await expect(content).toHaveAttribute("role", "tooltip");
  await expect(content).toHaveCSS("z-index", "1030");

  const trigger = page.getByRole("button", { name: "Copiar enlace" });
  const id = await content.getAttribute("id");
  expect(id).toBeTruthy();
  await expect(trigger).toHaveAttribute("aria-describedby", id ?? "");
  await expect(trigger).toHaveAccessibleName("Copiar enlace");
});

test("the Tooltip content has no focusable element inside", async ({ page }) => {
  await page.goto(storyUrl("overlays-tooltip--default", "defaultOpen:true"));

  const content = await waitForOpenContent(page);
  const enfocables = await content.evaluate(
    (elemento, selector) => elemento.querySelectorAll(selector).length,
    FOCUSABLE_SELECTOR,
  );
  expect(enfocables).toBe(0);
});
