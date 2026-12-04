---
name: tpwa-sync-plan
description: Keep a ticket's PLAN.md and the session's Claude Code task list in step -- write the plan, tick a committed step, add steps from review findings or a deviation, park deferred ones, and rebuild the tasks in a new session. Use whenever tpwa-develop or tpwa-review changes the plan.
---

# Sync the plan

`PLAN.md` in the worktree root is the plan of record: it survives the session, the task
list does not. The task list mirrors it, so the developer sees what is done, what runs and
what comes next. Every change goes to `PLAN.md` first, then to the tasks. No task exists
without its line in `PLAN.md`.

## PLAN.md

```markdown
# Plan: #<N> <ticket title>

> Built with `/tpwa-develop <N>`. A session without that skill in its context, after a
> cleared context or a new start, runs `/tpwa-develop <N>` first: it resumes from here.

Size: M -- <reason>

## Context

## Decisions

## Steps

- [x] 1. refactor: <step> -- <files>
- [ ] 2. test: <step> -- <files>

## Review

- Round 1 at <short sha>: 5 findings, 3 to fix, 1 deferred, 1 no change

## Open

- <deferred finding, decision or follow-up ticket> -- <where it goes: a new ticket, the final report>

## Verification
```

- Steps are numbered once and keep their number. Steps from a review round are numbered
  `R<round>.<n>`, for example `R1.2 fix: reject an empty entry price`.
- Each step names its commit type: `type: <subject>`. The ticket number comes from the
  worktree.
- `/PLAN.md` is in `.gitignore`, so it is never committed.

## Operations

Each operation names what changes in `PLAN.md` and what then changes in the tasks.

- **Write**, once the developer approves the plan. Write `PLAN.md` as above. Then
  `TaskCreate` one task per step, in order, with the subject `<number>. <step text>` and
  the step line as the description.
- **Start a step.** `TaskUpdate` its task to `in_progress`. `PLAN.md` stays as it is.
- **Tick**, after the step's commit. `- [ ]` becomes `- [x]`, then `TaskUpdate` the task
  to `completed`.
- **Add**, for a review finding to fix or a deviation the developer approved. Add the step
  under `## Steps`: a review step after the last step, a deviation where it belongs in the
  order. Then `TaskCreate` it. A review round also gets its line under `## Review`.
- **Defer**, for a finding or step the developer moves out of this ticket. Add it under
  `## Open` with where it goes. An existing step is struck through (`~~2. ...~~`) and its
  task set to `deleted`.
- **Rebuild**, at the start of a session on a ticket that has a `PLAN.md`. `TaskList`
  first: when its tasks already match the steps, keep them. Otherwise `TaskCreate` one task
  per step, ticked ones straight to `completed`.

## Rules

- The step numbers in `PLAN.md` and the task subjects are the same, so "do step R1.2" means
  the same thing in both.
- When `PLAN.md` and the tasks disagree, `PLAN.md` wins: rebuild the tasks.
