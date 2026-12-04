---
name: tpwa-develop
description: Implement a ticket in its worktree -- size it, settle the open questions, plan, build in small commits, run the independent review, then run tpwa-ship. Use when tpwa-start has opened a ticket's worktree, or when asked to develop or continue a ticket there.
---

# Develop

The work after `/tpwa-start`, which opens the worktree and then runs this skill. Once the
review is done, step 6 runs `tpwa-ship`. `/tpwa-develop <N>` names the ticket; without an
argument, take it from the worktree directory name `<N>-<slug>`.

The developer steers: the plan waits for their yes, and so do the review's recommendations.
Everything else does not wait: each finished plan step is committed, the review starts once
the plan is built, and the branch ships once the review is done. Every question comes with
your recommendation. Talk to the developer in the language they write in, short and in plain
words; files in the repo are English.

The size from step 1 (`references/sizing.md`) decides how much of steps 2 and 3 runs:

| Size | Step 2: questions                           | Step 3: plan                   |
| ---- | ------------------------------------------- | ------------------------------ |
| S    | none, unless sizing raised one              | one step with its failing test |
| M    | only what the code and ticket do not answer | a short plan                   |
| L    | the full grilling                           | the full plan                  |

`PLAN.md` and the task list are kept in step by the `tpwa-sync-plan` skill: every time this
skill writes, starts, ticks, adds or defers a step, it goes through that skill.

"The check" means `npm run typecheck` and `npm test` both green. The pre-commit hook adds the
build to every commit.

## Resuming

A ticket spans sessions. Run step 0 first; then, before step 1, work out where it stands,
first match wins:

- no `PLAN.md` in the worktree root and no commits in `git log main..HEAD`: step 1;
- a `PLAN.md`: rebuild the task list (`tpwa-sync-plan`), then
  - a step not ticked: step 4, at the first such step;
  - otherwise, no line under `## Review`, or one whose round added steps: step 5;
  - otherwise: step 6;
- commits or uncommitted changes, but no `PLAN.md`: the plan was approved and then lost,
  most often to a cleared context. Look for it in `~/.claude/plans/`, the newest file whose
  title names `#<N>`. Found: write it with `tpwa-sync-plan`, check each step against the code
  and `git log main..HEAD` (done, partly done, open), show that, commit what is done with
  `tpwa-commit`, tick it, and go on at step 4. Not found: ask, and offer step 5 or step 6.

Say where you resume ("Resuming at step 4, plan step R1.2 of 7") and wait for the developer
to confirm or name another step.

## Steps

0. **Bring in `main`**, in every session, without asking. `git branch --show-current` must not be
   `main`, and the worktree directory must be named `<N>-...`; anything else: say which branch
   and directory it is and stop. With uncommitted changes, skip the merge for this session and say
   so: `tpwa-ship` brings `main` in anyway. Otherwise run `tpwa-ship` step 3. Done when `HEAD`
   contains `main`, or the merge was skipped.

