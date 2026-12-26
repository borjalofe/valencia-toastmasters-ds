import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

const url = (id: string) => `${STORYBOOK_URL}/iframe.html?id=forms-inputotp--${id}&viewMode=story`;

for (const id of ["default", "seis-digitos", "invalido", "deshabilitado"]) {
  test(`the ${id} InputOTP story passes axe with zero violations`, async ({ page }) => {
    await page.goto(url(id));

    await expect(page.locator("[data-slot='input-otp']")).toBeVisible();
    await waitForStorybookA11yRun(page);
    await checkA11y(page);
  });
}

test("the InputOTP story keeps its ARIA tree", async ({ page }) => {
  await page.goto(url("default"));

  await expect(page.locator("[data-slot='input-otp']")).toBeVisible();
  await checkAriaSnapshot(page, "input-otp");
});

test("the real input carries the one-time-code hints and each slot clears 44 px", async ({
  page,
}) => {
  await page.goto(url("default"));

  const input = page.getByRole("textbox", { name: "Código de verificación" });
  await expect(input).toBeVisible({ timeout: 30_000 });
  await expect(input).toHaveAttribute("autocomplete", "one-time-code");
  await expect(input).toHaveAttribute("inputmode", "numeric");
  await expect(input).toHaveAttribute("maxlength", "6");

  const slots = page.locator("[data-slot='input-otp-slot']");
  await expect(slots).toHaveCount(6);

  const heights = await slots.evaluateAll((elements) =>
    elements.map((element) => element.getBoundingClientRect().height),
  );
  for (const height of heights) {
    expect(height).toBeGreaterThanOrEqual(44);
  }
});
