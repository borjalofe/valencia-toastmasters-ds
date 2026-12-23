import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;

type SwitchState = { state: string; url: string };

const STATES: SwitchState[] = [
  {
    state: "default",
    url: `${STORYBOOK_URL}/iframe.html?id=components-switch--default&viewMode=story`,
  },
  {
    state: "encendido",
    url: `${STORYBOOK_URL}/iframe.html?id=components-switch--encendido&viewMode=story`,
  },
  {
    state: "deshabilitadoencendido",
    url: `${STORYBOOK_URL}/iframe.html?id=components-switch--deshabilitado-encendido&viewMode=story`,
  },
  {
    state: "deshabilitado",
    url: `${STORYBOOK_URL}/iframe.html?id=components-switch--deshabilitado&viewMode=story`,
  },
];

for (const { state, url } of STATES) {
  for (const theme of THEMES) {
    test(`the ${state} Switch keeps its pixels in the ${theme} theme`, async ({ page }) => {
      await page.goto(`${url}&globals=theme:${theme}`);
      const canvas = page.locator("#storybook-root > div").first();
      // The container loads the Storybook preview chunk for every page; under
      // parallel workers the first paint can pass the 5 s default.
      await expect(canvas).toBeVisible({ timeout: 30_000 });

      await expect(canvas).toHaveScreenshot(`switch-${state}-${theme}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
