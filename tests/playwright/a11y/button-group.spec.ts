import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const STORIES = ["default", "con-icono", "con-separador", "desbordado"] as const;
const DEFAULT_URL = `${STORYBOOK_URL}/iframe.html?id=forms-buttongroup--default&viewMode=story`;
const GROUP_NAME = "Acciones del formulario";

for (const story of STORIES) {
  test(`the ${story} ButtonGroup story passes axe with zero violations`, async ({ page }) => {
    await page.goto(`${STORYBOOK_URL}/iframe.html?id=forms-buttongroup--${story}&viewMode=story`);

    await expect(page.getByRole("group", { name: GROUP_NAME })).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the ButtonGroup story keeps its ARIA tree", async ({ page }) => {
  await page.goto(DEFAULT_URL);

  await expect(page.getByRole("group", { name: GROUP_NAME })).toBeVisible();
  await checkAriaSnapshot(page, "button-group");
});

test("the ButtonGroup row stays on one line and scrolls at 320 px", async ({ page }) => {
  await page.goto(`${STORYBOOK_URL}/iframe.html?id=forms-buttongroup--desbordado&viewMode=story`);

  const group = page.getByRole("group", { name: GROUP_NAME });
  await expect(group).toBeVisible();

  const metrics = await group.evaluate((element) => {
    const buttons = Array.from(element.querySelectorAll("button"));
    return {
      tops: buttons.map((button) => Math.round(button.getBoundingClientRect().top)),
      scrollWidth: element.scrollWidth,
      clientWidth: element.clientWidth,
    };
  });

  console.log(
    `ButtonGroup at 320 px: scrollWidth ${metrics.scrollWidth}, clientWidth ${metrics.clientWidth}, tops ${JSON.stringify(metrics.tops)}`,
  );
  expect(new Set(metrics.tops).size).toBe(1);
  expect(metrics.scrollWidth).toBeGreaterThan(metrics.clientWidth);
});

test("the ButtonGroup reserves 5 px and the focused button keeps its outline unclipped", async ({
  page,
}) => {
  await page.goto(DEFAULT_URL);

  const group = page.getByRole("group", { name: GROUP_NAME });
  await expect(group).toBeVisible();

  const padding = await group.evaluate((element) => {
    const style = getComputedStyle(element);
    return [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft];
  });
  expect(padding).toEqual(["5px", "5px", "5px", "5px"]);

  await page.keyboard.press("Tab");
  const guardar = page.getByRole("button", { name: "Guardar" });
  await expect(guardar).toBeFocused();

  const outline = await guardar.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      style: style.outlineStyle,
      width: style.outlineWidth,
      offset: style.outlineOffset,
    };
  });

  console.log(`ButtonGroup focus outline: ${JSON.stringify(outline)}`);
  expect(outline.style).not.toBe("none");
  expect(outline.offset).toBe("2px");

  const clip = await group.evaluate((element) => {
    const button = element.querySelector("button");
    if (!button) {
      return null;
    }
    const style = getComputedStyle(button);
    const reach =
      Number(style.outlineOffset.replace("px", "")) + Number(style.outlineWidth.replace("px", ""));
    const box = element.getBoundingClientRect();
    const edge = button.getBoundingClientRect();
    return {
      reach,
      top: Math.round(edge.top - reach - box.top),
      left: Math.round(edge.left - reach - box.left),
      bottom: Math.round(box.bottom - (edge.bottom + reach)),
    };
  });

  console.log(`ButtonGroup focus reach inside the padding box: ${JSON.stringify(clip)}`);
  expect(clip).not.toBeNull();
  expect(clip?.top).toBeGreaterThanOrEqual(0);
  expect(clip?.left).toBeGreaterThanOrEqual(0);
  expect(clip?.bottom).toBeGreaterThanOrEqual(0);
});
