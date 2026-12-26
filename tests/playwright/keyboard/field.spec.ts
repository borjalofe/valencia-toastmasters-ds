import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const ERROR_STORY = `${STORYBOOK_URL}/iframe.html?id=forms-field--con-error&viewMode=story`;

test("one Tab reaches the control and the describedby stays while focused", async ({ page }) => {
  await page.goto(ERROR_STORY);

  const control = page.getByRole("textbox", { name: /Correo electrónico/ });
  await expect(control).toBeVisible({ timeout: 30_000 });

  await page.keyboard.press("Tab");
  await expect(control).toBeFocused();
  await expect(control).toHaveAttribute("aria-invalid", "true");
  await expect(control).toHaveAttribute("aria-describedby", /./);

  const describedBy = await control.getAttribute("aria-describedby");
  if (!describedBy) throw new Error("control without aria-describedby");
  for (const id of describedBy.split(" ")) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
});

test("the field wrapper adds no focusable element of its own", async ({ page }) => {
  await page.goto(ERROR_STORY);

  const field = page.locator("[data-slot='field']");
  await expect(field).toBeVisible({ timeout: 30_000 });

  await expect(field.locator("a, button, input, select, textarea, [tabindex]")).toHaveCount(1);
});
