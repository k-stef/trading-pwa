---
name: tpwa-finish
description: Finish a ticket from its worktree -- merge the branch into main without a merge commit, collect harness improvements, remove the worktree and branch, close the ticket in TODO.md with its follow-up tickets, and ask before pushing. Run it after tpwa-ship and your own check.
disable-model-invocation: true
---

# Finish

Brings a shipped ticket branch into `main`, cleans up, and closes the ticket. `/tpwa-finish`
authorises the merge into local `main`, the cleanup and the ticket commit. The questions are
the harness improvements, the follow-up tickets and whether to push: a push publishes the app
on GitHub Pages.

Run it from the ticket's worktree, after `tpwa-ship` and after the developer checked the result.

## Steps

1. **Preflight.** `git branch --show-current` is not `main`, and `git status --porcelain` is
   empty; otherwise say what is wrong and stop. Resolve the ticket number as in `tpwa-ship` step
   1. Read `PLAN.md`: every step ticked, `## Review` has its lines. Anything open: name it and
   ask whether to finish anyway; a no stops the run. Remember the lines under `## Open`: the
   worktree and its `PLAN.md` are gone after step 5. Find the main checkout (first line of
   `git worktree list`). Done when you hold the ticket number, the main checkout's path and the
   `## Open` items.

2. **Main must be contained.** `git rev-list --count HEAD..main`. Not `0`: `main` moved since
   `tpwa-ship`. Run `tpwa-ship` steps 3 and 4 (merge `main`, check), then continue. Done when
   `HEAD` contains `main` and the check is green for it.

3. **Merge.** The main checkout must be on `main` and clean:
   `git -C <main checkout> status --porcelain` prints nothing and
   `git -C <main checkout> branch --show-current` is `main`; otherwise name what differs and
   stop. Then `git -C <main checkout> merge --ff-only <branch>`. No merge commit: the history of
   `main` stays linear, and the branch already contains `main`, so a fast-forward always
   works. When it does not, stop and report, never work around it. Done when
   `git -C <main checkout> log -1 --oneline` shows the branch's last commit.

4. **Harness improvements.** Ask with `AskUserQuestion`: "Collect harness improvements from this
   session?" On a yes, run the `tpwa-collect-improvements` skill: its agent works in the
   background while you clean up. Done when the agent is started or declined.

5. **Clean up.** Stop the dev server of this worktree: `node scripts/dev-server.mjs stop`. Then
   `ExitWorktree` with `action: "remove"`: the branch is merged, so nothing is discarded. When
   `ExitWorktree` does nothing (the worktree was created in an earlier session), the session's
   working directory is still inside it: say so and give the developer the two commands to run
   from the main checkout, `git worktree remove <path>` and `git branch -d <branch>`. Done when
   the worktree and branch are gone, or the commands are handed over.

6. **Close the ticket**, in the main checkout, on `main`. Gather the candidates for new tickets:
   the follow-ups among the `## Open` items (not decisions already taken) and, when step 4
   ran, the improvements the developer picked in `tpwa-collect-improvements` (wait for the
   agent if it is still running). Ask once with `AskUserQuestion` (multi-select) which of the
   follow-ups to add; the picked improvements need no second question. Then edit `TODO.md`:
   - set this ticket's status to `[x]`;
   - add each new ticket (title and one line of content) with the next free number and move the
     line "Next free number" up. Tickets are only created here, on `main`, so numbers never
     clash between parallel branches.

   Commit with `tpwa-commit`: `docs: #<N> Close ticket`. On `main` the pre-commit hook also
   rebuilds and stages `docs/`, so this commit publishes the ticket's changes to the build
   output. Done when the commit exists.

7. **Push?** Ask with `AskUserQuestion`: "Push `main` to origin now? That publishes the app on
   GitHub Pages." On a yes: `git push origin main`; a rejected push is reported, never forced.
   On a no: say how many commits `main` is ahead (`git rev-list --count origin/main..main`).
   Done when the answer is applied.

## Report

The ticket number and title, the commits merged (`git log --oneline` of the range), whether the
worktree and branch are removed, the new tickets (follow-ups and harness improvements), whether
`main` was pushed or how many commits it is ahead, and what the developer still has to do
(commands from step 5). When the run stopped early, the step and why.
