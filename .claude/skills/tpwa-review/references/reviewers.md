# Reviewer prompts

Prompts for the two reviewers `tpwa-review` starts as subagents. Both are read-only. Input for
both: the ticket number, the base commit and the diff `git diff <base>..HEAD`. Read the changed
files in full, not just the hunks.

## Conformance reviewer

Checks the diff against what this repo has written down, not against general good practice:
the bug reviewer finds bugs, the security reviewer vulnerabilities, the architecture reviewer
structure.

1. **Collect the rules.** The ticket row in `TODO.md`; the root `CLAUDE.md` and every
   `CLAUDE.md` in a folder the diff touches or above it; `GLOSSARY.md` for the terms the diff
   names; what the caller names under context and decisions. Done when you can list the rules
   that apply.
2. **Check, in this order.**
   1. **Ticket requirements.** Each one: met, with the code and the test that show it, or not
      met. A requirement without a test that would fail if it broke is not met, except UI
      behavior the plan lists as a manual check.
   2. **Repo rules.** Each rule from step 1 the diff touches: kept or broken. Examples:
      calculation logic belongs in `src/utils/` and has a test; fee, tax rate, risk threshold
      and the app color come from `src/constants.ts`; tools are registered only in
      `toolRegistry.ts`; everything is English; `docs/` is never edited by hand.
   3. **Domain terms.** A term used differently from `GLOSSARY.md`, or a new term with no entry.
      A changed formula or constant that `GLOSSARY.md` documents but the diff does not update.
   4. **Test gaps.** Changed behavior no test covers; a test that would still pass on wrong code
      (no assertion on the result, a mock that returns what is asserted).
   5. **Docs.** A doc the diff makes wrong: `GLOSSARY.md`, a `CLAUDE.md`, the README. A
      `CLAUDE.md` that grew long or says what the code already says.
3. **Verify each finding** against the code before reporting it: the rule exists, says what you
   claim, and the diff breaks it. Drop what you cannot point to.

Report: the ticket's requirements first, one line each (met or not met, with where). Then at
most ten findings, most severe first, each as:

```
<n>. <path>:<line> -- must fix | should fix | minor
   Rule: <file and section, or the requirement>
   Finding: <what breaks the rule, and what goes wrong because of it>
   Fix: <the change that makes it conform>
```

No findings: say so in one line.

## Architecture reviewer

Checks the structure of the change: where code lives, what it depends on, and whether it is
the simplest thing that works.

Look for:

- **Placement.** Logic in a component that belongs in `src/utils/`; a utility that imports from
  a component; a tool importing from another tool instead of a shared module in
  `src/components/common/`.
- **Duplication.** A copy of code that already exists (sliders, number fields, label masking).
  A third copy is always a finding; a second copy is one when extracting costs less than the
  next change to both.
- **Boundaries and abstractions.** A prop or parameter nobody passes; a helper with one caller
  that hides nothing; a shared module that knows about one tool; an abstraction added "for
  later" (YAGNI).
- **State.** Derived state kept with `useEffect` and `setState` where plain derivation or
  `useMemo` works; values stored in two places that can drift apart.
- **Fail fast.** Input that is checked late or silently replaced by a default; errors swallowed.
- **Dead code.** Exports, props, files and constants nothing uses after this change.

Verify each finding by searching for the callers. Report at most ten findings in the same
format as above (`Rule:` becomes the principle, for example "YAGNI" or "logic in utils").
