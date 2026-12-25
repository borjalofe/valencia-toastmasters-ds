import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const THEMES = ["claro", "oscuro"] as const;

for (const theme of THEMES) {
  test(`the SectionMenu story matches its ${theme} golden`, async ({ page }) => {
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=blocks-section-menu--default&viewMode=story&globals=theme:${theme}`,
    );

    const canvas = page.locator("#storybook-root > div").first();
    await expect(canvas).toBeVisible({ timeout: 30_000 });

    await expect(canvas).toHaveScreenshot(`section-menu-${theme}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
