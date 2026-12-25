import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const VARIANTS = [
  "default",
  "destructive",
  "outline",
  "secondary",
  "tertiary",
  "ghost",
  "link",
] as const;
const THEMES = ["claro", "oscuro"] as const;

type ButtonState = { state: string; url: string; role: "button" | "link" };

const VARIANT_STATES: ButtonState[] = VARIANTS.map((variant) => ({
  state: variant,
  url: `${STORYBOOK_URL}/iframe.html?id=components-button--default&viewMode=story&args=variant:${variant}`,
  role: "button",
}));

const STATES: ButtonState[] = [
  ...VARIANT_STATES,
  {
    state: "disabled",
    url: `${STORYBOOK_URL}/iframe.html?id=components-button--disabled&viewMode=story`,
    role: "button",
  },
  {
    state: "aschild",
    url: `${STORYBOOK_URL}/iframe.html?id=components-button--as-child&viewMode=story`,
    role: "link",
  },
];

for (const { state, url, role } of STATES) {
  for (const theme of THEMES) {
    test(`the ${state} Button keeps its pixels in the ${theme} theme`, async ({ page }) => {
      await page.goto(`${url}&globals=theme:${theme}`);
      const button = page.getByRole(role, { name: "Inscribirme" });
      // The container loads the Storybook preview chunk for every page; under
      // parallel workers the first paint can pass the 5 s default.
      await expect(button).toBeVisible({ timeout: 30_000 });

      await expect(button).toHaveScreenshot(`button-${state}-${theme}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
