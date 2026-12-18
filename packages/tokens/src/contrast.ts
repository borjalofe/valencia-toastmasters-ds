/**
 * WCAG 2.1 contrast helpers, ported from `scripts/verify_tokens.py` in the
 * archive repository `valencia-toastmasters-design-system`.
 *
 * The parsing rules keep the archive semantics: declarations are collected per
 * block (`:root`, `.dark`, `@theme inline`), a value that is only `var(--x)`
 * resolves inside the same scope, and colours are compared as expanded hex.
 */

export type TokenTables = {
  root: Record<string, string>;
  dark: Record<string, string>;
  theme: Record<string, string>;
};

export type PairMode = "min" | "max";

export interface PairAudit {
  pass: boolean;
  ratio: number | null;
  message: string;
}

const DECL = /^\s*(--[a-z0-9-]+)\s*:\s*([^;]+);/;
const VAR_ONLY = /^var\(\s*(--[a-z0-9-]+)\s*\)$/;
const SHORT_HEX = /^#[0-9a-f]{3}$/;

function target(stripped: string, tables: TokenTables): Record<string, string> | null {
  if (stripped.startsWith(":root")) {
    return tables.root;
  }
  if (stripped.startsWith(".dark")) {
    return tables.dark;
  }
  if (stripped.startsWith("@theme")) {
    return tables.theme;
  }
  return null;
}

export function parseTokens(css: string): TokenTables {
  const tables: TokenTables = { root: {}, dark: {}, theme: {} };
  let current: Record<string, string> | null = null;
  for (const line of css.split(/\r?\n/)) {
    const stripped = line.trim();
    if (stripped.endsWith("{")) {
      current = target(stripped, tables);
      continue;
    }
    if (stripped === "}") {
      current = null;
      continue;
    }
    if (current === null) {
      continue;
    }
    const match = DECL.exec(line);
    if (match) {
      current[match[1]] = match[2].trim();
    }
  }
  return tables;
}

export function resolveToken(
  name: string,
  table: Record<string, string>,
  seen: Set<string> = new Set(),
): string | undefined {
  const token = name.startsWith("--") ? name : `--${name}`;
  if (seen.has(token)) {
    return undefined;
  }
  seen.add(token);
  const raw = table[token];
  if (raw === undefined) {
    return undefined;
  }
  const match = VAR_ONLY.exec(raw.trim());
  if (match) {
    return resolveToken(match[1], table, seen);
  }
  return raw;
}

export function expandHex(value: string): string {
  const trimmed = value.trim().toLowerCase();
  if (SHORT_HEX.test(trimmed)) {
    const [r, g, b] = trimmed.slice(1);
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  return trimmed;
}

function linear(channel: number): number {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number {
  const h = expandHex(hex).slice(1);
  const r = Number.parseInt(h.slice(0, 2), 16);
  const g = Number.parseInt(h.slice(2, 4), 16);
  const b = Number.parseInt(h.slice(4, 6), 16);
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const high = Math.max(la, lb);
  const low = Math.min(la, lb);
  return (high + 0.05) / (low + 0.05);
}

/**
 * Audits one foreground/background pair. `min` requires the ratio to reach the
 * threshold (AA text 4.5:1, non-text 3:1); `max` requires it to stay below the
 * threshold (the forbidden white-on-gold pair and the decorative border). The
 * message always carries the computed ratio and the threshold, so a failure
 * names both numbers.
 */
export function auditPair(
  table: Record<string, string>,
  fgToken: string,
  bgToken: string,
  threshold: number,
  mode: PairMode = "min",
): PairAudit {
  const fg = resolveToken(fgToken, table);
  const bg = resolveToken(bgToken, table);
  if (!fg?.startsWith("#") || !bg?.startsWith("#")) {
    return {
      pass: false,
      ratio: null,
      message: `${fgToken} sobre ${bgToken}: no se pudo resolver a un color (${fg ?? "sin valor"} / ${bg ?? "sin valor"})`,
    };
  }
  const ratio = contrastRatio(fg, bg);
  const measured = `${fgToken} sobre ${bgToken} = ${ratio.toFixed(2)}:1`;
  if (mode === "min") {
    return {
      pass: ratio >= threshold,
      ratio,
      message: `${measured}, mínimo ${threshold}:1`,
    };
  }
  return {
    pass: ratio < threshold,
    ratio,
    message: `${measured}, debe quedar por debajo de ${threshold}:1`,
  };
}
