import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const STORIES = ["default", "outline", "con-icono", "pulsado", "deshabilitado"] as const;

for (const story of STORIES) {
  test(`the ${story} Toggle story passes axe with zero violations`, async ({ page }) => {
    await page.goto(`${STORYBOOK_URL}/iframe.html?id=forms-toggle--${story}&viewMode=story`);

    await expect(
      page
        .getByRole("button", { name: "Destacar" })
        .or(page.getByRole("button", { name: "Negrita" })),
    ).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the Toggle story keeps its ARIA tree", async ({ page }) => {
  await page.goto(`${STORYBOOK_URL}/iframe.html?id=forms-toggle--default&viewMode=story`);

  await expect(page.getByRole("button", { name: "Destacar" })).toBeVisible();
  await checkAriaSnapshot(page, "toggle");
});

test("the three Toggle sizes render at least 44 px tall", async ({ page }) => {
  const heights: Record<string, number> = {};

  for (const size of ["sm", "default", "lg"] as const) {
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=forms-toggle--default&viewMode=story&args=size:${size}`,
    );
    const toggle = page.getByRole("button", { name: "Destacar" });
    await expect(toggle).toBeVisible();
    const box = await toggle.boundingBox();
    expect(box).not.toBeNull();
    const height = Math.round(box?.height ?? 0);
    heights[size] = height;
    expect(height).toBeGreaterThanOrEqual(44);
  }

  console.log(`Toggle heights: ${JSON.stringify(heights)}`);
});
