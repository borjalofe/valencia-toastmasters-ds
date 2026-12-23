import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const STORY = (id: string) =>
  `${STORYBOOK_URL}/iframe.html?id=components-alert--${id}&viewMode=story`;

test("the Alert status story passes axe with zero violations", async ({ page }) => {
  await page.goto(STORY("info"));

  await expect(page.getByRole("status")).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Alert destructive story passes axe with zero violations", async ({ page }) => {
  await page.goto(STORY("destructivo"));

  await expect(page.getByRole("alert")).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Alert status story keeps its ARIA tree", async ({ page }) => {
  await page.goto(STORY("info"));

  await expect(page.getByRole("status")).toBeVisible();
  await checkAriaSnapshot(page, "alert");
});

// The alert renders no focusable element, so it has no keyboard spec by design.
test("the Alert renders no focusable element", async ({ page }) => {
  await page.goto(STORY("info"));
  await expect(page.getByRole("status")).toBeVisible();

  const focusable = page.locator(
    "#storybook-root a, #storybook-root button, #storybook-root input, #storybook-root select, #storybook-root textarea, #storybook-root [tabindex]",
  );
  await expect(focusable).toHaveCount(0);
});
