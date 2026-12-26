import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const STORY = `${STORYBOOK_URL}/iframe.html?id=forms-inputotp--default&viewMode=story`;

async function activeSlot(page: import("@playwright/test").Page): Promise<number[]> {
  return page
    .locator("[data-slot='input-otp-slot']")
    .evaluateAll((elements) =>
      elements.flatMap((element, index) =>
        element.getAttribute("data-active") === "true" ? [index] : [],
      ),
    );
}

test("Tab focuses the field, six digits fill the slots, ArrowLeft walks back, Backspace deletes and Tab leaves", async ({
  page,
}) => {
  await page.goto(STORY);

  const input = page.getByRole("textbox", { name: "Código de verificación" });
  const slots = page.locator("[data-slot='input-otp-slot']");
  const next = page.getByRole("button", { name: "Verificar" });
  await expect(input).toBeVisible({ timeout: 30_000 });

  await page.keyboard.press("Tab");
  await expect(input).toBeFocused();

  await page.keyboard.type("123456");
  await expect(slots).toHaveText(["1", "2", "3", "4", "5", "6"]);

  // With the code complete the caret waits in the last slot.
  await expect.poll(() => activeSlot(page)).toEqual([5]);

  await page.keyboard.press("ArrowLeft");
  await expect.poll(() => activeSlot(page)).toEqual([4]);

  await page.keyboard.press("Backspace");
  await expect(slots).toHaveText(["1", "2", "3", "4", "6", ""]);
  await expect.poll(() => activeSlot(page)).toEqual([3]);

  await page.keyboard.press("Tab");
  await expect(next).toBeFocused();
  await expect(input).not.toBeFocused();
});
