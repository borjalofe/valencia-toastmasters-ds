import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const ACTION_STORY = `${STORYBOOK_URL}/iframe.html?id=forms-inputgroup--con-boton-accion&viewMode=story`;

test("Tab walks from the input to the addon button and activates it with Enter and Space", async ({
  page,
}) => {
  await page.goto(ACTION_STORY);

  const input = page.getByRole("textbox", { name: "Correo electrónico" });
  const button = page.getByRole("button", { name: "Aplicar" });
  await expect(input).toBeVisible({ timeout: 30_000 });

  await page.keyboard.press("Tab");
  await expect(input).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(button).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Aplicado 1");

  await page.keyboard.press("Space");
  await expect(page.getByRole("status")).toHaveText("Aplicado 2");
});

test("Escape closes nothing and the next Tab leaves the group without a focus trap", async ({
  page,
}) => {
  await page.goto(ACTION_STORY);

  const group = page.locator("[data-slot='input-group']");
  const button = page.getByRole("button", { name: "Aplicar" });
  await expect(button).toBeVisible({ timeout: 30_000 });

  await button.focus();
  await page.keyboard.press("Escape");
  await expect(group).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(button).not.toBeFocused();

  const focusedInsideGroup = await page.evaluate(() => {
    const groupElement = document.querySelector("[data-slot='input-group']");
    const active = document.activeElement;
    return Boolean(groupElement && active && groupElement.contains(active));
  });
  expect(focusedInsideGroup).toBe(false);
});
