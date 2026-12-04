# Sizing a change

Sizes one change, a ticket or one review finding, as S, M or L. `tpwa-develop` reads the size to
decide which of its steps run. The size is a call, not a question: state it with a one-line
reason and go on. The developer can overrule it at any time.

## Signals

| Signal         | S                                  | M                                          | L                                                                     |
| -------------- | ---------------------------------- | ------------------------------------------ | --------------------------------------------------------------------- |
| Scope          | one place, one clear fix           | a few files in one tool or in `src/utils/` | across tools, a new shared component or module                        |
| Design space   | none, the fix is evident           | one approach, clear after a short look     | several viable approaches, open questions (e.g. slider interaction)   |
| Typical origin | bug with a repro, review finding   | small feature, follow-up improvement       | ticket with open requirements, user feedback without a solution       |
| Decisions      | none                               | none hard to reverse                       | a new dependency, a changed formula, a new interaction pattern        |

- Mixed signals: take the larger size.
- A change is never S when it adds a dependency, changes a formula or a constant that
  `GLOSSARY.md` documents, changes how a control behaves for the user (slider, field,
  navigation), or names a domain term that is not in `GLOSSARY.md` or uses it differently.
- A ticket with more than three distinct requirements, or one touching more than one tool, is
  not S.

## Steps

1. **Read the change.** For a ticket, its row in `TODO.md`. For a finding, its `path:line`,
   failure scenario and suggested fix. Then the code it touches. Done when you can name the
   files the change will touch.
2. **Size it** against the signals. Done when you hold S, M or L and the signal that decided
   it.
3. **Report** in one line: `Size: M -- <reason>`. For S, add the test that will fail before the
   fix and pass after it. Done when the line is out; do not wait for a reply.
