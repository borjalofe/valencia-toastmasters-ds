import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const STORIES = ["default", "rango", "vertical", "deshabilitado"] as const;

for (const story of STORIES) {
  test(`the ${story} Slider story passes axe with zero violations`, async ({ page }) => {
    await page.goto(`${STORYBOOK_URL}/iframe.html?id=forms-slider--${story}&viewMode=story`);

    await expect(page.getByRole("slider").first()).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the Slider story keeps its ARIA tree", async ({ page }) => {
  await page.goto(`${STORYBOOK_URL}/iframe.html?id=forms-slider--default&viewMode=story`);

  await expect(page.getByRole("slider", { name: "Volumen" })).toBeVisible();
  await checkAriaSnapshot(page, "slider");
});

test("the thumb draws 20 px inside a 44 px touch area", async ({ page }) => {
  await page.goto(`${STORYBOOK_URL}/iframe.html?id=forms-slider--default&viewMode=story`);

  const thumb = page.getByRole("slider", { name: "Volumen" });
  await expect(thumb).toBeVisible();
  const touch = await thumb.boundingBox();
  const drawn = await page.locator("[data-slot='slider-thumb-indicator']").boundingBox();

  expect(touch).not.toBeNull();
  expect(drawn).not.toBeNull();
  expect({ width: Math.round(touch?.width ?? 0), height: Math.round(touch?.height ?? 0) }).toEqual({
    width: 44,
    height: 44,
  });
  expect({ width: Math.round(drawn?.width ?? 0), height: Math.round(drawn?.height ?? 0) }).toEqual({
    width: 20,
    height: 20,
  });
});
