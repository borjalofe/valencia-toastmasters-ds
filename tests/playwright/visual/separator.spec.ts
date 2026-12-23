import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;

const STORIES = [
  { orientation: "horizontal", id: "default" },
  { orientation: "vertical", id: "vertical" },
] as const;

for (const { orientation, id } of STORIES) {
  for (const theme of THEMES) {
    test(`the ${orientation} Separator keeps its pixels in ${theme}`, async ({ page }) => {
      await page.goto(
        `${STORYBOOK_URL}/iframe.html?id=components-separator--${id}&viewMode=story&globals=theme:${theme}`,
      );
      const canvas = page.locator("#storybook-root > div").first();
      // The container loads the Storybook preview chunk for every page; under
      // parallel workers the first paint can pass the 5 s default.
      await expect(canvas).toBeVisible({ timeout: 30_000 });

      await expect(canvas).toHaveScreenshot(`separator-${orientation}-${theme}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
