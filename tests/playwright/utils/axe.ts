import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

/**
 * WCAG tags every accessibility check runs. wcag22aa is included because the
 * design system targets WCAG 2.2 AA, so the audit cannot pass on older tags alone.
 */
export const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] as const;

/**
 * Storybook's a11y addon injects its own axe-core in the preview document and
 * runs it on every story render. @axe-core/playwright injects a second copy;
 * when the two overlap axe-core throws "Result for unknown rule" and the run
 * is lost. Wait for the addon's copy to appear and finish its automatic run so
 * the shared checkA11y audits the story alone.
 */
export async function waitForStorybookA11yRun(page: Page): Promise<void> {
  await page.waitForFunction(
    () => typeof (window as { axe?: { run?: unknown } }).axe?.run === "function",
  );
  await page.waitForTimeout(1_500);
}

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
  console.log(`axe violations: ${results.violations.length}`);

  expect(
    results.violations,
    results.violations
      .map((violation) => `${violation.id} (${violation.impact ?? "unknown"}): ${violation.help}`)
      .join("\n"),
  ).toEqual([]);
}
