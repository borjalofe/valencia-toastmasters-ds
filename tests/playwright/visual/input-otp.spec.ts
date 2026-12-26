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
    test(`the ${state} InputOTP keeps its pixels in the ${name} theme`, async ({ page }) => {
      await page.goto(
        `${STORYBOOK_URL}/iframe.html?id=forms-inputotp--${id}&viewMode=story&globals=theme:${theme}`,
      );

      const field = page.locator("[data-slot='input-otp']");
      await expect(field).toBeVisible({ timeout: 30_000 });

      await expect(field).toHaveScreenshot(`input-otp-${state}-${name}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
