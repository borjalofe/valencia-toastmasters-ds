import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;
const STORIES = ["default", "con-error"] as const;

for (const story of STORIES) {
  for (const theme of THEMES) {
    test(`the Form ${story} story matches its ${theme} golden`, async ({ page }) => {
      await page.goto(
        `${STORYBOOK_URL}/iframe.html?id=forms-form--${story}&viewMode=story&globals=theme:${theme}`,
      );

      const canvas = page.locator("#storybook-root > div").first();
      await expect(canvas).toBeVisible({ timeout: 30_000 });

      if (story === "con-error") {
        await expect(page.getByRole("alert")).toBeVisible();
      }

      await expect(canvas).toHaveScreenshot(`form-${story}-${theme}.png`, {
        maxDiffPixelRatio: 0,
        animations: "disabled",
      });
    });
  }
}
