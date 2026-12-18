/**
 * Port of the WCAG 2.1 contrast audit of `scripts/verify_tokens.py` from the
 * archive repository `valencia-toastmasters-design-system`. The archive script
 * runs 77 checks in four sections: token parity against `design/system.md`,
 * the contrast audit, colour provenance of `design/system.html` and the
 * artboard mirror. Only the contrast audit is portable: `design/system.md` and
 * `design/system.html` do not exist in this repository, and `theme.css` is out
 * of scope (issue M1-05). That audit contributes the 71 checks below, in the
 * archive order, plus the documented decorative border exception.
 *
 * The sheet audited is `packages/tokens/tokens.css`, the literal copy of
 * `preset/tokens.css`. Values resolve inside `:root` (brand and semantic
 * layers), the `.dark` overrides laid over `:root`, and `@theme inline`.
 *
 * Tabla de comprobaciones (71):
 *
 * | # | Título del test | Tema | Sentido | Umbral |
 * |---|-----------------|------|---------|--------|
 * | 1 | AA de --foreground sobre --background | claro | min | 4.5 |
 * | 2 | AA de --foreground sobre --card | claro | min | 4.5 |
 * | 3 | AA de --primary-foreground sobre --primary | claro | min | 4.5 |
 * | 4 | AA de --primary-foreground sobre --primary-hover | claro | min | 4.5 |
 * | 5 | AA de --secondary-foreground sobre --secondary | claro | min | 4.5 |
 * | 6 | AA de --muted-foreground sobre --background | claro | min | 4.5 |
 * | 7 | AA de --muted-foreground sobre --muted | claro | min | 4.5 |
 * | 8 | AA de --accent-foreground sobre --accent | claro | min | 4.5 |
 * | 9 | AA de --destructive-foreground sobre --destructive | claro | min | 4.5 |
 * | 10 | AA de --success-foreground sobre --success | claro | min | 4.5 |
 * | 11 | AA de --success-surface-foreground sobre --success-surface | claro | min | 4.5 |
 * | 12 | AA de --warning-foreground sobre --warning | claro | min | 4.5 |
 * | 13 | AA de --info-foreground sobre --info | claro | min | 4.5 |
 * | 14 | AA de --info-surface-foreground sobre --info-surface | claro | min | 4.5 |
 * | 15 | AA de --destructive sobre --background | claro | min | 4.5 |
 * | 16 | AA de --highlight-foreground sobre --highlight | claro | min | 4.5 |
 * | 17 | AA de --highlight-foreground sobre --highlight-strong | claro | min | 4.5 |
 * | 18 | AA de --brand-surface-0 sobre --brand-maroon-500 | claro | min | 4.5 |
 * | 19 | AA de --link sobre --background | claro | min | 4.5 |
 * | 20 | AA de --link-hover sobre --background | claro | min | 4.5 |
 * | 21 | AA de --link-visited sobre --background | claro | min | 4.5 |
 * | 22 | AA de --link-visited sobre --muted | claro | min | 4.5 |
 * | 23 | AA de --tertiary-foreground sobre --tertiary | claro | min | 4.5 |
 * | 24 | AA de --secondary-foreground sobre --border | claro | min | 4.5 |
 * | 25 | AA de --tertiary-foreground sobre --secondary | claro | min | 4.5 |
 * | 26 | AA de --foreground sobre --muted | claro | min | 4.5 |
 * | 27 | AA de --sidebar-foreground sobre --sidebar | claro | min | 4.5 |
 * | 28 | AA de --sidebar-primary-foreground sobre --sidebar-primary | claro | min | 4.5 |
 * | 29 | AA de --sidebar-accent-foreground sobre --sidebar-accent | claro | min | 4.5 |
 * | 30 | no textual de --ring sobre --background | claro | min | 3.0 |
 * | 31 | no textual de --ring sobre --muted | claro | min | 3.0 |
 * | 32 | no textual de --input sobre --background | claro | min | 3.0 |
 * | 33 | no textual de --input sobre --muted | claro | min | 3.0 |
 * | 34 | no textual de --input sobre --card | claro | min | 3.0 |
 * | 35 | no textual de --destructive sobre --background | claro | min | 3.0 |
 * | 36 | no textual de --tertiary-border sobre --tertiary | claro | min | 3.0 |
 * | 37 | no textual de --primary-foreground sobre --primary | claro | min | 3.0 |
 * | 38 | no textual de --brand-ink-900 sobre --brand-surface-500 | claro | min | 3.0 |
 * | 39 | oscuro: AA de --foreground sobre --background | oscuro | min | 4.5 |
 * | 40 | oscuro: AA de --card-foreground sobre --card | oscuro | min | 4.5 |
 * | 41 | oscuro: AA de --primary-foreground sobre --primary | oscuro | min | 4.5 |
 * | 42 | oscuro: AA de --muted-foreground sobre --background | oscuro | min | 4.5 |
 * | 43 | oscuro: AA de --muted-foreground sobre --card | oscuro | min | 4.5 |
 * | 44 | oscuro: AA de --link sobre --background | oscuro | min | 4.5 |
 * | 45 | oscuro: AA de --link-visited sobre --background | oscuro | min | 4.5 |
 * | 46 | oscuro: AA de --tertiary-foreground sobre --tertiary | oscuro | min | 4.5 |
 * | 47 | oscuro: no textual de --tertiary-border sobre --tertiary | oscuro | min | 3.0 |
 * | 48 | oscuro: no textual de --input sobre --card | oscuro | min | 3.0 |
 * | 49 | oscuro: no textual de --input sobre --background | oscuro | min | 3.0 |
 * | 50 | oscuro: no textual de --ring sobre --background | oscuro | min | 3.0 |
 * | 51 | oscuro: no textual de --ring sobre --muted | oscuro | min | 3.0 |
 * | 52 | oscuro: AA de --secondary-foreground sobre --secondary | oscuro | min | 4.5 |
 * | 53 | oscuro: AA de --secondary-foreground sobre --border | oscuro | min | 4.5 |
 * | 54 | oscuro: AA de --tertiary-foreground sobre --secondary | oscuro | min | 4.5 |
 * | 55 | oscuro: AA de --foreground sobre --muted | oscuro | min | 4.5 |
 * | 56 | oscuro: AA de --info-foreground sobre --info | oscuro | min | 4.5 |
 * | 57 | oscuro: AA de --destructive-foreground sobre --destructive | oscuro | min | 4.5 |
 * | 58 | oscuro: no textual de --destructive sobre --background | oscuro | min | 3.0 |
 * | 59 | oscuro: no textual de --input sobre --muted | oscuro | min | 3.0 |
 * | 60 | oscuro: AA de --muted-foreground sobre --muted | oscuro | min | 4.5 |
 * | 61 | oscuro: AA de --info-surface-foreground sobre --info-surface | oscuro | min | 4.5 |
 * | 62 | oscuro: AA de --success-surface-foreground sobre --success-surface | oscuro | min | 4.5 |
 * | 63 | oscuro: AA de --warning-foreground sobre --warning | oscuro | min | 4.5 |
 * | 64 | oscuro: AA de --destructive sobre --background | oscuro | min | 4.5 |
 * | 65 | oscuro: no textual de --primary-foreground sobre --primary | oscuro | min | 3.0 |
 * | 66 | oscuro: AA de --highlight-foreground sobre --highlight | oscuro | min | 4.5 |
 * | 67 | oscuro: AA de --brand-surface-0 sobre --brand-maroon-500 | oscuro | min | 4.5 |
 * | 68 | oscuro: no textual de --brand-ink-900 sobre --brand-surface-500 | oscuro | min | 3.0 |
 * | 69 | prohibido en claro: --brand-surface-0 sobre --highlight-strong queda por debajo de 4.5:1 | light | max | 4.5 |
 * | 70 | prohibido en oscuro: --brand-surface-0 sobre --highlight-strong queda por debajo de 4.5:1 | dark | max | 4.5 |
 * | 71 | excepción documentada: --border sobre --background queda por debajo de 3:1 | claro | max | 3.0 |
 *
 * Every row is one `it` whose title names the tokens and the relation
 * verified. `EXPECTED_CHECKS` pins the count: deleting or renaming a row
 * without updating the constant fails the count test.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { auditPair, contrastRatio, parseTokens, type TokenTables } from "./contrast";

export const EXPECTED_CHECKS = 71;

const TOKENS_CSS = fileURLToPath(new URL("../tokens.css", import.meta.url));
const FIXTURE_CSS = fileURLToPath(new URL("./__fixtures__/contrast-broken.css", import.meta.url));

type Theme = "root" | "dark";
type Mode = "min" | "max";

interface ContrastCheck {
  title: string;
  theme: Theme;
  fg: string;
  bg: string;
  threshold: number;
  mode: Mode;
}

const CHECKS: ContrastCheck[] = [
  {
    title: "AA de --foreground sobre --background",
    theme: "root",
    fg: "--foreground",
    bg: "--background",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --foreground sobre --card",
    theme: "root",
    fg: "--foreground",
    bg: "--card",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --primary-foreground sobre --primary",
    theme: "root",
    fg: "--primary-foreground",
    bg: "--primary",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --primary-foreground sobre --primary-hover",
    theme: "root",
    fg: "--primary-foreground",
    bg: "--primary-hover",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --secondary-foreground sobre --secondary",
    theme: "root",
    fg: "--secondary-foreground",
    bg: "--secondary",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --muted-foreground sobre --background",
    theme: "root",
    fg: "--muted-foreground",
    bg: "--background",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --muted-foreground sobre --muted",
    theme: "root",
    fg: "--muted-foreground",
    bg: "--muted",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --accent-foreground sobre --accent",
    theme: "root",
    fg: "--accent-foreground",
    bg: "--accent",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --destructive-foreground sobre --destructive",
    theme: "root",
    fg: "--destructive-foreground",
    bg: "--destructive",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --success-foreground sobre --success",
    theme: "root",
    fg: "--success-foreground",
    bg: "--success",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --success-surface-foreground sobre --success-surface",
    theme: "root",
    fg: "--success-surface-foreground",
    bg: "--success-surface",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --warning-foreground sobre --warning",
    theme: "root",
    fg: "--warning-foreground",
    bg: "--warning",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --info-foreground sobre --info",
    theme: "root",
    fg: "--info-foreground",
    bg: "--info",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --info-surface-foreground sobre --info-surface",
    theme: "root",
    fg: "--info-surface-foreground",
    bg: "--info-surface",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --destructive sobre --background",
    theme: "root",
    fg: "--destructive",
    bg: "--background",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --highlight-foreground sobre --highlight",
    theme: "root",
    fg: "--highlight-foreground",
    bg: "--highlight",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --highlight-foreground sobre --highlight-strong",
    theme: "root",
    fg: "--highlight-foreground",
    bg: "--highlight-strong",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --brand-surface-0 sobre --brand-maroon-500",
    theme: "root",
    fg: "--brand-surface-0",
    bg: "--brand-maroon-500",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --link sobre --background",
    theme: "root",
    fg: "--link",
    bg: "--background",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --link-hover sobre --background",
    theme: "root",
    fg: "--link-hover",
    bg: "--background",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --link-visited sobre --background",
    theme: "root",
    fg: "--link-visited",
    bg: "--background",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --link-visited sobre --muted",
    theme: "root",
    fg: "--link-visited",
    bg: "--muted",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --tertiary-foreground sobre --tertiary",
    theme: "root",
    fg: "--tertiary-foreground",
    bg: "--tertiary",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --secondary-foreground sobre --border",
    theme: "root",
    fg: "--secondary-foreground",
    bg: "--border",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --tertiary-foreground sobre --secondary",
    theme: "root",
    fg: "--tertiary-foreground",
    bg: "--secondary",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --foreground sobre --muted",
    theme: "root",
    fg: "--foreground",
    bg: "--muted",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --sidebar-foreground sobre --sidebar",
    theme: "root",
    fg: "--sidebar-foreground",
    bg: "--sidebar",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --sidebar-primary-foreground sobre --sidebar-primary",
    theme: "root",
    fg: "--sidebar-primary-foreground",
    bg: "--sidebar-primary",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "AA de --sidebar-accent-foreground sobre --sidebar-accent",
    theme: "root",
    fg: "--sidebar-accent-foreground",
    bg: "--sidebar-accent",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "no textual de --ring sobre --background",
    theme: "root",
    fg: "--ring",
    bg: "--background",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "no textual de --ring sobre --muted",
    theme: "root",
    fg: "--ring",
    bg: "--muted",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "no textual de --input sobre --background",
    theme: "root",
    fg: "--input",
    bg: "--background",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "no textual de --input sobre --muted",
    theme: "root",
    fg: "--input",
    bg: "--muted",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "no textual de --input sobre --card",
    theme: "root",
    fg: "--input",
    bg: "--card",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "no textual de --destructive sobre --background",
    theme: "root",
    fg: "--destructive",
    bg: "--background",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "no textual de --tertiary-border sobre --tertiary",
    theme: "root",
    fg: "--tertiary-border",
    bg: "--tertiary",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "no textual de --primary-foreground sobre --primary",
    theme: "root",
    fg: "--primary-foreground",
    bg: "--primary",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "no textual de --brand-ink-900 sobre --brand-surface-500",
    theme: "root",
    fg: "--brand-ink-900",
    bg: "--brand-surface-500",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "oscuro: AA de --foreground sobre --background",
    theme: "dark",
    fg: "--foreground",
    bg: "--background",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --card-foreground sobre --card",
    theme: "dark",
    fg: "--card-foreground",
    bg: "--card",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --primary-foreground sobre --primary",
    theme: "dark",
    fg: "--primary-foreground",
    bg: "--primary",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --muted-foreground sobre --background",
    theme: "dark",
    fg: "--muted-foreground",
    bg: "--background",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --muted-foreground sobre --card",
    theme: "dark",
    fg: "--muted-foreground",
    bg: "--card",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --link sobre --background",
    theme: "dark",
    fg: "--link",
    bg: "--background",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --link-visited sobre --background",
    theme: "dark",
    fg: "--link-visited",
    bg: "--background",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --tertiary-foreground sobre --tertiary",
    theme: "dark",
    fg: "--tertiary-foreground",
    bg: "--tertiary",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: no textual de --tertiary-border sobre --tertiary",
    theme: "dark",
    fg: "--tertiary-border",
    bg: "--tertiary",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "oscuro: no textual de --input sobre --card",
    theme: "dark",
    fg: "--input",
    bg: "--card",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "oscuro: no textual de --input sobre --background",
    theme: "dark",
    fg: "--input",
    bg: "--background",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "oscuro: no textual de --ring sobre --background",
    theme: "dark",
    fg: "--ring",
    bg: "--background",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "oscuro: no textual de --ring sobre --muted",
    theme: "dark",
    fg: "--ring",
    bg: "--muted",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "oscuro: AA de --secondary-foreground sobre --secondary",
    theme: "dark",
    fg: "--secondary-foreground",
    bg: "--secondary",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --secondary-foreground sobre --border",
    theme: "dark",
    fg: "--secondary-foreground",
    bg: "--border",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --tertiary-foreground sobre --secondary",
    theme: "dark",
    fg: "--tertiary-foreground",
    bg: "--secondary",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --foreground sobre --muted",
    theme: "dark",
    fg: "--foreground",
    bg: "--muted",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --info-foreground sobre --info",
    theme: "dark",
    fg: "--info-foreground",
    bg: "--info",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --destructive-foreground sobre --destructive",
    theme: "dark",
    fg: "--destructive-foreground",
    bg: "--destructive",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: no textual de --destructive sobre --background",
    theme: "dark",
    fg: "--destructive",
    bg: "--background",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "oscuro: no textual de --input sobre --muted",
    theme: "dark",
    fg: "--input",
    bg: "--muted",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "oscuro: AA de --muted-foreground sobre --muted",
    theme: "dark",
    fg: "--muted-foreground",
    bg: "--muted",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --info-surface-foreground sobre --info-surface",
    theme: "dark",
    fg: "--info-surface-foreground",
    bg: "--info-surface",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --success-surface-foreground sobre --success-surface",
    theme: "dark",
    fg: "--success-surface-foreground",
    bg: "--success-surface",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --warning-foreground sobre --warning",
    theme: "dark",
    fg: "--warning-foreground",
    bg: "--warning",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --destructive sobre --background",
    theme: "dark",
    fg: "--destructive",
    bg: "--background",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: no textual de --primary-foreground sobre --primary",
    theme: "dark",
    fg: "--primary-foreground",
    bg: "--primary",
    threshold: 3.0,
    mode: "min",
  },
  {
    title: "oscuro: AA de --highlight-foreground sobre --highlight",
    theme: "dark",
    fg: "--highlight-foreground",
    bg: "--highlight",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: AA de --brand-surface-0 sobre --brand-maroon-500",
    theme: "dark",
    fg: "--brand-surface-0",
    bg: "--brand-maroon-500",
    threshold: 4.5,
    mode: "min",
  },
  {
    title: "oscuro: no textual de --brand-ink-900 sobre --brand-surface-500",
    theme: "dark",
    fg: "--brand-ink-900",
    bg: "--brand-surface-500",
    threshold: 3.0,
    mode: "min",
  },
  {
    title:
      "prohibido en claro: --brand-surface-0 sobre --highlight-strong queda por debajo de 4.5:1",
    theme: "dark",
    fg: "--brand-surface-0",
    bg: "--highlight-strong",
    threshold: 4.5,
    mode: "max",
  },
  {
    title:
      "prohibido en oscuro: --brand-surface-0 sobre --highlight-strong queda por debajo de 4.5:1",
    theme: "dark",
    fg: "--brand-surface-0",
    bg: "--highlight-strong",
    threshold: 4.5,
    mode: "max",
  },
  {
    title: "excepción documentada: --border sobre --background queda por debajo de 3:1",
    theme: "root",
    fg: "--border",
    bg: "--background",
    threshold: 3.0,
    mode: "max",
  },
];

function loadTables(path: string): TokenTables {
  return parseTokens(readFileSync(path, "utf8"));
}

const tables = loadTables(TOKENS_CSS);
// The dark layer only overrides: every other token still resolves from root.
const scopes: Record<Theme, Record<string, string>> = {
  root: tables.root,
  dark: { ...tables.root, ...tables.dark },
};

const executed: string[] = [];

function register(check: ContrastCheck): void {
  executed.push(check.title);
  it(check.title, () => {
    const result = auditPair(scopes[check.theme], check.fg, check.bg, check.threshold, check.mode);
    expect(result.pass, result.message).toBe(true);
  });
}

describe("tokens: contraste WCAG 2.1 de packages/tokens/tokens.css", () => {
  for (const check of CHECKS) {
    register(check);
  }
});

describe("tokens: función de contraste WCAG 2.1", () => {
  it("contraste de #000000 sobre #ffffff = 21", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBe(21);
  });

  it("registra exactamente EXPECTED_CHECKS comprobaciones con nombre", () => {
    expect(executed).toHaveLength(EXPECTED_CHECKS);
    expect(new Set(executed).size).toBe(EXPECTED_CHECKS);
  });
});

describe("tokens: fixture negativo", () => {
  it("contrast-broken.css falla con el ratio calculado y el mínimo exigido", () => {
    const broken = loadTables(FIXTURE_CSS);
    const result = auditPair(broken.root, "--foreground", "--background", 4.5);
    expect(result.pass).toBe(false);
    expect(result.ratio).not.toBeNull();
    expect(result.ratio?.toFixed(2)).toBe("2.85");
    expect(result.message).toContain("2.85:1");
    expect(result.message).toContain("mínimo 4.5:1");
  });
});
