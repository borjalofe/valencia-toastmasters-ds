import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const DEFAULT_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=forms-slider--default&viewMode=story`;
const RANGE_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=forms-slider--rango&viewMode=story`;

test("Tab focuses the thumb, arrows and Home/End move the value and Tab leaves", async ({
  page,
}) => {
  await page.goto(DEFAULT_STORY_URL);
  const thumb = page.getByRole("slider", { name: "Volumen" });
  const apply = page.getByRole("button", { name: "Aplicar" });
  await expect(thumb).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(thumb).toBeFocused();
  await expect(thumb).toHaveAttribute("aria-valuenow", "40");

  await page.keyboard.press("ArrowRight");
  await expect(thumb).toHaveAttribute("aria-valuenow", "41");

  await page.keyboard.press("Home");
  await expect(thumb).toHaveAttribute("aria-valuenow", "0");

  await page.keyboard.press("End");
  await expect(thumb).toHaveAttribute("aria-valuenow", "100");

  await page.keyboard.press("Tab");
  await expect(thumb).not.toBeFocused();
  await expect(apply).toBeFocused();
});

test("Tab walks from the first thumb to the second and announces the formatted value", async ({
  page,
}) => {
  await page.goto(RANGE_STORY_URL);
  const low = page.getByRole("slider", { name: "Volumen mínimo" });
  const high = page.getByRole("slider", { name: "Volumen máximo" });
  await expect(low).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(low).toBeFocused();
  await expect(low).toHaveAttribute("aria-valuetext", "25 %");

  await page.keyboard.press("ArrowRight");
  await expect(low).toHaveAttribute("aria-valuenow", "26");
  await expect(low).toHaveAttribute("aria-valuetext", "26 %");

  await page.keyboard.press("Tab");
  await expect(high).toBeFocused();
  await expect(high).toHaveAttribute("aria-valuetext", "75 %");
});
