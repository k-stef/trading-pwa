# trading-pwa

PWA with three trading calculators (Return Calculator, Risk Manager, Average Cost Calculator). React 18, TypeScript (strict), Vite 6, MUI 7, Jest. Served via GitHub Pages from `docs/`.

## Commands (Windows / Git Bash)

- `npm install` (`.npmrc` sets `legacy-peer-deps=true`)
- `npm run dev` - dev server
- `npm test` - Jest
- `npm run build` - builds into `docs/` (not `dist/`)
- `npm run typecheck` - `tsc --noEmit` (the build does not type-check)
- No lint script yet
- Everything runs through npm; `uv` is not needed here

## Where to look

| Task | Location |
|---|---|
| Unclear term or formula | `GLOSSARY.md` |
| Open tasks, next ticket number | `TODO.md` |
| Calculation logic, constants, validation | `src/utils/CLAUDE.md` |
| Fee, tax rate, risk threshold, app color | `src/constants.ts` |
| Add or rename a tool, routes | `src/components/tools/toolRegistry.ts` |
| UI drafts (click dummies) | `concepts/CLAUDE.md` |
| Return Calculator | `src/components/tools/return-calc/CLAUDE.md` |
| Risk Manager | `src/components/tools/risk-manager/CLAUDE.md` |
| Average Cost Calculator | `src/components/tools/average-cost-calc/CLAUDE.md` |

## Workflow (tickets)

A ticket goes from `TODO.md` to `main` with these skills (`.claude/skills/`). Each ticket gets its own worktree, so several can run in parallel.

| Step | Skill | What it does |
|---|---|---|
| 1 | `/tpwa-start <N>` | Opens a worktree `<N>-<slug>`, installs dependencies, checks the baseline, then runs `tpwa-develop` |
| 2 | `tpwa-develop` | Sizes (S/M/L), settles open questions, plan with your approval, builds in small commits (TDD), then review and ship |
| 3 | `tpwa-review` | Up to 4 independent reviewers, max. 2 rounds; accepted findings become plan steps |
| 4 | `tpwa-ship` | Brings `main` in, runs the check, starts the dev server (`scripts/dev-server.mjs`) for the manual check |
| 5 | `/tpwa-finish` | Fast-forwards `main`, asks for harness improvements, removes the worktree, closes the ticket in `TODO.md`, asks before pushing |

Helpers: `tpwa-commit` (one-line commit `type: #N Subject`), `tpwa-sync-plan` (keeps `PLAN.md` and the task list in step), `tpwa-collect-improvements` (drafts harness improvements from the session, run by `tpwa-finish`).
Design drafts: `/tpwa-create-click-dummy <name>` builds a clickable dummy with the app's real theme and components and exports it as ONE HTML file you can send around, `concepts/out/<name>.html` (see `concepts/CLAUDE.md`); `tpwa-develop` offers it for open UI questions.
Agents with a fixed model (`.claude/agents/`): `tpwa-planner` (opus, drafts the plan), `tpwa-reviewer-conformance` (sonnet), `tpwa-reviewer-architecture` (opus).
Stops where a human decides: plan approval, review recommendations, your manual check, the push.
No pull requests: branches are merged locally, `main` is pushed by `tpwa-finish` after you say yes.
New tickets are only added on `main` (by `tpwa-finish`), so numbers never clash between parallel worktrees.
Dev server per worktree: `node scripts/dev-server.mjs start <N>` (port 5200 + N), `... stop`.

## Rules

- Everything in this repo is written in English: code, UI, docs, commit messages.
- `docs/` is build output, never edit by hand. The pre-commit hook rebuilds and stages `docs/` only on `main`; on other branches it just proves that the build works. So feature branches carry no build output and cannot conflict in `docs/`.
- Commits: one line, with the ticket number from `TODO.md`, e.g. `refactor: #4 Centralize fee, tax, risk threshold and background color`. Set the ticket status in `TODO.md` in the same commit. No trailers, no "Co-authored-by".
- Check the current branch before committing or cherry-picking.
- Add new terms to `GLOSSARY.md` first, then use them in code.
- Calculation logic belongs in `src/utils/` (pure functions, with tests), not in components.

## Known pitfalls

- All tools are registered in one place: `src/components/tools/toolRegistry.ts` (slug, name, component). Overview tiles, the `/tool/<slug>` route and page titles come from it. Old numeric URLs (`/tool/1..3`) redirect via `legacyId`.
- `vite build` does not type-check: run `npm run typecheck` as well.
- The pre-commit hook lives in `.githooks/pre-commit` and is activated by `npm install` (script `prepare` sets `core.hooksPath`). It runs typecheck, tests and build (`docs/` only on `main`), so a commit takes about a minute. Never bypass it with `--no-verify`. If it is not active in a clone, run `npm run prepare`.
- `base: "/trading-pwa/"` in `vite.config.ts` and `basename` in `App.tsx` must match.
- Slider state has been fragile several times (commits "fix sliders state"): keep local value, committed value and props in sync.
