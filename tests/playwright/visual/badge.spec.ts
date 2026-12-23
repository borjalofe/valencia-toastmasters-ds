import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;

const VARIANTS = ["default", "highlight", "outline", "label"] as const;

for (const variant of VARIANTS) {
  for (const theme of THEMES) {
    test(`the ${variant} Badge keeps its pixels in ${theme}`, async ({ page }) => {
      await page.goto(
        `${STORYBOOK_URL}/iframe.html?id=components-badge--${variant}&viewMode=story&globals=theme:${theme}`,
      );
      const canvas = page.locator("#storybook-root > div").first();
      // The container loads the Storybook preview chunk for every page; under
      // parallel workers the first paint can pass the 5 s default.
      await expect(canvas).toBeVisible({ timeout: 30_000 });

      await expect(canvas).toHaveScreenshot(`badge-${variant}-${theme}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
