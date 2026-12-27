import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

type ToggleGroupShot = {
  shot: string;
  story: string;
  theme: "claro" | "oscuro";
};

const SHOTS: ToggleGroupShot[] = [
  { shot: "toggle-group-single-light", story: "simple", theme: "claro" },
  { shot: "toggle-group-single-dark", story: "simple", theme: "oscuro" },
  { shot: "toggle-group-multiple-light", story: "multiple", theme: "claro" },
  { shot: "toggle-group-multiple-dark", story: "multiple", theme: "oscuro" },
];

for (const { shot, story, theme } of SHOTS) {
  test(`the ${shot} ToggleGroup keeps its pixels`, async ({ page }) => {
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=forms-togglegroup--${story}&viewMode=story&globals=theme:${theme}`,
    );
    const canvas = page.locator("#storybook-root > div").first();
    await expect(canvas).toBeVisible({ timeout: 30_000 });

    await expect(canvas).toHaveScreenshot(`${shot}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
