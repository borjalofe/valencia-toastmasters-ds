import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

/**
 * WCAG tags every accessibility check runs. wcag22aa is included because the
 * design system targets WCAG 2.2 AA, so the audit cannot pass on older tags alone.
 */
export const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] as const;

/**
 * Runs axe-core on the current page with the five WCAG tags and fails the test
 * when axe reports any violation. Checks axe could not decide are recorded as a
 * test annotation: they need manual review, but they are not violations.
 */
export async function checkA11y(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page }).withTags([...AXE_TAGS]).analyze();

  test.info().annotations.push({
    type: "axe-incomplete",
    description: `${results.incomplete.length} axe checks need manual review`,
  });

  expect(
    results.violations,
    results.violations
      .map((violation) => `${violation.id} (${violation.impact ?? "unknown"}): ${violation.help}`)
      .join("\n"),
  ).toEqual([]);
}
