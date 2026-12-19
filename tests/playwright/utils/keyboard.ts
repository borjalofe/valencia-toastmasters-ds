import { expect, type Page } from "@playwright/test";

/** Keys the activation helpers can press on the focused element. */
export type ActivationKey = "Enter" | "Space";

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

/**
 * Presses `key` on the focused element. The browser reports `BODY` or `HTML`
 * as active element when no control has focus, so those count as "nothing
 * focused" and fail before the key is sent.
 */
export async function activateWithKey(page: Page, key: ActivationKey): Promise<void> {
  const focused = await page.evaluate(() => document.activeElement?.tagName ?? "");
  expect(focused, `no control is focused before ${key}`).not.toMatch(/^(|BODY|HTML)$/);
  await page.keyboard.press(key);
}

/** Activates the focused control with Enter. */
export async function activateWithEnter(page: Page): Promise<void> {
  await activateWithKey(page, "Enter");
}

/** Activates the focused control with Space. */
export async function activateWithSpace(page: Page): Promise<void> {
  await activateWithKey(page, "Space");
}
