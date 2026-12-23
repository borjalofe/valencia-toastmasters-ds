import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const STORY = (id: string) =>
  `${STORYBOOK_URL}/iframe.html?id=components-card--${id}&viewMode=story`;

test("the Card story passes axe with zero violations", async ({ page }) => {
  await page.goto(STORY("default"));

  await expect(page.locator("[data-slot='card']")).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the navy Card story passes axe with zero violations", async ({ page }) => {
  await page.goto(STORY("navy"));

  await expect(page.locator("[data-slot='card']")).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Card story keeps its ARIA tree", async ({ page }) => {
  await page.goto(STORY("default"));

  await expect(page.locator("[data-slot='card']")).toBeVisible();
  await checkAriaSnapshot(page, "card");
});

// The card renders no focusable element, so it has no keyboard spec by design.
test("the Card renders no focusable element", async ({ page }) => {
  await page.goto(STORY("default"));
  await expect(page.locator("[data-slot='card']")).toBeVisible();

  const focusable = page.locator(
    "#storybook-root a, #storybook-root button, #storybook-root input, #storybook-root select, #storybook-root textarea, #storybook-root [tabindex]",
  );
  await expect(focusable).toHaveCount(0);
});
