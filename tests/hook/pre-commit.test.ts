import { spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, expect, test } from "vitest";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const hookPath = join(repoRoot, ".githooks", "pre-commit");

const STEPS = [
  {
    label: "1/3 biome",
    command: "pnpm exec biome check --staged",
    guidance: "Fix the reported problems, stage the fixed files with git add, and commit again.",
  },
  {
    label: "2/3 tsc",
    command: "pnpm tsc --noEmit",
    guidance: "Fix the reported type errors, stage the fix with git add, and commit again.",
  },
  {
    label: "3/3 vitest",
    command: "pnpm vitest run --typecheck",
    guidance: "Fix the reported failures, stage the fix with git add, and commit again.",
  },
];

const OK_LINE = "\n[pre-commit] OK: biome, tsc and vitest passed.\n";

const GENERIC_GUIDANCE = "Fix the reported problem, stage the fix with git add, and commit again.";

const DURATION = String.raw`\d+\.\d{2}s`;

const escapeRegex = (literal: string) => literal.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const banner = (label: string, command: string) => `\n[pre-commit] ${label}: ${command}\n`;

const doneLine = (label: string) => `${escapeRegex(`[pre-commit] ${label} done in `)}${DURATION}\n`;

const failure = (label: string, reason: string) =>
  new RegExp(
    `^\\n\\[pre-commit\\] FAILED at step ${escapeRegex(label)} after ${DURATION}\\.\\n\\[pre-commit\\] ${escapeRegex(reason)}\\n$`,
  );

let workDir = "";
let callsFile = "";

function git(...args: string[]) {
  const result = spawnSync(
    "git",
    [
      "-c",
      "commit.gpgsign=false",
      "-c",
      "core.hooksPath=/dev/null",
      "-c",
      "user.email=hook@example.test",
      "-c",
      "user.name=Hook Test",
      ...args,
    ],
    {
      cwd: workDir,
      encoding: "utf8",
      timeout: 10_000,
      env: { ...process.env, GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_SYSTEM: "/dev/null" },
    },
  );
  if (result.status !== 0) {
    throw new Error(`git ${args.join(" ")} failed: ${result.stderr}`);
  }
}

beforeEach(() => {
  workDir = mkdtempSync(join(tmpdir(), "hook-test-"));
  callsFile = join(workDir, "pnpm-calls.log");
  writeFileSync(callsFile, "");

  const binDir = join(workDir, "bin");
  mkdirSync(binDir);
  const stub = join(binDir, "pnpm");
  writeFileSync(
    stub,
    [
      "#!/usr/bin/env bash",
      'printf "pnpm %s\\n" "$*" >> "$HOOK_STUB_CALLS"',
      'case "$*" in',
      '  "$' + '{HOOK_STUB_FAIL_PREFIX:-__never__}"*) exit 1 ;;',
      "esac",
      "exit 0",
      "",
    ].join("\n"),
  );
  chmodSync(stub, 0o755);

  git("init", "-q", "-b", "main");
  writeFileSync(join(workDir, "tracked.ts"), "export const value = 1;\n");
  git("add", "tracked.ts");
  git("commit", "-q", "-m", "base");
  writeFileSync(join(workDir, "tracked.ts"), "export const value = 2;\n");
  git("add", "tracked.ts");
});

afterEach(() => {
  rmSync(workDir, { recursive: true, force: true });
});

function runHook(failPrefix = "") {
  const result = spawnSync("bash", [hookPath], {
    cwd: workDir,
    encoding: "utf8",
    timeout: 10_000,
    env: {
      ...process.env,
      PATH: `${join(workDir, "bin")}:${process.env.PATH ?? ""}`,
      HOOK_STUB_CALLS: callsFile,
      HOOK_STUB_FAIL_PREFIX: failPrefix,
    },
  });
  const calls = readFileSync(callsFile, "utf8")
    .split("\n")
    .filter((line) => line.length > 0);
  return { status: result.status, stdout: result.stdout, stderr: result.stderr, calls };
}

function runSourced(body: string) {
  const script = ["set -euo pipefail", 'source "$HOOK_PATH"', body].join("\n");
  const result = spawnSync("bash", ["-c", script], {
    cwd: workDir,
    encoding: "utf8",
    timeout: 10_000,
    env: {
      ...process.env,
      PATH: `${join(workDir, "bin")}:${process.env.PATH ?? ""}`,
      HOOK_STUB_CALLS: callsFile,
      HOOK_PATH: hookPath,
    },
  });
  return { status: result.status, stdout: result.stdout, stderr: result.stderr };
}

