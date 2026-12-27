import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

type NativeSelectShot = { shot: string; story: string; theme: "claro" | "oscuro" };

const SHOTS: NativeSelectShot[] = [
  { shot: "native-select-default-light", story: "default", theme: "claro" },
  { shot: "native-select-default-dark", story: "default", theme: "oscuro" },
  { shot: "native-select-disabled-light", story: "deshabilitado", theme: "claro" },
  { shot: "native-select-invalid-light", story: "invalido", theme: "claro" },
];

for (const { shot, story, theme } of SHOTS) {
  test(`the ${shot} NativeSelect keeps its pixels`, async ({ page }) => {
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=forms-nativeselect--${story}&viewMode=story&globals=theme:${theme}`,
    );
    const canvas = page.locator("#storybook-root > div").first();
    // The container loads the Storybook preview chunk for every page; under
    // parallel workers the first paint can pass the 5 s default.
    await expect(canvas).toBeVisible({ timeout: 30_000 });

    await expect(canvas).toHaveScreenshot(`${shot}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
