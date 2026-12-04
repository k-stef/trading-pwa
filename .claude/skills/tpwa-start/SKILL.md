---
name: tpwa-start
description: Start a ticket from TODO.md -- read it, open a worktree named after it with its own branch and dependencies, then hand over to tpwa-develop. Several tickets can run in parallel, one worktree each.
disable-model-invocation: true
---

# Start a ticket

Picks up a ticket from `TODO.md` and opens the worktree the work happens in. `/tpwa-start 5`
names the ticket. Invoking it authorises the worktree, its branch and `npm install`.

Tickets live in `TODO.md` (see its header). This skill does not edit `TODO.md`: what is in
progress is what `git worktree list` shows. `tpwa-finish` closes the ticket.

## Steps

1. **Resolve the ticket.** The argument. Without one, show the open tickets (`[ ]`) from
   `TODO.md` that no worktree holds (`git worktree list`), recommend the lowest number whose
   dependencies are done, and ask once. Then check where the session is: a ticket is started
   from the main checkout, where `git rev-parse --git-dir` equals
   `git rev-parse --git-common-dir`. Inside a worktree a session cannot open a second one:
   say which worktree it is in, tell the user to open a new session in the main checkout and
   run `/tpwa-start <N>` there, and stop. Done when you hold a ticket number and the session is
   in the main checkout.

2. **Read the ticket.** Its row in `TODO.md`: title and content. Not found, or `[x]`: say so
   and stop. A worktree for it exists already (`git worktree list` shows
   `.claude/worktrees/<N>-...`): the ticket was started before; enter it with
   `EnterWorktree` and `path`, skip to step 7. Done when you hold the row.

3. **Check the main checkout.** `git branch --show-current` is `main` and
   `git status --porcelain` is empty. Otherwise name what is different and ask once how to
   proceed (commit it, stash it, or start anyway). Done when the checkout is clean on `main`.

4. **Check the base.** `git fetch origin`, then compare:
   - `git rev-list --count main..origin/main` not `0`: `origin/main` has commits this
     checkout lacks. `git merge --ff-only origin/main`. When that fails, `main` and
     `origin/main` have diverged: name both sides and stop.
   - `git rev-list --count origin/main..main` not `0`: local `main` has commits that are not
     pushed. That is fine, the worktree takes them in step 6; mention it in the report.

   Done when `main` contains `origin/main`.

5. **Open the worktree.** `EnterWorktree` with the name `<N>-<slug>`. The slug is the title in
   lower case, each run of characters outside `a-z0-9` turned into one `-`, and cut back to a
   whole word so the name has at most 40 characters. Ticket 5, "Shared slider", becomes
   `5-shared-slider`. Done when the session's working directory is the worktree.

6. **Make it ready.** In the worktree:
   - `git reset --hard main`: a fresh worktree starts from `origin/main`, the work starts
     from local `main`. Nothing is lost, the worktree has no commits yet.
   - `npm install` (about a minute): installs dependencies and, through the `prepare`
     script, makes sure `core.hooksPath` is `.githooks`. Check `git config core.hooksPath`.
   - `npm run typecheck` and `npm test` once, as the baseline. A red baseline: report it and
     stop, the ticket would start on a broken `main`.

   Done when dependencies are installed and the baseline is green.

7. **Hand over.** A short report: the ticket's title and content in two sentences, the
   worktree path and branch (`git branch --show-current`), whether `main` has unpushed
   commits, and the other open worktrees (`git worktree list`). Then run the `tpwa-develop`
   skill with the ticket number, in the same turn: it takes the work from here to the
   finished branch.
