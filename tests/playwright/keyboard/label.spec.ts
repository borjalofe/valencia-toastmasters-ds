import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { tabTo } from "../utils/keyboard";

const LABEL_STORY_URL = `${STORYBOOK_URL}/iframe.html?id=components-label--default&viewMode=story`;

test("Tab focuses the control the Label is associated with", async ({ page }) => {
  await page.goto(LABEL_STORY_URL);
  const control = page.getByLabel("Email");
  await expect(control).toBeVisible();

  const stop = await tabTo(page);
  expect(stop.role).toBe("input");
  await expect(control).toBeFocused();
  // The label association is what names the focused control: the label element
  // resolves to it through htmlFor/id, not through DOM order.
  const labelText = await page.evaluate(() => {
    const active = document.activeElement;
    return active instanceof HTMLInputElement ? active.labels?.[0]?.textContent?.trim() : null;
  });
  expect(labelText).toBe("Email");
});