test("fail() without any argument prints the banner instead of an unbound variable", () => {
  const run = runSourced("fail");

  expect(run.status).toBe(1);
  expect(run.stdout).toBe("");
  expect(run.stderr).toBe(
    `\n[pre-commit] FAILED at step unknown.\n[pre-commit] ${GENERIC_GUIDANCE}\n`,
  );
});

test("fail() without a guidance argument prints the generic line and exits 1", () => {
  const run = runSourced('fail "9/9 demo"');

  expect(run.status).toBe(1);
  expect(run.stdout).toBe("");
  expect(run.stderr).toBe(
    `\n[pre-commit] FAILED at step 9/9 demo.\n[pre-commit] ${GENERIC_GUIDANCE}\n`,
  );
});

test("run_step() with an empty guidance falls back to the generic line", () => {
  const run = runSourced('run_step "9/9 demo" "" false');

  expect(run.status).toBe(1);
  expect(run.stderr).toMatch(failure("9/9 demo", GENERIC_GUIDANCE));
});

test("run_step() without a command says so and prints the banner", () => {
  const note = "[pre-commit] run_step needs a label, a guidance and a command.\n";

  const oneArg = runSourced('run_step "9/9 demo"');
  expect(oneArg.status).toBe(1);
  expect(oneArg.stdout).toBe("");
  expect(oneArg.stderr).toBe(
    `${note}\n[pre-commit] FAILED at step 9/9 demo.\n[pre-commit] ${GENERIC_GUIDANCE}\n`,
  );

  const twoArgs = runSourced('run_step "9/9 demo" "pnpm lint"');
  expect(twoArgs.status).toBe(1);
  expect(twoArgs.stdout).toBe("");
  expect(twoArgs.stderr).toBe(
    `${note}\n[pre-commit] FAILED at step 9/9 demo.\n[pre-commit] pnpm lint\n`,
  );
});

test("an unstaged change in a tracked file stops the hook before any step runs", () => {
  writeFileSync(join(workDir, "tracked.ts"), "export const value = 3;\n");

  const run = runHook();

  expect(run.status).toBe(1);
  expect(run.stdout).toBe("");
  expect(run.calls).toEqual([]);
  expect(run.stderr).toBe(
    [
      "[pre-commit] These tracked files have changes that are not staged:",
      "[pre-commit]   tracked.ts",
      "",
      "[pre-commit] FAILED at step preflight.",
      "[pre-commit] Stage the changes with git add or stash them with git stash --keep-index so the hook checks what the commit records, then commit again.",
      "",
    ].join("\n"),
  );
});

test("a failing git diff stops the hook instead of passing the preflight", () => {
  writeFileSync(join(workDir, ".git", "index"), "not an index\n");

  const run = runHook();

  expect(run.status).toBe(1);
  expect(run.stdout).toBe("");
  expect(run.calls).toEqual([]);
  expect(run.stderr).toContain("[pre-commit] FAILED at step preflight.\n");
  expect(run.stderr).toContain(
    "[pre-commit] git diff failed, so the hook cannot tell the working tree from the index. Fix the reported git error, then commit again.\n",
  );
});

test("a passing tree prints the three banners, their durations and the OK line, and exits 0", () => {
  const run = runHook();

  expect(run.status).toBe(0);
  const expected = new RegExp(
    `^${STEPS.map((step) => `${escapeRegex(banner(step.label, step.command))}${doneLine(step.label)}`).join("")}${escapeRegex(OK_LINE)}$`,
  );
  expect(run.stdout).toMatch(expected);
  expect(run.stderr).toBe("");
  expect(run.calls).toEqual(STEPS.map((step) => step.command));
});

for (const [index, failing] of STEPS.entries()) {
  test(`a failure at ${failing.label} prints its duration and remediation line and exits 1`, () => {
    const run = runHook(failing.command.replace(/^pnpm /, ""));

    expect(run.status).toBe(1);
    expect(run.stdout).toMatch(
      new RegExp(
        `^${STEPS.slice(0, index + 1)
          .map((step, at) =>
            at === index
              ? escapeRegex(banner(step.label, step.command))
              : `${escapeRegex(banner(step.label, step.command))}${doneLine(step.label)}`,
          )
          .join("")}$`,
      ),
    );
    expect(run.stderr).toMatch(failure(failing.label, failing.guidance));
    expect(run.calls).toEqual(STEPS.slice(0, index + 1).map((step) => step.command));
  });
}
