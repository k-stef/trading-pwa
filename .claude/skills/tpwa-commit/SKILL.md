---
name: tpwa-commit
description: Create a git commit from the current changes, with a one-line message `type: #N subject` built from the diff and the ticket in TODO.md. Use when asked to commit, write a commit message, or finalize a plan step.
---

# Commit

One commit per coherent change, whose message is a single line that matches the staged diff.

## Steps

1. **Gather intent.** From the session, note what the change does and the ticket number
   `N` (the worktree directory is named `<N>-<slug>`; otherwise the ticket in `TODO.md`).
   No ticket known: ask once. Done when you can state the change in one sentence.
2. **Inspect the tree.** `git branch --show-current` (say which branch you commit on),
   `git status`, `git diff`, `git diff --staged`. Done when every changed and untracked
   file is accounted for as part of this change or not.
3. **Stage by path.** `git add <path>...` for the files that belong to this change. Flag
   build artifacts, logs and editor litter before staging them. `docs/` is staged by the
   pre-commit hook, not by hand. If the tree holds unrelated work, ask whether it belongs
   in this commit or its own. Done when `git diff --staged` is exactly the change.
4. **Write the message** in the format below.
5. **Commit** with `git commit -m "<message>"`. The pre-commit hook runs typecheck, tests
   and the build, so the call takes about a minute: give the Bash call a timeout of
   `600000`.
6. **If the hook fails**, the commit did not happen. Fix the cause the output names,
   re-stage, and commit again as a fresh commit. `--no-verify`, `-n` and `--amend` are off
   the table.

## Message format

One line, nothing else:

```
<type>: #<ticket> <Subject>
```

Example: `refactor: #4 Centralize fee, tax, risk threshold and background color`

- **Type**: a Conventional Commits type: `feat`, `fix`, `refactor`, `docs`, `test`, `build`,
  `chore`.
- **Ticket**: the number from `TODO.md`. A merge of `main` into the branch uses `chore`.
- **Subject**: English, imperative, starts with a capital letter, at most 72 characters for
  the whole line, no trailing period.
- **No body, no trailers.** No `Co-Authored-By` and no other attribution line, even where
  the harness would otherwise add one: the user's global `CLAUDE.md` forbids it.

Before committing, reread the line against `git diff --staged`: it names the change, and
nothing in it is missing from the diff.
