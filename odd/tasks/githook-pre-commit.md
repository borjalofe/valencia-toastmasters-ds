# Versioned pre-commit githook with staged Biome, typecheck and Vitest

Tracker: borjalofe/valencia-toastmasters-ds issue #3 ([UPDATE] M1-03). Branch: `issue/3-githook-pre-commit`.
Spec source: the issue body is canonical; `## Specs` quotes its observable strings verbatim.

## Specs

- S1: `.githooks/pre-commit` executable and versioned with three steps: (a) `pnpm exec biome check --staged`, which only analyses the files in the git index; (b) `pnpm tsc --noEmit`; (c) `pnpm vitest run --typecheck`.
- S2: the hook stops at the first failed step, prints the step and the files that broke it, and returns exit 1.
- S3: root `package.json` script `prepare` running `git config core.hooksPath .githooks`. No `docker` and no `playwright` in the hook.
- S4: acceptance 1 - after `pnpm install`, `git config core.hooksPath` returns `.githooks`.
- S5: acceptance 2 - with a staged file that violates the formatter, the hook exits 1 and the output names `biome` and the path.
- S6: acceptance 3 - with a staged file with a type error, the hook exits 1 and the output names `tsc`.
- S7: acceptance 4 - with a failing unit test, the hook exits 1 and the output names `vitest`.
- S8: acceptance 5 - a modified but unstaged file does not appear in the hook output.
- S9: acceptance 6 - `grep -cE 'docker|playwright' .githooks/pre-commit` returns 0.
- S10: documentation - "Githook pre-commit" section in `README.md` with `git config core.hooksPath .githooks`, the three steps and why Playwright stays in CI; `docs/adr/0001-estructura-monorepo.md` notes discarding husky.
- S11: validation - `bash .githooks/pre-commit` with a clean staged file exits 0; with a Biome-violating staged file exits 1; `pnpm biome ci .` exits 0.

Exclusions: Playwright, Lighthouse and Docker run in CI (Playwright issue of this milestone). Husky is discarded. Unstaged files are not analysed.

## Tasks

- T1 (S1-S3): `.githooks/pre-commit` with the three steps and root `prepare` script.
- T2 (S4-S9, S11): verify the six acceptance behaviors and the three validation commands.
- T3 (S10): README section and ADR 0001 note.

## Log

- L1: user request verbatim: "implementa #3"
- L2: user decision: implement M1-06 (issue #6) first and then #3. Issue #6 delivered in PR #100.
- L3: branch `issue/3-githook-pre-commit` created stacked on `issue/6-vitest-harness` (326ab6f), because the hook's Vitest step needs the harness and its tests to reach exit 0. Trace declared for issue 3.
- L4: native review review-4ffb3e9102d7d3d5 approved with non-blocking advisories. User chose to close docs and hook-message findings in the same PR: README wording (R2-003, R3-05, R4-unstaged-guarantee), single label per step (R2-001), hook comment (R2-002) and remediation message (R3-04, R4-fail-remediation-message). R3-01, R3-02, R3-03 and R4-no-step-timing stay as follow-ups. Re-verified hook exit 0 with clean staged files and exit 1 naming biome and the path with a formatter violation.
- L5: second native review review-bd95c507dbb2346c approved with six non-blocking findings, all fixed in this PR: R3-001 (README step-1 wording), R2-001 and R4-remediation-stage (staging guidance), R4-hook-comment-fallback (manual command in the header comment), R2-002 (printf %q) and R2-003 (this log line).
- L6: third native review review-d55c0b1b0449457f approved with four non-blocking findings. R3-001 and R4-remediation-stage-all-steps fixed here by giving each hook step its own remediation line (git add only for step 1), and R2-001 fixed by listing the review ids above. R3-002 stays a follow-up: a shell test pinning the hook output.
- L7: fourth native review review-04f385a619afa0d3 found R4-remediation-omits-staging as CRITICAL; the correction restored git add in steps 2 and 3 (commit edc2849) and the targeted validator approved it. User chose to document, not fix, the Biome gap found while committing that change: biome check --staged exits 1 with "No files were processed in the specified paths" when the only staged path is .githooks/pre-commit, so the README now names the two workarounds. Open follow-ups: R3-003 (default for the fail guidance argument), R3-01, R3-02, R3-03 shell test and R4-no-step-timing.
