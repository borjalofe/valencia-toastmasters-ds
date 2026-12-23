import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

/** Canonical story of the multi-line field; the id follows Components/Textarea. */
const TEXTAREA_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-textarea--default&viewMode=story`;
const LONG_VALUE_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-textarea--valor-largo&viewMode=story`;

test("the Textarea story passes axe with zero violations", async ({ page }) => {
  await page.goto(TEXTAREA_STORY_URL);

  await expect(page.getByLabel("Mensaje")).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the Textarea story keeps its ARIA tree", async ({ page }) => {
  await page.goto(TEXTAREA_STORY_URL);

  await expect(page.getByLabel("Mensaje")).toBeVisible();
  await checkAriaSnapshot(page, "textarea");
});

test("a long value scrolls inside the field instead of growing it", async ({ page }) => {
  await page.goto(LONG_VALUE_STORY_URL);

  const textarea = page.getByLabel("Mensaje");
  await expect(textarea).toBeVisible();
  const metrics = await textarea.evaluate((element) => ({
    scrollHeight: element.scrollHeight,
    clientHeight: element.clientHeight,
  }));
  expect(metrics.scrollHeight).toBeGreaterThan(metrics.clientHeight);

  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});
