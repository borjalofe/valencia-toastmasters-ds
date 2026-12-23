import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;

type TextareaState = { state: string; url: string };

const STATES: TextareaState[] = [
  {
    state: "default",
    url: `${STORYBOOK_URL}/iframe.html?id=components-textarea--default&viewMode=story`,
  },
  {
    state: "valorlargo",
    url: `${STORYBOOK_URL}/iframe.html?id=components-textarea--valor-largo&viewMode=story`,
  },
  {
    state: "invalido",
    url: `${STORYBOOK_URL}/iframe.html?id=components-textarea--invalido&viewMode=story`,
  },
  {
    state: "deshabilitado",
    url: `${STORYBOOK_URL}/iframe.html?id=components-textarea--deshabilitado&viewMode=story`,
  },
];

for (const { state, url } of STATES) {
  for (const theme of THEMES) {
    test(`the ${state} Textarea keeps its pixels in the ${theme} theme`, async ({ page }) => {
      await page.goto(`${url}&globals=theme:${theme}`);
      const canvas = page.locator("#storybook-root > div").first();
      // The container loads the Storybook preview chunk for every page; under
      // parallel workers the first paint can pass the 5 s default.
      await expect(canvas).toBeVisible({ timeout: 30_000 });

      await expect(canvas).toHaveScreenshot(`textarea-${state}-${theme}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
