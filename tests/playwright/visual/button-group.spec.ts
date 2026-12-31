import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

type ButtonGroupShot = {
  shot: string;
  /** Extra story args appended to the iframe URL. */
  args?: string;
  theme: "claro" | "oscuro";
  /** Focuses the first button before the shot, so the ring is part of the golden. */
  focus?: boolean;
};

const SHOTS: ButtonGroupShot[] = [
  { shot: "button-group-default-light", theme: "claro" },
  { shot: "button-group-default-dark", theme: "oscuro" },
  { shot: "button-group-outline-light", args: "&args=variant:outline", theme: "claro" },
  { shot: "button-group-focus-light", theme: "claro", focus: true },
];

for (const { shot, args = "", theme, focus = false } of SHOTS) {
  test(`the ${shot} ButtonGroup keeps its pixels`, async ({ page }) => {
    await page.goto(
      `${STORYBOOK_URL}/iframe.html?id=forms-buttongroup--default&viewMode=story&globals=theme:${theme}${args}`,
    );
    const canvas = page.locator("#storybook-root > div").first();
    await expect(canvas).toBeVisible({ timeout: 30_000 });

    if (focus) {
      await page.keyboard.press("Tab");
      await expect(page.getByRole("button", { name: "Guardar" })).toBeFocused();
    }

    await expect(canvas).toHaveScreenshot(`${shot}.png`, {
      maxDiffPixelRatio: 0,
      animations: "disabled",
    });
  });
}
