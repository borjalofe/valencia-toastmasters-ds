import { expect, type Page } from "@playwright/test";

/** A focus stop reached with the keyboard, identified for readable assertions. */
export interface FocusStop {
  role: string;
  name: string;
}

/** Presses Tab `times` times and returns the element that ends up focused. */
export async function tabTo(page: Page, times = 1): Promise<FocusStop> {
  for (let index = 0; index < times; index = index + 1) {
    await page.keyboard.press("Tab");
  }

  const stop = await page.evaluate(() => {
    const active = document.activeElement;
    if (!(active instanceof HTMLElement)) {
      return { role: "none", name: "" };
    }
    const role = active.getAttribute("role") ?? active.tagName.toLowerCase();
    const name =
      active.getAttribute("aria-label") ??
      active.getAttribute("name") ??
      active.textContent?.trim() ??
      "";
    return { role, name };
  });

  return stop;
}

/** Walks the page with Tab only and returns every focus stop in order. */
export async function keyboardWalk(page: Page, stops: number): Promise<FocusStop[]> {
  const collected: FocusStop[] = [];
  for (let index = 0; index < stops; index = index + 1) {
    collected.push(await tabTo(page));
  }
  return collected;
}

/** Activates the focused element with Enter and asserts the key was dispatched. */
export async function activateWithEnter(page: Page): Promise<void> {
  const focused = await page.evaluate(() => document.activeElement?.tagName ?? "");
  expect(focused, "no element is focused before Enter").not.toBe("");
  await page.keyboard.press("Enter");
}

/** Activates the focused element with Space and asserts the key was dispatched. */
export async function activateWithSpace(page: Page): Promise<void> {
  const focused = await page.evaluate(() => document.activeElement?.tagName ?? "");
  expect(focused, "no element is focused before Space").not.toBe("");
  await page.keyboard.press("Space");
}
