import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const workflow = readFileSync(join(root, ".github/workflows/deploy-storybook.yml"), "utf8");

function stepBlock(name: string, nextName: string): string {
  const start = workflow.indexOf(`- name: ${name}`);
  const end = workflow.indexOf(`- name: ${nextName}`, start + 1);
  expect(start).toBeGreaterThan(-1);
  expect(end).toBeGreaterThan(start);
  return workflow.slice(start, end);
}

function guardScript(): string {
  const lines = stepBlock("Check the Netlify values", "Install dependencies").split("\n");
  const runAt = lines.findIndex((line) => line.trim() === "run: |");
  expect(runAt).toBeGreaterThan(-1);
  return lines
    .slice(runAt + 1)
    .map((line) => line.replace(/^ {10}/, ""))
    .join("\n");
}

function runGuard(site: string, token: string) {
  return spawnSync("bash", ["-c", guardScript()], {
    encoding: "utf8",
    env: { ...process.env, NETLIFY_SITE_ID: site, NETLIFY_AUTH_TOKEN: token },
  });
}

test("S1: the guard reads both values, runs before the deploy and fails naming each missing one", () => {
  const block = stepBlock("Check the Netlify values", "Install dependencies");
  const open = "$" + "{{";
  expect(block).toContain(`NETLIFY_SITE_ID: ${open} secrets.NETLIFY_SITE_ID }}`);
  expect(block).toContain(`NETLIFY_AUTH_TOKEN: ${open} secrets.NETLIFY_AUTH_TOKEN }}`);
  expect(block).not.toContain("continue-on-error");
  expect(workflow.indexOf("- name: Check the Netlify values")).toBeLessThan(
    workflow.indexOf("- name: Deploy to Netlify"),
  );

  const cases: [string, string, string][] = [
    ["", "", "NETLIFY_SITE_ID NETLIFY_AUTH_TOKEN"],
    ["site-value", "", "NETLIFY_AUTH_TOKEN"],
    ["", "token-value", "NETLIFY_SITE_ID"],
  ];
  for (const [site, token, missing] of cases) {
    const result = runGuard(site, token);
    expect(result.status).toBe(1);
    expect(result.stdout).toContain("::error::");
    expect(result.stdout).toContain(missing);
  }
});

test("S2: the guard exits 0 with both values and the deploy command is unchanged", () => {
  const result = runGuard("site-value", "token-value");
  expect(result.status).toBe(0);
  expect(result.stdout).toBe("");
  expect(workflow).toContain(
    'run: pnpm --package=netlify-cli@23.15.1 dlx netlify deploy --prod --dir=apps/storybook/storybook-static --site "$NETLIFY_SITE_ID" --auth "$NETLIFY_AUTH_TOKEN" --message "release $RELEASE_TAG"',
  );
});

test("S4: the docs state that the job fails in the guard with that message", () => {
  const docs = readFileSync(join(root, "docs/storybook.md"), "utf8");
  expect(docs).toMatch(
    /`Check the Netlify values`[\s\S]*when either\s+value is empty the job fails in that step/,
  );
});
