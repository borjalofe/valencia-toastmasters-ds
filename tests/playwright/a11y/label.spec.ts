import { expect, type Page, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y } from "../utils/axe";

/** Canonical story of the label; the id follows Components/Label. */
const LABEL_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-label--default&viewMode=story`;

/**
 * Storybook's a11y addon injects its own axe-core in the preview document and
 * runs it on every story render. @axe-core/playwright injects a second copy;
 * when the two overlap axe-core throws "Result for unknown rule" and the run
 * is lost. Wait for the addon's copy to appear and finish its automatic run so
 * the shared checkA11y audits the story alone.
 */
async function waitForStorybookA11yRun(page: Page): Promise<void> {
  await page.waitForFunction(
    () => typeof (window as { axe?: { run?: unknown } }).axe?.run === "function",
  );
  await page.waitForTimeout(1_500);
}

test("the Label story passes axe with zero violations", async ({ page }) => {
  await page.goto(LABEL_STORY_URL);

  await expect(page.getByLabel("Email")).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Label story keeps its ARIA tree", async ({ page }) => {
  await page.goto(LABEL_STORY_URL);

  await expect(page.getByLabel("Email")).toBeVisible();
  await checkAriaSnapshot(page, "label");
});
