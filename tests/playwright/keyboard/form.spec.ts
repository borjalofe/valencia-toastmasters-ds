import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const DEFAULT_STORY = `${STORYBOOK_URL}/iframe.html?id=forms-form--default&viewMode=story`;

test("Tab walks from the field to the submit button", async ({ page }) => {
  await page.goto(DEFAULT_STORY);

  const control = page.getByRole("textbox", { name: /Correo electrónico/ });
  const submit = page.getByRole("button", { name: "Enviar" });
  await expect(control).toBeVisible({ timeout: 30_000 });

  await page.keyboard.press("Tab");
  await expect(control).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(submit).toBeFocused();
});

test("Enter on the field submits and announces the schema message without trapping focus", async ({
  page,
}) => {
  await page.goto(DEFAULT_STORY);

  const control = page.getByRole("textbox", { name: /Correo electrónico/ });
  await expect(control).toBeVisible({ timeout: 30_000 });

  await control.focus();
  await page.keyboard.press("Enter");

  const alert = page.getByRole("alert");
  await expect(alert).toBeVisible();
  await expect(alert).toHaveText("El correo no tiene un formato válido.");
  await expect(control).toHaveAttribute("aria-invalid", "true");

  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Enviar" })).toBeFocused();
});

test("Enter on the submit button validates and announces the schema message", async ({ page }) => {
  await page.goto(DEFAULT_STORY);

  const submit = page.getByRole("button", { name: "Enviar" });
  await expect(submit).toBeVisible({ timeout: 30_000 });

  await submit.focus();
  await page.keyboard.press("Enter");

  await expect(page.getByRole("alert")).toBeVisible();
});
