import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;

type CheckboxState = { state: string; url: string };

const STATES: CheckboxState[] = [
  {
    state: "default",
    url: `${STORYBOOK_URL}/iframe.html?id=components-checkbox--default&viewMode=story`,
  },
  {
    state: "marcado",
    url: `${STORYBOOK_URL}/iframe.html?id=components-checkbox--marcado&viewMode=story`,
  },
  {
    state: "indeterminado",
    url: `${STORYBOOK_URL}/iframe.html?id=components-checkbox--indeterminado&viewMode=story`,
  },
  {
    state: "deshabilitado",
    url: `${STORYBOOK_URL}/iframe.html?id=components-checkbox--deshabilitado&viewMode=story`,
  },
];

for (const { state, url } of STATES) {
  for (const theme of THEMES) {
    test(`the ${state} Checkbox keeps its pixels in the ${theme} theme`, async ({ page }) => {
      await page.goto(`${url}&globals=theme:${theme}`);
      const canvas = page.locator("#storybook-root > div").first();
      // The container loads the Storybook preview chunk for every page; under
      // parallel workers the first paint can pass the 5 s default.
      await expect(canvas).toBeVisible({ timeout: 30_000 });

      await expect(canvas).toHaveScreenshot(`checkbox-${state}-${theme}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
