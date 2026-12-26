import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const url = (id: string) =>
  `${STORYBOOK_URL}/iframe.html?id=blocks-expander-list--${id}&viewMode=story`;

for (const id of ["default", "una-abierta", "todas-abiertas"]) {
  test(`the ${id} ExpanderList story passes axe with zero violations`, async ({ page }) => {
    await page.goto(url(id));

    await expect(page.locator("[data-slot='expander-list']")).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the ExpanderList story keeps its ARIA tree", async ({ page }) => {
  await page.goto(url("default"));

  await expect(page.locator("[data-slot='expander-list']")).toBeVisible();
  await checkAriaSnapshot(page, "expander-list");
});
