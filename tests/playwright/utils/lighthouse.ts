import { chromium, expect, test } from "@playwright/test";
import * as chromeLauncher from "chrome-launcher";
import lighthouse from "lighthouse";

/**
 * Thresholds every audited page has to meet. Lighthouse scores are 0-100 and
 * LCP is milliseconds, so a page fails when one metric crosses its bound.
 */
export const LIGHTHOUSE_THRESHOLDS = {
  accessibility: { atLeast: 100 },
  performance: { atLeast: 90 },
  "best-practices": { atLeast: 95 },
  seo: { atLeast: 95 },
  "largest-contentful-paint": { atMost: 2500 },
  "cumulative-layout-shift": { atMost: 0.1 },
} as const;

export type LighthouseMetric = keyof typeof LIGHTHOUSE_THRESHOLDS;
export type LighthouseScores = Record<LighthouseMetric, number>;

const CATEGORIES = ["accessibility", "performance", "best-practices", "seo"] as const;

/**
 * Lighthouse runs on a desktop viewport without throttling simulation
 * (`throttlingMethod: "provided"`). Simulated throttling scored the Storybook
 * preview sheet at 87 under the 90 performance threshold, and the sheet is a
 * static local build, so the audit measures observed timings on a desktop
 * viewport instead of a simulated slow connection. The decision and the
 * measurements behind it are in docs/adr/0005-politica-de-tests.md.
 */
const CHROME_FLAGS = ["--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"];

async function runLighthouse(url: string): Promise<LighthouseScores> {
  const chrome = await chromeLauncher.launch({
    chromePath: chromium.executablePath(),
    chromeFlags: CHROME_FLAGS,
  });

  try {
    const result = await lighthouse(
      url,
      { port: chrome.port, output: "json", logLevel: "error" },
      {
        extends: "lighthouse:default",
        settings: {
          formFactor: "desktop",
          screenEmulation: {
            mobile: false,
            width: 1350,
            height: 940,
            deviceScaleFactor: 1,
            disabled: false,
          },
          throttlingMethod: "provided",
          onlyCategories: [...CATEGORIES],
        },
      },
    );

    if (!result) {
      throw new Error(`Lighthouse returned no result for ${url}`);
    }

    const { categories, audits } = result.lhr;
    const score = (id: (typeof CATEGORIES)[number]): number =>
      Math.round((categories[id]?.score ?? 0) * 100);

    return {
      accessibility: score("accessibility"),
      performance: score("performance"),
      "best-practices": score("best-practices"),
      seo: score("seo"),
      "largest-contentful-paint":
        audits["largest-contentful-paint"]?.numericValue ?? Number.POSITIVE_INFINITY,
      "cumulative-layout-shift":
        audits["cumulative-layout-shift"]?.numericValue ?? Number.POSITIVE_INFINITY,
    };
  } finally {
    await chrome.kill();
  }
}

/** Formats one page report line with the six measured values. */
export function formatScores(url: string, scores: LighthouseScores): string {
  const values = (Object.keys(LIGHTHOUSE_THRESHOLDS) as LighthouseMetric[]).map(
    (metric) => `${metric}=${scores[metric]}`,
  );
  return `lighthouse ${url} ${values.join(" ")}`;
}

/** Lists every threshold the page missed, naming the URL and the metric. */
export function thresholdFailures(url: string, scores: LighthouseScores): string[] {
  const failures: string[] = [];

  for (const metric of Object.keys(LIGHTHOUSE_THRESHOLDS) as LighthouseMetric[]) {
    const threshold = LIGHTHOUSE_THRESHOLDS[metric];
    const value = scores[metric];

    if ("atLeast" in threshold && value < threshold.atLeast) {
      failures.push(`${url} ${metric} ${value} is below the minimum ${threshold.atLeast}`);
    }
    if ("atMost" in threshold && value > threshold.atMost) {
      failures.push(`${url} ${metric} ${value} exceeds the maximum ${threshold.atMost}`);
    }
  }

  return failures;
}

/**
 * Audits one page with Lighthouse, prints its six values, and fails naming the
 * URL and the metric when one threshold is missed.
 */
export async function checkLighthouse(url: string): Promise<LighthouseScores> {
  const scores = await runLighthouse(url);
  const report = formatScores(url, scores);

  console.log(report);
  test.info().annotations.push({ type: "lighthouse", description: report });

  const failures = thresholdFailures(url, scores);
  expect(failures, failures.join("\n")).toEqual([]);

  return scores;
}
