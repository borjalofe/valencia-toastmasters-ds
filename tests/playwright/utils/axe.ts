import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

/**
 * WCAG tags every accessibility check runs. wcag22aa is included because the
 * design system targets WCAG 2.2 AA, so the audit cannot pass on older tags alone.
 */
export const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] as const;

/**
 * Runs axe-core on the current page with the five WCAG tags and fails the test
 * when axe reports any violation.
 */
export async function checkA11y(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page }).withTags([...AXE_TAGS]).analyze();

  expect(
    results.violations,
    results.violations
      .map((violation) => `${violation.id} (${violation.impact ?? "unknown"}): ${violation.help}`)
      .join("\n"),
  ).toEqual([]);
}
