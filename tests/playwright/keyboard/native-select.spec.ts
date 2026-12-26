/**
 * The list of a native select is drawn by the operating system and the popup
 * is not part of the page: nothing in the DOM can be asserted while it is
 * open. For that reason this spec never simulates the popup; it asserts the
 * keyboard contract the browser owns with the control closed: one `Tab`
 * focuses the `<select>`, `ArrowDown` changes the value and the next `Tab`
 * leaves to the following control without a focus trap.
 */
import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const NATIVE_SELECT_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=forms-nativeselect--default&viewMode=story`;

test("Tab focuses the select, ArrowDown changes the value with the control closed and Tab leaves", async ({
  page,
}) => {
  await page.goto(NATIVE_SELECT_STORY_URL);
  const select = page.getByRole("combobox", { name: "Fruta" });
  const next = page.getByRole("button", { name: "Confirmar" });
  await expect(select).toBeVisible();
  await expect(select).toHaveValue("manzana");

  await page.keyboard.press("Tab");
  await expect(select).toBeFocused();

  await page.keyboard.press("ArrowDown");
  await expect(select).toHaveValue("banana");

  await page.keyboard.press("Tab");
  await expect(next).toBeFocused();
});
