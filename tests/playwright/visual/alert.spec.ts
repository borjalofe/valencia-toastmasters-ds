import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;

type AlertState = { state: string; url: string };

const STATES: AlertState[] = [
  {
    state: "info",
    url: `${STORYBOOK_URL}/iframe.html?id=components-alert--info&viewMode=story`,
  },
  {
    state: "exito",
    url: `${STORYBOOK_URL}/iframe.html?id=components-alert--exito&viewMode=story`,
  },
  {
    state: "advertencia",
    url: `${STORYBOOK_URL}/iframe.html?id=components-alert--advertencia&viewMode=story`,
  },
  {
    state: "destructivo",
    url: `${STORYBOOK_URL}/iframe.html?id=components-alert--destructivo&viewMode=story`,
  },
];

for (const { state, url } of STATES) {
  for (const theme of THEMES) {
    test(`the ${state} Alert keeps its pixels in the ${theme} theme`, async ({ page }) => {
      await page.goto(`${url}&globals=theme:${theme}`);
      const canvas = page.locator("#storybook-root > div").first();
      // The container loads the Storybook preview chunk for every page; under
      // parallel workers the first paint can pass the 5 s default.
      await expect(canvas).toBeVisible({ timeout: 30_000 });

      await expect(canvas).toHaveScreenshot(`alert-${state}-${theme}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
