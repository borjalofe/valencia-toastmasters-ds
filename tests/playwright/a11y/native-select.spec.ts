import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

/** Canonical story of the native select; the id follows Forms/NativeSelect. */
const NATIVE_SELECT_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=forms-nativeselect--default&viewMode=story`;

const STORIES = ["default", "deshabilitado", "invalido", "con-grupo"] as const;

for (const story of STORIES) {
  test(`the ${story} NativeSelect story passes axe with zero violations`, async ({ page }) => {
    await page.goto(`${STORYBOOK_URL}/iframe.html?id=forms-nativeselect--${story}&viewMode=story`);

    await expect(page.getByRole("combobox", { name: "Fruta" })).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the NativeSelect story keeps its ARIA tree", async ({ page }) => {
  await page.goto(NATIVE_SELECT_STORY_URL);

  await expect(page.getByRole("combobox", { name: "Fruta" })).toBeVisible();
  await checkAriaSnapshot(page, "native-select");
});

test("the control is a real select with real options, a hidden chevron and 44 px of height", async ({
  page,
}) => {
  await page.goto(NATIVE_SELECT_STORY_URL);
  const select = page.getByRole("combobox", { name: "Fruta" });

  await expect(select).toHaveJSProperty("tagName", "SELECT");
  await expect(select).toHaveAttribute("data-slot", "native-select");

  const options = select.locator("option");
  await expect(options).toHaveCount(3);
  await expect(options).toHaveText(["Manzana", "Banana", "Durazno"]);
  expect(
    await options.evaluateAll((nodes) => nodes.map((node) => node.getAttribute("value"))),
  ).toEqual(["manzana", "banana", "durazno"]);

  const chevron = page.locator("[data-slot='native-select'] + svg");
  await expect(chevron).toHaveAttribute("aria-hidden", "true");

  const box = await select.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
});
