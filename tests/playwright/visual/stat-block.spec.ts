import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;
const STORIES = ["default", "dos-cifras", "una-cifra", "navy"] as const;

for (const story of STORIES) {
  for (const theme of THEMES) {
    test(`the StatBlock ${story} story matches its ${theme} golden`, async ({ page }) => {
      await page.goto(
        `${STORYBOOK_URL}/iframe.html?id=blocks-stat-block--${story}&viewMode=story&globals=theme:${theme}`,
      );

      const canvas = page.locator("#storybook-root > div").first();
      await expect(canvas).toBeVisible({ timeout: 30_000 });

      await expect(canvas).toHaveScreenshot(`stat-block-${story}-${theme}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
