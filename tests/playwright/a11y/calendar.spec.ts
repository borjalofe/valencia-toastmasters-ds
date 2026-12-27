import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

/** Canonical story of the calendar; the id follows Forms/Calendar. */
const CALENDAR_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=forms-calendar--simple&viewMode=story`;

const STORIES = ["simple", "rango", "multiple", "dos-meses"] as const;

for (const story of STORIES) {
  test(`the ${story} Calendar story passes axe with zero violations`, async ({ page }) => {
    await page.goto(`${STORYBOOK_URL}/iframe.html?id=forms-calendar--${story}&viewMode=story`);

    await expect(page.locator("[data-slot='calendar']")).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the Calendar story keeps its ARIA tree", async ({ page }) => {
  await page.goto(CALENDAR_STORY_URL);

  await expect(page.locator("[data-slot='calendar']")).toBeVisible();
  await checkAriaSnapshot(page, "calendar");
});

test("the Calendar reads in Spanish with Monday first and exposes single tab stop", async ({
  page,
}) => {
  await page.goto(CALENDAR_STORY_URL);

  const caption = page.locator("[data-slot='calendar-caption']");
  await expect(caption).toContainText("enero de 2026");

  const weekdays = page.locator("[data-slot='calendar-weekday']");
  await expect(weekdays).toHaveCount(7);
  await expect(weekdays).toHaveText(["lu", "ma", "mi", "ju", "vi", "sá", "do"]);

  const tabStops = page.locator("[data-slot='calendar-day-button'][tabindex='0']");
  await expect(tabStops).toHaveCount(1);
});