1. **Size it.** Read the ticket row in `TODO.md`, unless `tpwa-start` did in this session. Read
   what it touches: the code, the `CLAUDE.md` files on the way (root and the tool's folder),
   `GLOSSARY.md`. Size it with `references/sizing.md`. Note any domain term the ticket names
   or changes: one not in `GLOSSARY.md`, or used differently there. Done when the developer
   has the size and its reason; go straight on to step 2.

2. **Settle the open questions**, as much as the size asks for. Run the
   `mattpocock-skills:grilling` skill on the open questions: scope, where code goes, which
   behavior changes, what counts as proof, and for an M or L ticket which seams get tests.
   Its first round goes in the same message as the size. Each round keeps grilling's format,
   `❓ **Qn**` per question and `➡️` before the recommendation, and ends with its own line
   `needs input: answers to Q1–Qn`. Add `mattpocock-skills:domain-modeling` when step 1 noted
   a domain term (the answer goes into `GLOSSARY.md`), and `mattpocock-skills:codebase-design`
   for a question about a shared component or module boundary. When the open question is how
   something should look or behave in the UI (a slider, a field, a layout) and words do not
   settle it, offer a click dummy with the `tpwa-create-click-dummy` skill: the developer
   decides by looking, its `decisions.md` feeds the plan. Done when grilling's frontier
   is empty: every question answered or explicitly deferred. For an S with no question, done
   at once.

3. **Plan.** For M and L, have the plan drafted by the `tpwa-planner` agent (`.claude/agents/`,
   model `opus`: a wrong plan costs the most). It has no conversation context, so its prompt
   carries everything: the ticket row from `TODO.md`, the size and its reason, what step 1
   found, and every decision from step 2 in full with its reason. It answers with the context,
   the decisions, numbered steps with commit type and files, the verification and what stays
   open. Check the draft against the decisions, correct what contradicts them (a
   `QUESTION:` line under Open goes back to the developer first), and show it in the chat.
   Each step is one commit that passes the pre-commit hook on its own: tests before
   refactors, the shared module before its users, the docs with the change that makes them
   true. A step that changes behavior names its test. For S, write the plan yourself: the one
   step and its test, in two lines. Ask with
   `AskUserQuestion`: "Approve the plan?", with changes in the free-text answer. Nothing in
   the worktree changes before the yes. Then write it with `tpwa-sync-plan`. Done when
   `PLAN.md` holds the approved plan and the task list shows its steps.

4. **Build.** Work through the plan in order. Start each step with `tpwa-sync-plan`.
   - In an M or L ticket, a step that changes behavior is built with the
     `mattpocock-skills:tdd` skill. Calculation logic goes into `src/utils/` with a
     `*.test.ts` next to it; UI behavior gets a Testing Library test. jsdom cannot drag a
     slider: what only a browser shows goes into the plan's verification as a manual check.
   - Every other fix comes with a test that fails without it; run it red once if in doubt. A
     bug whose cause is not clear at first look goes through the
     `mattpocock-skills:diagnosing-bugs` skill; its regression test is that test.
   - Keep the docs true in the same commit as the change: `GLOSSARY.md` for terms and
     formulas, the `CLAUDE.md` of the folder you changed, the root `CLAUDE.md` if commands or
     rules changed. A new term goes into `GLOSSARY.md` before the code uses it.
   - A deviation from the plan is reported to the developer before it is acted on, and added
     to the plan with `tpwa-sync-plan` once approved.
   - Commit each finished plan step with the `tpwa-commit` skill and tick it with
     `tpwa-sync-plan`, without asking.

   Done when every step is committed, the check is green, and `git status --porcelain`
   prints nothing. Go straight on to step 5.

5. **Independent review.** Run the `tpwa-review` skill, without asking. It adds a plan step for
   each finding the developer wants fixed; build them in step 4's way, then run `tpwa-review`
   for the next round. Done when `tpwa-review` has no round left, every review step is
   committed and the check is green.

6. **Ship.** A short report: `git log --oneline main..HEAD`, the plan's verification and what
   was not run, the review rounds, and what stays open: `## Open` in `PLAN.md`, deferred
   decisions. Then run the `tpwa-ship` skill with the ticket number, in the same turn, without
   asking: it brings `main` in, runs the check and prepares the manual check. Done when
   `tpwa-ship` has reported.

## Rules

- **No plan mode.** Leaving plan mode offers to clear the context and accept edits on its own,
  and a cleared context drops this skill: the plan then runs without its commits, tasks and
  review. Step 3 asks instead. When the context is cleared anyway, `PLAN.md` names this skill,
  and `/tpwa-develop <N>` resumes.
- **Merging is `tpwa-finish`'s**: nothing reaches `main` and nothing is pushed from here.
- **A bug the developer reports**, at any point, is sized with `references/sizing.md`, added to
  the plan, and fixed and committed in step 4's way.
- **A new idea that is not part of this ticket** is not built. Park it under `## Open` in
  `PLAN.md`: `tpwa-finish` offers to turn it into a ticket.
