---
name: tpwa-collect-improvements
description: Look back on the session that just worked a ticket and draft improvements to the harness (skills, agents, hook, settings, docs, rules) as ticket candidates, so what went wrong or was clumsy is not forgotten. Runs from tpwa-finish; also usable on its own at the end of a work block.
---

# Collect improvements

The learning loop of the ticket workflow. Every ticket is a chance to see where the harness
helped and where it got in the way. This skill drafts the improvements while the session is
still in context; `tpwa-finish` turns the ones the developer picks into tickets on `main`.

## Steps

1. **Draft, in the background.** Start an `Agent` with `subagent_type: "fork"` and
   `run_in_background: true`. A fork inherits this session, so its prompt only carries the task:

   > Look back on this session and draft up to five improvements to the harness of this repo:
   > `.claude/skills/tpwa-*`, `.claude/agents/`, `.claude/settings.json`, `.githooks/`,
   > `scripts/`, the `CLAUDE.md` files, `GLOSSARY.md`. Count a case only when the session shows
   > it: the developer corrected or overruled you; a hook or check failed unexpectedly; a skill
   > step was unclear, wrong, skipped or had to be improvised; a question was asked twice; manual
   > work was repeated that a script or skill could do; a doc or glossary gap cost time; a
   > permission prompt came up that is safe to allow-list. Ignore problems of this ticket's code
   > and one-off accidents. Read-only: do not edit anything. For each case answer:
   > `Harness: <title in ticket style>` / `Evidence: <what happened, one or two lines>` /
   > `Change: <the file(s) and what to change>`. No case: say so in one line. Work from the
   > session, not from files in the worktree: it is removed while you work.

   Done when the agent is running.

2. **Present** once it reports (the notification arrives on its own). Merge duplicates, drop
   what is vague, keep at most five. Show them numbered, each with its evidence. Done when the
   list is ready.

3. **Ask** with `AskUserQuestion` (multi-select): "Which of these become tickets?". The picks
   are the result of this skill. A caller (`tpwa-finish`) writes them into `TODO.md`; run on its
   own, the skill only shows the picks and says that tickets are created on `main`.

## Rules

- No ticket is written here: ticket numbers are only given on `main`, so parallel worktrees
  never clash.
- Improvements to the harness go through the same workflow as any ticket: the ticket's content
  names the files, the fix is built with `/tpwa-start`.
