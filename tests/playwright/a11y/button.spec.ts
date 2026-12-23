import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

/** Canonical story of the reference component; the id follows Components/Button. */
const BUTTON_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-button--default&viewMode=story`;

test("the Button story passes axe with zero violations", async ({ page }) => {
  await page.goto(BUTTON_STORY_URL);

  await expect(page.getByRole("button", { name: "Inscribirme" })).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Button story keeps its ARIA tree", async ({ page }) => {
  await page.goto(BUTTON_STORY_URL);

  await expect(page.getByRole("button", { name: "Inscribirme" })).toBeVisible();
  await checkAriaSnapshot(page, "button");
});
