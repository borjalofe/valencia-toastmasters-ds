import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const readText = (path: string) => readFileSync(join(root, path), "utf8");

test("S1: the root manifest and the lockfile carry no netlify-cli", () => {
  const manifest = JSON.parse(readText("package.json")) as {
    devDependencies?: Record<string, string>;
  };
  expect(manifest.devDependencies?.["netlify-cli"]).toBeUndefined();
  expect(readText("pnpm-lock.yaml")).not.toMatch(/netlify/i);
});

test("S2: allowBuilds does not list netlify-cli", () => {
  expect(readText("pnpm-workspace.yaml")).not.toMatch(/netlify-cli/);
});

test("S3: the deploy step pins the CLI version through pnpm dlx", () => {
  const workflow = readText(".github/workflows/deploy-storybook.yml");
  expect(workflow).toContain("pnpm --package=netlify-cli@23.15.1 dlx netlify deploy --prod");
  expect(workflow).not.toContain("pnpm exec netlify");
});

test("S5: ADR 0009 is accepted and the storybook docs state the invocation", () => {
  const adr = readText("docs/adr/0009-netlify-cli-por-dlx.md");
  expect(adr).toMatch(/Status: accepted/);
  expect(adr).toContain("Keeping `netlify-cli` as a devDependency and accepting the advisories");
  expect(readText("docs/storybook.md")).toContain(
    "pnpm --package=netlify-cli@23.15.1 dlx netlify deploy",
  );
});
