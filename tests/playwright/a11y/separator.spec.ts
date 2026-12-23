import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const STORY = (id: string) =>
  `${STORYBOOK_URL}/iframe.html?id=components-separator--${id}&viewMode=story`;

for (const id of ["default", "semantico", "vertical", "vertical-semantico"]) {
  test(`the ${id} Separator story passes axe with zero violations`, async ({ page }) => {
    await page.goto(STORY(id));

    await expect(page.locator("[data-slot='separator']").first()).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the semantic Separator story keeps its ARIA tree", async ({ page }) => {
  await page.goto(STORY("semantico"));

  await expect(page.locator("[data-slot='separator']").first()).toBeVisible();
  await checkAriaSnapshot(page, "separator");
});

// The separator renders no focusable element, so it has no keyboard spec by design.
test("the Separator renders no focusable element", async ({ page }) => {
  await page.goto(STORY("default"));
  await expect(page.locator("[data-slot='separator']").first()).toBeVisible();

  const focusable = page.locator(
    "#storybook-root a, #storybook-root button, #storybook-root input, #storybook-root select, #storybook-root textarea, #storybook-root [tabindex]",
  );
  await expect(focusable).toHaveCount(0);
});
