import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

type SliderShot = {
  shot: string;
  story: string;
  theme: "claro" | "oscuro";
};

const SHOTS: SliderShot[] = [
  { shot: "slider-default-light", story: "default", theme: "claro" },
  { shot: "slider-default-dark", story: "default", theme: "oscuro" },
  { shot: "slider-range-light", story: "rango", theme: "claro" },
  { shot: "slider-range-dark", story: "rango", theme: "oscuro" },
];

for (const { shot, story, theme } of SHOTS) {
  test(`the ${shot} Slider keeps its pixels`, async ({ page }) => {
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=forms-slider--${story}&viewMode=story&globals=theme:${theme}`,
    );
    const canvas = page.locator("#storybook-root > div").first();
    await expect(canvas).toBeVisible({ timeout: 30_000 });

    await expect(canvas).toHaveScreenshot(`${shot}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
