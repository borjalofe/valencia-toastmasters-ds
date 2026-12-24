import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const SELECT_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-select--default&viewMode=story`;

test("Escape closes the select without changing the value", async ({ page }) => {
  await page.goto(SELECT_STORY_URL);
  // While the popup is open Radix hides the trigger value from the accessible
  // name, so the open-state assertions address the trigger by its slot.
  const byName = page.getByRole("combobox", { name: "Fruta" });
  const trigger = page.locator("[data-slot='select-trigger']");
  await expect(byName).toBeVisible();

  await byName.focus();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");

  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toHaveText(/Elegí una fruta/);
});

test("Home and End reach the extremes and a disabled item is never selected", async ({ page }) => {
  await page.goto(SELECT_STORY_URL);
  const trigger = page.getByRole("combobox", { name: "Fruta" });
  const bySlot = page.locator("[data-slot='select-trigger']");
  await expect(trigger).toBeVisible();

  // The popup mounts, takes focus and restores it to the trigger on close, so
  // each key waits for that settled state. A press that lands before focus is
  // inside the listbox reaches the trigger, which ignores Home and End, and the
  // commit keeps the previous value.
  const open = async () => {
    await page.keyboard.press("Enter");
    await expect(bySlot).toHaveAttribute("aria-expanded", "true");
    await expect
      .poll(() =>
        page.evaluate(() => {
          const active = document.activeElement;
          const listbox = document.querySelector("[role='listbox']");
          return Boolean(listbox && active && listbox.contains(active));
        }),
      )
      .toBe(true);
  };
  const commit = async () => {
    await page.keyboard.press("Enter");
    await expect(bySlot).toHaveAttribute("aria-expanded", "false");
    await expect(bySlot).toBeFocused();
  };

  // Each navigation asserts the highlighted option before committing, so a key
  // that lands before the list registers is reported where it happens.
  const moveTo = async (key: string, option: string) => {
    await page.keyboard.press(key);
    await expect(page.locator("[role='option'][data-highlighted]")).toHaveText(option);
  };

  // End jumps to the last enabled option.
  await trigger.focus();
  await open();
  await moveTo("End", "Durazno");
  await commit();
  await expect(trigger).toHaveText(/Durazno/);

  // Home jumps back to the first enabled option.
  await open();
  await moveTo("Home", "Manzana");
  await commit();
  await expect(trigger).toHaveText(/Manzana/);

  // ArrowDown moves one enabled option at a time; ArrowUp from the last
  // option skips the disabled Cereza and lands on Banana.
  await open();
  await moveTo("ArrowDown", "Banana");
  await commit();
  await expect(trigger).toHaveText(/Banana/);

  await open();
  await moveTo("End", "Durazno");
  await moveTo("ArrowUp", "Banana");
  await commit();
  await expect(trigger).toHaveText(/Banana/);
  await expect(page.getByRole("option", { name: "Cereza" })).toHaveCount(0);
});
