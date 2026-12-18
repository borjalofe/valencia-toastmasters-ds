# ADR 0002: Pre-commit validation scope

- Status: accepted
- Date: 2026-12-18

## Context

The pre-commit hook runs three checks. Step 1 (`pnpm exec biome check --staged`) selects paths from the git index. Step 2 (`pnpm tsc --noEmit`) and step 3 (`pnpm vitest run --typecheck`) read the whole working tree, because a type error or a failing test can cross package boundaries and neither tool can be pointed at the index.

Git records the index, not the working tree. So the hook can pass on content the commit does not carry: a type error staged in `packages/ui`, corrected only in the working tree, passes `tsc` while the commit keeps the error. The reverse also happens: an unrelated unstaged edit that breaks the typecheck blocks a commit that is fine.

## Decision

The hook refuses to run until every tracked file in the working tree matches the index.

`check_clean_index()` runs before step 1 and inspects `git diff --name-only`, the tracked files where the working tree differs from the index. When the list is not empty the hook prints each path, fails at step `preflight` and exits 1 without running Biome, `tsc` or Vitest. The developer stages the change with `git add` or keeps the index and stashes the rest with `git stash --keep-index`, then commits again. A plain `git stash` would also remove the staged changes and leave nothing to commit. When `git diff --name-only` exits non-zero the hook fails at `preflight` with the git error instead of reading the empty output as a clean tree. On a clean tree the index and the working tree are the same content for every tracked file, so the three checks validate exactly what the commit records, and steps 2 and 3 stay as they are: whole-tree `tsc --noEmit` and `vitest run --typecheck`.

Two cases stay outside this guarantee. Untracked files are read by `tsc` and `vitest`, so an untracked source file can still fail or pass a commit that does not include it; the hook does not refuse untracked files, because a scratch note in the repository root would block every commit. Tracked files marked `assume-unchanged` or `skip-worktree` are skipped by `git diff`, so their index copy is validated while a different working-tree copy is neither reported nor committed.

## Rejected alternatives

- **Validate the staged tree in a temporary worktree.** Export the index (`git checkout-index --prefix=…`) into a scratch directory and run `tsc` and `vitest` there, with `node_modules` linked back. That validates the commit exactly, but it needs its own install wiring, duplicates the workspace paths and makes every commit slower. The same guarantee is cheaper by requiring the tree to match the index before validating.
- **Keep working-tree validation and document the gap.** Zero new behavior in the hook, but the commit that leaves the terminal is still unverified, and the developer has to remember the mismatch. Documenting a known hole is weaker than refusing it.
- **Validate only the staged files.** Pointing `tsc` or `vitest` at the staged subset breaks cross-package type resolution and skips tests whose subject was staged earlier. Biome already runs on the index-selected paths; the other two steps need the whole tree.

## Consequences

- `git commit` with unstaged changes in tracked files now fails at `preflight`. That covers a common habit (staging part of a file and committing), and the fix is one `git add` or `git stash --keep-index`.
- The `[pre-commit]` failure line for this case prints `FAILED at step preflight.` with no duration, because no command ran.
- A commit created with `--no-verify` or from a tool that bypasses hooks keeps none of these properties.
- The guarantee couples the hook to git: outside a git work tree the hook cannot run, which matches `prepare`, where the wiring already skips itself.
