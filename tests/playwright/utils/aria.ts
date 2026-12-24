import { expect, type Locator, type Page } from "@playwright/test";

/**
 * Serializes the ARIA tree of the target and compares it with a `.yml` snapshot.
 *
 * The snapshot path comes from `snapshotPathTemplate`, which for the a11y and
 * keyboard projects points at `tests/playwright/__snapshots__/aria`; Playwright
 * strips the extension from the name for `{arg}` and keeps `.yml` for `{ext}`.
 */
export async function checkAriaSnapshot(target: Page | Locator, name: string): Promise<void> {
  // A Page target serializes its body element; a Locator target serializes
  // its own subtree. `goto` is the marker that tells them apart under
  // Playwright 1.66, where both expose `ariaSnapshot()`.
  const locator = "goto" in target ? target.locator("body") : target;
  const snapshot = await locator.ariaSnapshot();

  expect(snapshot).toMatchSnapshot(`${name}.yml`);
}
