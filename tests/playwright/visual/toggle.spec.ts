import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

type ToggleShot = {
  shot: string;
  story: string;
  theme: "claro" | "oscuro";
};

const SHOTS: ToggleShot[] = [
  { shot: "toggle-default-light", story: "default", theme: "claro" },
  { shot: "toggle-default-dark", story: "default", theme: "oscuro" },
  { shot: "toggle-outline-light", story: "outline", theme: "claro" },
  { shot: "toggle-outline-dark", story: "outline", theme: "oscuro" },
  { shot: "toggle-pressed-light", story: "pulsado", theme: "claro" },
];

for (const { shot, story, theme } of SHOTS) {
  test(`the ${shot} Toggle keeps its pixels`, async ({ page }) => {
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=forms-toggle--${story}&viewMode=story&globals=theme:${theme}`,
    );
    const canvas = page.locator("#storybook-root > div").first();
    await expect(canvas).toBeVisible({ timeout: 30_000 });

    await expect(canvas).toHaveScreenshot(`${shot}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
