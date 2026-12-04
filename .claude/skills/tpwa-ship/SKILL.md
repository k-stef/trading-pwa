---
name: tpwa-ship
description: Get a finished ticket branch ready to merge -- commit everything, bring main in and resolve conflicts, run the check, and prepare the manual check in the browser. Nothing is pushed or merged. Runs from tpwa-develop once its review is done, or on the developer's own request.
---

# Ship

Makes the ticket's branch ready for `/tpwa-finish`. There is no pull request: the branch is
merged locally by `tpwa-finish`, which also asks before anything is pushed. Running this skill,
from `tpwa-develop` or as `/tpwa-ship`, authorises the commit and the merge of `main` into the
branch, so it stops only where a step says so.

`/tpwa-ship 5` names the ticket. Without an argument, step 1 works it out.

## Steps

1. **Preflight.** `git branch --show-current` is not `main`; on `main`, say so and stop.
   Resolve the ticket number: the argument, else the leading digits of the worktree directory
   name (`basename "$(git rev-parse --show-toplevel)"`), else a `#<N>` in `git log main..HEAD`,
   else ask once. Read its row in `TODO.md`. Then `git fetch origin` and
   `git rev-list --count main..origin/main`: not `0` means `origin/main` has commits the local
   `main` lacks. Fast-forward `main` in the main checkout (first line of `git worktree list`):
   `git -C <main checkout> merge --ff-only origin/main`; when that fails, name the
   difference and stop. Done when you hold the ticket number and `main` contains `origin/main`.

2. **Commit everything.** When `git status --porcelain` is not empty, run the `tpwa-commit` skill,
   as one commit or several. Done when `git status --porcelain` prints nothing.

3. **Merge `main` and resolve a conflict yourself.** `git rev-list --count HEAD..main`. `0`:
   done. Otherwise, without asking:
   1. `git merge --no-commit main`, so the check runs before the commit. A fast-forward leaves
      nothing to commit: done.
   2. Resolve each conflicted file, keeping both sides' intent: read both versions and what each
      commit meant (`git log main -3 -- <file>`, `git log HEAD -3 -- <file>`). **`docs/` is
      never touched on a branch**: the pre-commit hook only rebuilds it on `main`. A `docs/`
      change in `git diff main...HEAD` or a conflict there means something went wrong: take
      `main`'s version (`git checkout main -- docs`) and say so in the report. Never merge
      its hashed files by hand.
   3. Look for clashes git merges silently: a term defined twice in `GLOSSARY.md`, a registry
      entry or constant added on both sides, two components that now do the same thing.
   4. Run the check: `npm run typecheck` and `npm test`. Red because of what `main` brought: fix
      it as part of the merge. Red for any other reason: `git merge --abort`, report it and stop.
      Green: commit the merge directly with `git commit -m "chore: #<N> Merge main"`, one line;
      what was resolved goes into the report. Not with `tpwa-commit`, whose one-change rules do
      not fit a merge. The pre-commit hook runs the check once more on the branch.

   Stop and ask only when a conflict is a real choice between two intents that neither the code
   nor the commits settle. Done when `HEAD` contains `main`.

4. **Check.** `npm run typecheck`, `npm test`, `npm run build`. The hook ran them at the last
   commit; run them again only when something changed since (a merge without a commit, a fix).
   Red: fix it or stop and say what is red. Done when all three are green for `HEAD`.

5. **Prepare the manual check.** When the diff touches `src/components/` or `src/theme.ts`
   (anything a user sees), start the dev server from the worktree with the script:
   `node scripts/dev-server.mjs start <N>`. It runs Vite in the background on port `5200 + N`
   (so parallel worktrees never share a port), waits until the server answers and prints the
   URL, for example `http://localhost:5205/trading-pwa/`. A second call reuses a running
   server. List what to click, from the plan's `## Verification` and the changed controls:
   sliders, fields, the three tools, the warning at more than 0.5 % risk. For diffs without UI
   changes, skip the server and say why. `tpwa-finish` stops it with
   `node scripts/dev-server.mjs stop`. Done when the developer has the URL and the list, or "no
   UI change".

6. **Report.** The branch and worktree path, the commits (`git log --oneline main..HEAD`), the
   merge of `main` and what was resolved, the check result (what ran, what did not), the manual
   check list and URL, and what stays open from `## Open` in `PLAN.md`. Finish with:
   "Check it, then run `/tpwa-finish` to merge into `main`." When the run stopped early, the step
   it stopped at and why.
