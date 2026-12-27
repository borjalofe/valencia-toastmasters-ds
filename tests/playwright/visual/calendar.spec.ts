import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

type CalendarShot = {
  shot: string;
  story: string;
  theme: "claro" | "oscuro";
  viewport: { width: number; height: number };
};

const SHOTS: CalendarShot[] = [
  {
    shot: "calendar-default-light",
    story: "simple",
    theme: "claro",
    viewport: { width: 420, height: 460 },
  },
  {
    shot: "calendar-default-dark",
    story: "simple",
    theme: "oscuro",
    viewport: { width: 420, height: 460 },
  },
  {
    shot: "calendar-range-light",
    story: "rango",
    theme: "claro",
    viewport: { width: 420, height: 460 },
  },
  {
    shot: "calendar-range-dark",
    story: "rango",
    theme: "oscuro",
    viewport: { width: 420, height: 460 },
  },
];

for (const { shot, story, theme, viewport } of SHOTS) {
  test(`the ${shot} Calendar keeps its pixels`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=forms-calendar--${story}&viewMode=story&globals=theme:${theme}`,
    );
    const canvas = page.locator("#storybook-root > div").first();
    await expect(canvas).toBeVisible({ timeout: 30_000 });

    await expect(canvas).toHaveScreenshot(`${shot}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
