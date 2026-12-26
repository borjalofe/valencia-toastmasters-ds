import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const url = (id: string) =>
  `${STORYBOOK_URL}/iframe.html?id=forms-inputgroup--${id}&viewMode=story`;

for (const id of ["default", "con-addon-inicial", "con-boton-accion", "invalido"]) {
  test(`the ${id} InputGroup story passes axe with zero violations`, async ({ page }) => {
    await page.goto(url(id));

    await expect(page.locator("[data-slot='input-group']")).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the InputGroup story keeps its ARIA tree", async ({ page }) => {
  await page.goto(url("default"));

  await expect(page.locator("[data-slot='input-group']")).toBeVisible();
  await checkAriaSnapshot(page, "input-group");
});

test("the InputGroup wrapper measures at least 44 px and paints the only border", async ({
  page,
}) => {
  await page.goto(url("default"));

  const wrapper = page.locator("[data-slot='input-group']");
  await expect(wrapper).toBeVisible({ timeout: 30_000 });

  const box = await wrapper.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);

  const borders = await page.evaluate(() => {
    const group = document.querySelector("[data-slot='input-group']");
    const input = document.querySelector("[data-slot='input-group-input']");
    if (!group || !input) {
      throw new Error("the input group parts are missing");
    }
    return {
      group: getComputedStyle(group).borderTopWidth,
      input: getComputedStyle(input).borderTopWidth,
    };
  });

  expect(borders.group).toBe("1px");
  expect(borders.input).toBe("0px");
});
