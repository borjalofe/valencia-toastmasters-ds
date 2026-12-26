import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;
const STORIES = ["vertical", "con-error"] as const;

for (const story of STORIES) {
  for (const theme of THEMES) {
    test(`the Field ${story} story matches its ${theme} golden`, async ({ page }) => {
      await page.goto(
        `${STORYBOOK_URL}/iframe.html?id=forms-field--${story}&viewMode=story&globals=theme:${theme}`,
      );

      const canvas = page.locator("#storybook-root > div").first();
      await expect(canvas).toBeVisible({ timeout: 30_000 });

      await expect(canvas).toHaveScreenshot(`field-${story}-${theme}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
