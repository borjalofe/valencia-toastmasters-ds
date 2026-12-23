import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;
const STATS = ["reposo", "hover"] as const;

type CardVariant = { variant: string; url: string };

const VARIANTS: CardVariant[] = [
  {
    variant: "default",
    url: `${STORYBOOK_URL}/iframe.html?id=components-card--default&viewMode=story`,
  },
  {
    variant: "navy",
    url: `${STORYBOOK_URL}/iframe.html?id=components-card--navy&viewMode=story`,
  },
];

for (const { variant, url } of VARIANTS) {
  for (const stat of STATS) {
    for (const theme of THEMES) {
      test(`the ${variant} Card keeps its pixels in ${stat} and ${theme}`, async ({ page }) => {
        await page.goto(`${url}&globals=theme:${theme}`);
        const canvas = page.locator("#storybook-root > div").first();
        // The container loads the Storybook preview chunk for every page; under
        // parallel workers the first paint can pass the 5 s default.
        await expect(canvas).toBeVisible({ timeout: 30_000 });
        if (stat === "hover") {
          await canvas.hover();
        }

        await expect(canvas).toHaveScreenshot(`card-${variant}-${stat}-${theme}.png`, {
          maxDiffPixelRatio: 0,
          animations: "disabled",
        });
      });
    }
  }
}
