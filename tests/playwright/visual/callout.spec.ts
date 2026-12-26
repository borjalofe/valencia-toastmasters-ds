import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;
const STORIES = ["info", "success", "warning", "highlight", "con-cta"] as const;

for (const story of STORIES) {
  for (const theme of THEMES) {
    test(`the Callout ${story} story matches its ${theme} golden`, async ({ page }) => {
      await page.goto(
        `${STORYBOOK_URL}/iframe.html?id=blocks-callout--${story}&viewMode=story&globals=theme:${theme}`,
      );

      const canvas = page.locator("#storybook-root > div").first();
      await expect(canvas).toBeVisible({ timeout: 30_000 });

      await expect(canvas).toHaveScreenshot(`callout-${story}-${theme}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
