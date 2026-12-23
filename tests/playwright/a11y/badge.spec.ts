import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const STORY = (id: string) =>
  `${STORYBOOK_URL}/iframe.html?id=components-badge--${id}&viewMode=story`;

for (const id of ["default", "highlight", "outline", "label"]) {
  test(`the ${id} Badge story passes axe with zero violations`, async ({ page }) => {
    await page.goto(STORY(id));

    await expect(page.locator("[data-slot='badge']")).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the Badge story keeps its ARIA tree", async ({ page }) => {
  await page.goto(STORY("default"));

  await expect(page.locator("[data-slot='badge']")).toBeVisible();
  await checkAriaSnapshot(page, "badge");
});

// The badge is not interactive, so it has no keyboard spec by design.
test("the Badge renders no focusable element", async ({ page }) => {
  await page.goto(STORY("default"));
  await expect(page.locator("[data-slot='badge']")).toBeVisible();

  const focusable = page.locator(
    "#storybook-root a, #storybook-root button, #storybook-root input, #storybook-root select, #storybook-root textarea, #storybook-root [tabindex]",
  );
  await expect(focusable).toHaveCount(0);
});
