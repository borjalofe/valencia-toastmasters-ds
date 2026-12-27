/**
 * Keyboard walk of the calendar. `react-day-picker` owns the navigation and
 * the roving focus: the grid has a single tab stop, the arrows move one day
 * or one week, `PageDown` and `PageUp` change the month, `Home` and `End`
 * reach the edges of the week and `Enter` selects.
 */
import { expect, type Page, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const CALENDAR_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=forms-calendar--simple&viewMode=story`;

async function focusedDay(page: Page): Promise<string> {
  return page.evaluate(() => {
    const active = document.activeElement;
    return active?.closest("[data-slot='calendar-day']")?.getAttribute("data-day") ?? "";
  });
}

function captionOf(date: Date): string {
  return date.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
}

function shiftDay(iso: string, days: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year as number, (month as number) - 1, (day as number) + days);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

test("the calendar keeps one tab stop and walks days, months and weeks from the keyboard", async ({
  page,
}) => {
  await page.goto(CALENDAR_STORY_URL);
  const caption = page.locator("[data-slot='calendar-caption']");
  await expect(caption).toContainText("enero de 2026");

  for (let press = 0; press < 12; press += 1) {
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(
      () => document.activeElement?.getAttribute("data-slot") ?? "",
    );
    if (focused === "calendar-day-button") {
      break;
    }
  }
  await expect(page.locator("[data-slot='calendar-day-button'][tabindex='0']")).toHaveCount(1);

  const start = await focusedDay(page);
  expect(start).not.toBe("");

  await page.keyboard.press("ArrowRight");
  await expect.poll(() => focusedDay(page)).toBe(shiftDay(start, 1));

  await page.keyboard.press("ArrowDown");
  await expect.poll(() => focusedDay(page)).toBe(shiftDay(start, 8));

  await page.keyboard.press("PageDown");
  await expect(caption).toContainText("febrero de 2026");

  const afterMonth = await focusedDay(page);
  expect(afterMonth.startsWith("2026-02")).toBe(true);

  await page.keyboard.press("Home");
  const monday = await focusedDay(page);
  expect(new Date(`${monday}T12:00:00`).getDay()).toBe(1);

  await page.keyboard.press("End");
  const sunday = await focusedDay(page);
  expect(new Date(`${sunday}T12:00:00`).getDay()).toBe(0);
  expect(sunday).toBe(shiftDay(monday, 6));

  await page.keyboard.press("Enter");
  const selectedCell = page.locator(`[data-slot='calendar-day'][data-day='${sunday}']`);
  await expect(selectedCell).toHaveAttribute("aria-selected", "true");
  await expect(selectedCell.locator("[data-slot='calendar-day-button']")).toHaveAttribute(
    "aria-label",
    /seleccionado$/,
  );
  await expect(page.locator("[data-slot='calendar-day'][aria-selected='true']")).toHaveCount(1);

  await page.keyboard.press("ArrowRight");
  const nextDay = await focusedDay(page);
  await page.keyboard.press("Space");
  await expect(page.locator(`[data-slot='calendar-day'][data-day='${nextDay}']`)).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.locator("[data-slot='calendar-day'][aria-selected='true']")).toHaveCount(1);

  const nextYear = new Date(`${nextDay}T12:00:00`);
  nextYear.setFullYear(nextYear.getFullYear() + 1);
  await page.keyboard.press("Shift+PageDown");
  await expect(caption).toContainText(captionOf(nextYear));
  const previousMonth = new Date(nextYear);
  previousMonth.setMonth(previousMonth.getMonth() - 1);
  await page.keyboard.press("PageUp");
  await expect(caption).toContainText(captionOf(previousMonth));

  await page.keyboard.press("Tab");
  const afterTab = await page.evaluate(
    () => document.activeElement?.getAttribute("data-slot") ?? "",
  );
  expect(afterTab).not.toBe("calendar-day-button");
  await expect(page.getByRole("button", { name: "Confirmar" })).toBeFocused();
});
