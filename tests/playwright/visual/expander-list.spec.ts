import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;
const STORIES = ["default", "una-abierta", "todas-abiertas"] as const;

for (const story of STORIES) {
  for (const theme of THEMES) {
    test(`the ExpanderList ${story} story matches its ${theme} golden`, async ({ page }) => {
      await page.goto(
        `${STORYBOOK_URL}/iframe.html?id=blocks-expander-list--${story}&viewMode=story&globals=theme:${theme}`,
      );

      const canvas = page.locator("#storybook-root > div").first();
      await expect(canvas).toBeVisible({ timeout: 30_000 });

      await expect(canvas).toHaveScreenshot(`expander-list-${story}-${theme}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
