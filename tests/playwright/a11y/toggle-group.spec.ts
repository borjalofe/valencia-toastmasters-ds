import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const STORIES = ["simple", "multiple", "unido", "deshabilitado"] as const;
const SIMPLE_URL = `${STORYBOOK_URL}/iframe.html?id=forms-togglegroup--simple&viewMode=story`;

for (const story of STORIES) {
  test(`the ${story} ToggleGroup story passes axe with zero violations`, async ({ page }) => {
    await page.goto(`${STORYBOOK_URL}/iframe.html?id=forms-togglegroup--${story}&viewMode=story`);

    await expect(page.getByRole("group", { name: "Formato de texto" })).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the ToggleGroup story keeps its ARIA tree", async ({ page }) => {
  await page.goto(SIMPLE_URL);

  await expect(page.getByRole("group", { name: "Formato de texto" })).toBeVisible();
  await checkAriaSnapshot(page, "toggle-group");
});

test("the ToggleGroup keeps a single tab stop inside the group", async ({ page }) => {
  await page.goto(SIMPLE_URL);

  const group = page.getByRole("group", { name: "Formato de texto" });
  await expect(group).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Negrita" })).toBeFocused();

  const stops = await group.locator('[tabindex="0"]').count();
  console.log(`ToggleGroup [tabindex="0"] inside group: ${stops}`);
  expect(stops).toBe(1);
});

test("the three ToggleGroup sizes render at least 44 px tall", async ({ page }) => {
  const heights: Record<string, number> = {};

  for (const size of ["sm", "default", "lg"] as const) {
    await page.goto(`${SIMPLE_URL}&args=size:${size}`);
    const item = page.getByRole("button", { name: "Negrita" });
    await expect(item).toBeVisible();
    const box = await item.boundingBox();
    expect(box).not.toBeNull();
    const height = Math.round(box?.height ?? 0);
    heights[size] = height;
    expect(height).toBeGreaterThanOrEqual(44);
  }

  console.log(`ToggleGroup heights: ${JSON.stringify(heights)}`);
});
