---
name: tpwa-review
description: Run the independent review of a ticket's branch before it ships -- up to four reviewers in parallel (bugs, security, conformance, architecture), picked by the ticket's size and the round, one merged list without duplicates, a recommendation per finding, and the accepted ones turned into plan steps. At most two rounds. Use from tpwa-develop once the plan is built, or when asked to review the branch before /tpwa-ship.
---

# Review

The review a ticket's branch gets before `tpwa-ship`, one round at a time. A round runs the
reviewers it needs in parallel, merges their findings into one list, and turns what the
developer accepts into plan steps, which `tpwa-develop` then builds. A ticket gets at most two
rounds: the first over the whole branch, the second over the fixes only.

Input: the ticket number and its size from `PLAN.md`. The branch is committed and the check
(`npm run typecheck`, `npm test`) is green before a round starts.

## Reviewers

| Reviewer     | Runs                                                                      | Model         | Looks for                                                                    |
| ------------ | ------------------------------------------------------------------------- | ------------- | ---------------------------------------------------------------------------- |
| Bugs         | the built-in `/code-review`, in the session, at the level and cap below   | its own       | correctness bugs                                                             |
| Security     | the built-in `/security-review`, in a subagent                            | the session's | vulnerabilities in what the diff touches                                     |
| Conformance  | the agent `tpwa-reviewer-conformance` (`.claude/agents/`)                 | `sonnet`      | ticket requirements, `CLAUDE.md` rules, glossary, test gaps, stale docs      |
| Architecture | the agent `tpwa-reviewer-architecture` (`.claude/agents/`)                | `opus`        | structure, duplication, module boundaries, YAGNI, fail fast                  |

- **The bug reviewer runs without a wrapper.** `/code-review` starts its own finder and
  verifier agents; a subagent around it only waits and costs tokens. `--max-findings` caps the
  verifiers, and with them most of the time. Level and cap follow the size and the round:

  | Round | S                            | M                            | L                            |
  | ----- | ---------------------------- | ---------------------------- | ---------------------------- |
  | 1     | `high`, `--max-findings 6`   | `high`, `--max-findings 6`   | `xhigh`, `--max-findings 10` |
  | 2     | `medium`, `--max-findings 5` | `medium`, `--max-findings 5` | `medium`, `--max-findings 5` |

- **Text-only diffs.** When every file `git diff --name-only <base>..HEAD` lists ends in `.md`
  (docs, skills), there is no code for the bug reviewer: it does not run, and the conformance
  and architecture reviewers cover the text.
- **Models.** The model of the conformance and architecture reviewers is fixed in their agent
  files (`sonnet` matches text against rules well; `opus` judges structure better). The
  security reviewer runs on the session's model. Never `fable`: it drains the subscription. The
  session's own model is never switched.

**Sensitive areas**, for picking the security reviewer. This is a static PWA without a backend,
so the surface is small: `package.json` and `package-lock.json` (new dependencies),
`vite.config.ts` and the service worker setup, `index.html`, `.githooks/`, `.claude/`, any use
of `dangerouslySetInnerHTML`, `eval`, `localStorage`, network calls or user input rendered as
HTML.

## Steps

1. **Find the round and its reviewers.** Round 1 reviews the whole branch, round 2 only the
   fixes. The lines under `## Review` in `PLAN.md`: none is round 1, one is round 2, two means
   both rounds ran (step 6). The base of round 1 is `git merge-base main HEAD`; the base of
   round 2 is the commit round 1 recorded. Then pick:
   - **Round 1, M or L:** the bug, conformance and architecture reviewers, and the security
     reviewer when the diff touches a sensitive area or the size is L.
   - **Round 1, S:** the bug reviewer, and the conformance reviewer when the diff touches
     `.md` files or `GLOSSARY.md` terms; the security reviewer only for a sensitive area. A
     text-only diff takes the conformance reviewer in the bug reviewer's place.
   - **Round 2 (fixes only):** only when a fix since the base changed code outside tests and
     docs; otherwise there is no round 2 (step 6). The bug reviewer runs, unless the fixes are
     text-only. The security, conformance and architecture reviewers run when a fix answers one
     of their own round-1 findings, and the security reviewer also when the fixes touch a
     sensitive area.

   Say in one line which reviewers run and why. Done when you hold the round, the base written
   out as a commit, and the reviewers.

2. **Start the reviewers.**
   - First the subagents, in one message, each with `run_in_background: true` and no
     conversation context:
     - **Conformance and architecture:** an `Agent` call with `subagent_type`
       `tpwa-reviewer-conformance` or `tpwa-reviewer-architecture`. Their instructions, report
       format and model live in the agent files, so the prompt only carries the input: the
       worktree path and branch, the base commit, the ticket number in two sentences, and for
       the conformance reviewer the rules to check (what `PLAN.md` names under `## Context` and
       `## Decisions`).
     - **Security:** a `general-purpose` `Agent` call whose prompt says to run `/security-review`
       on `git diff <base>..HEAD`, read-only (no edits, no git writes, no dev server), at most
       ten findings, most severe first, each verified, as `path:line`, severity (must fix,
       should fix, minor), what goes wrong, and the fix.
   - Then the bug reviewer, in the session: the `code-review` skill with the level and
     `--max-findings` from its table, and the round's base commit as target, without `--fix` or
     `--comment`. It takes no commit range, so its invocation also says "review only
     `git diff <base>..HEAD`".

   Note when each reviewer started. Done when all of them are running or, for the bug reviewer,
   have reported.

3. **Merge** once every reviewer has reported.
   - One finding per place and cause: when two reviewers report the same problem, keep the
     clearer text and name both. Agreement raises the confidence.
   - Map severities to must fix, should fix and minor. A security finding of medium severity or
     above is must fix.
   - Do not verify the findings again: every reviewer verified its own. Drop one only when the
     code plainly contradicts it, and say so.

   Done when the list has no duplicates and every finding has a severity.

4. **Recommend and ask.** Show the list in the developer's language, most severe first,
   numbered, each with `path:line`, the reviewer(s), the problem in one or two sentences, and
   your recommendation:
   - **fix now**;
   - **later**, naming where: a follow-up ticket (`## Open` in `PLAN.md`);
   - **no change**, with the reason: a false positive, code the branch did not change, or
     already decided in this session (say where).

   A must-fix security finding is never recommended for later. Then ask with `AskUserQuestion`:
   "Take the recommendations as they are?", or name the numbers to change in the free-text
   answer. Done when every finding has the developer's call.

5. **Turn the calls into plan steps** with `tpwa-sync-plan`:
   - **fix now:** size it with `tpwa-develop`'s `references/sizing.md`. S: one step. M or L:
     settle its open question first, with the `mattpocock-skills:grilling` skill on this
     finding alone, then the steps it needs. Add them as `R<round>.<n>`.
   - **later:** defer it under `## Open`. A must-fix security finding goes there only when the
     developer accepts the risk in so many words; `## Open` records that.
   - **no change:** nothing.

   Then add the round's line under `## Review`: the round, `git rev-parse --short HEAD` as the
   base of the next round, the reviewers that ran, and the counts. Done when every finding to
   fix has its step. `tpwa-develop` builds them and starts the next round.

6. **After the last round.** Round 2's findings get steps 3 to 5 like round 1's, but no third
   round follows: say so when you ask, so the developer weighs each one as fixed without
   another review. A round 1 that finds nothing, or fixes that touch only tests and docs, end
   the review early. Done when no review round is left.

## Report

Per round: each reviewer that ran with its model and how long it took, the findings by
severity, any dropped and why, and the developer's calls (to fix, later, no change).
