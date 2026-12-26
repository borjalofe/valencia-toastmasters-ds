import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = [
  { name: "light", theme: "claro" },
  { name: "dark", theme: "oscuro" },
] as const;

const STATES = [
  { state: "default", id: "default" },
  { state: "invalid", id: "invalido" },
] as const;

for (const { state, id } of STATES) {
  for (const { name, theme } of THEMES) {
    test(`the ${state} InputGroup keeps its pixels in the ${name} theme`, async ({ page }) => {
      await page.goto(
        `${STORYBOOK_URL}/iframe.html?id=forms-inputgroup--${id}&viewMode=story&globals=theme:${theme}`,
      );

      const group = page.locator("[data-slot='input-group']");
      await expect(group).toBeVisible({ timeout: 30_000 });

      await expect(group).toHaveScreenshot(`input-group-${state}-${name}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
