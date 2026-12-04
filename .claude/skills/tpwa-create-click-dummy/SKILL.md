---
name: tpwa-create-click-dummy
description: Draft a screen or a control as a clickable dummy that looks exactly like the app and is delivered as ONE self-contained HTML file that can be sent around -- built from a throwaway React page in concepts/<name>/ that uses the app's real MUI theme and real components, with a decisions.md beside it that is kept as the decisions fall. Use when asked for a click dummy, mockup, prototype or design draft, or when a ticket has an open UI question (for example how a slider should work) that should be decided by looking at it first.
---

# Create a click dummy

A click dummy shows how a screen looks and behaves before, or beside, the real thing. It must
look like the app, and a hand-copied look never does: so the dummy is a small React page that
runs on the app's own `src/theme.ts` and imports the app's own components where it can. The
result is **one HTML file** (`concepts/out/<name>.html`) that opens from a disk, a mail or a chat
without a server, so it can be sent to anyone. It is throwaway: not built into `docs/`, not
typechecked by the hook, not tested, and the HTML file is not committed.

`/tpwa-create-click-dummy <name>` names the folder; a ticket number can follow. The dummy
lives in `concepts/<name>/` (lower case, hyphens):

- `index.html` and `main.tsx`: the page, started from `references/`;
- `decisions.md`: what was decided and why, started from `references/decisions.md`.

## Steps

1. **Settle the frame.** Read the ticket row in `TODO.md`, the tool's `CLAUDE.md`, `GLOSSARY.md`
   for the terms, and the screens the dummy starts from. Copy `references/index.html`,
   `references/main.tsx` and `references/decisions.md` into `concepts/<name>/` and fill the
   Context in `decisions.md`.

   **Pick the look per kind of element, not per screen.** For each element the dummy needs,
   find the real component that already renders it and name it in the Context:

   | Element                        | Real component to reuse or copy                                  |
   | ------------------------------ | ---------------------------------------------------------------- |
   | page frame, title, back button | `src/components/tools/ToolPage.tsx`                              |
   | start page and tiles           | `src/components/Overview.tsx`, `src/components/Tile.tsx`         |
   | slider with label              | `src/components/tools/risk-manager/AccountSettings.tsx`          |
   | text field with clear button   | `risk-manager/RatioInput.tsx` (`PriceInput`), `return-calc/BuyInputFields.tsx` |
   | fee buttons                    | `src/components/tools/return-calc/FeeInputs.tsx`                 |
   | result card                    | `PositionSizeDisplay.tsx`, `AverageCostDisplay.tsx`, `Returns.tsx` |
   | warning or error               | `risk-manager/RiskWarning.tsx`, MUI `Alert`                      |

   When a shared component exists under `src/components/common/` (after the slider and number
   field tickets), it comes first. Done when the folder exists and the Context names a reference
   per element.

2. **Settle the open questions.** With real choices in layout or behavior, run
   `mattpocock-skills:grilling` on them; otherwise skip it. Each decision goes into
   `decisions.md` as it falls, with its reason and the alternative it beat. A choice the
   developer wants to see first is built as variants with a switch at the top of the page, the
   proposal as the default; once decided, the rejected variant leaves the file and stays as a
   decision. Done when no question is left unanswered or unparked.

3. **Build the page** in `main.tsx`.
   - **Use the app's look, never invent it.** The template already wraps the page in the real
     `ThemeProvider`, `CssBaseline` and the app background. Import real components when they
     take plain props (`PositionSizeDisplay`, `AverageCostDisplay`, `RiskWarning`, ...); copy
     the `sx` of a reference component only for what the dummy changes. Colors only from the
     theme (`primary.main`, `text.secondary`) or `src/constants.ts`: no hex values, no pixel
     sizes where the theme spacing works. The font is the app's (Bebas Neue, linked in the
     template).
   - **Behavior is plain React state**, the data one invented array or object in the file, never
     real positions or account sizes. What the dummy is about works for real (a slider moves, a
     number is typed and the result changes); the rest may be static. Opening or closing
     something never moves what the reader clicked.
   - **Formulas come from `src/utils/`**: import `calculateAverageCost` and friends instead of
     writing numbers by hand, so the dummy shows what the app would show.
   - **Texts are written for the user**, in English, as the app would show them.
   - **Mobile first.** The app is used as a PWA on a phone: the page must work at 390 px width
     and look right on a desktop browser, too.

   Done when the screen and its main interactions are in the file.

4. **Run and check it.** `npx tsc --noEmit -p concepts/tsconfig.json` must pass. Start the dev
   server with the script, from the worktree (or the main checkout):
   `node scripts/dev-server.mjs start <N>`, where `<N>` is the ticket number (use `0` without a
   ticket). The dummy is at `<URL printed>concepts/<name>/`, for example
   `http://localhost:5205/trading-pwa/concepts/<name>/`. Fetch it once to see that it answers.
   When a browser tool is available, screenshot it at 390 px and at desktop width. Done when it
   compiles and answers.

   **Export the single file** with `node scripts/build-concept.mjs <name>`. It bundles the page
   with the real theme and components, inlines script and styles into
   `concepts/out/<name>.html`, and runs a smoke test (the file is executed in jsdom: it must
   render and throw no script error). Only the font is loaded from the web; without network the
   browser falls back to Helvetica. Export again after every change. Done when it prints
   `smoke test OK`.

5. **Compare with the app.** Open the real tool page next to the dummy (same server, for example
   `.../trading-pwa/tool/risk-manager`) and fix every difference that is not a decision: field
   heights and label behavior, spacing, font sizes, colors. Click through the main
   interactions. Done when the two differ only by decisions.

6. **Hand over.** The path of the HTML file (`concepts/out/<name>.html`, to send as it is; offer
   to open it with `start concepts/out/<name>.html`), the dev URL while the server runs, each
   decision in one line, the open questions. The
   developer says when the dummy is done; until then it changes on their word, and every change
   that decides something goes into `decisions.md`. A departure of the real app that the dummy
   uncovered goes, on their word, into `## Findings for the app` and from there into a ticket
   (`## Open` in `PLAN.md`, `tpwa-finish` creates it).

## Rules

- **The HTML file is the deliverable, not the dev server.** `concepts/out/` is ignored by git; the
  source (`index.html`, `main.tsx`, `decisions.md`) is what is committed. Never hand over only a
  dev URL: nobody else can open it.
- **Throwaway.** `concepts/` is not part of the build and not typechecked by the hook. When the
  feature has shipped, delete the folder in the same ticket and move what still matters (the
  decisions, the reasons) into the ticket text, the glossary or the tool's `CLAUDE.md`.
- **No new dependency** for a dummy. When something needs one, say so and ask.
- **Never touch `src/` from a dummy.** A dummy imports from `src/`, it does not change it. Needed
  changes go into the ticket's plan.
- **Stop the server** with `node scripts/dev-server.mjs stop` when done.
