import { expect, type Locator, type Page } from "@playwright/test";

/**
 * Serializes the ARIA tree of the target and compares it with a `.yml` snapshot.
 *
 * The snapshot path comes from `snapshotPathTemplate`, which for the a11y and
 * keyboard projects points at `tests/playwright/__snapshots__/aria`; Playwright
 * strips the extension from the name for `{arg}` and keeps `.yml` for `{ext}`.
 */
export async function checkAriaSnapshot(target: Page | Locator, name: string): Promise<void> {
  // Playwright 1.49 exposes ariaSnapshot() on Locator only, so a Page target
  // serializes its body element.
  const locator = "ariaSnapshot" in target ? target : target.locator("body");
  const snapshot = await locator.ariaSnapshot();

  expect(snapshot).toMatchSnapshot(`${name}.yml`);
}
