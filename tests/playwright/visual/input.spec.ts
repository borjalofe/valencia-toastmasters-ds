import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;

type InputState = { state: string; url: string };

const STATES: InputState[] = [
  {
    state: "default",
    url: `${STORYBOOK_URL}/iframe.html?id=components-input--default&viewMode=story`,
  },
  {
    state: "invalid",
    url: `${STORYBOOK_URL}/iframe.html?id=components-input--invalido&viewMode=story`,
  },
  {
    state: "disabled",
    url: `${STORYBOOK_URL}/iframe.html?id=components-input--deshabilitado&viewMode=story`,
  },
];

for (const { state, url } of STATES) {
  for (const theme of THEMES) {
    test(`the ${state} Input keeps its pixels in the ${theme} theme`, async ({ page }) => {
      await page.goto(`${url}&globals=theme:${theme}`);
      const input = page.getByLabel("Email");
      // The container loads the Storybook preview chunk for every page; under
      // parallel workers the first paint can pass the 5 s default.
      await expect(input).toBeVisible({ timeout: 30_000 });

      await expect(input).toHaveScreenshot(`input-${state}-${theme}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
