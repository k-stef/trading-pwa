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
| Add or rename a tool, routes | `src/components/tools/toolRegistry.ts` |
| Return Calculator | `src/components/tools/return-calc/CLAUDE.md` |
| Risk Manager | `src/components/tools/risk-manager/CLAUDE.md` |
| Average Cost Calculator | `src/components/tools/target-return-calc/CLAUDE.md` |

## Rules

- Everything in this repo is written in English: code, UI, docs, commit messages.
- `docs/` is build output, never edit by hand. The local pre-commit hook builds and stages `docs/` automatically, so every commit contains `docs/assets/*` changes.
- Commits: one line, with the ticket number from `TODO.md`, e.g. `feat: #4 Extract shared slider component`. No trailers, no "Co-authored-by".
- Check the current branch before committing or cherry-picking.
- Add new terms to `GLOSSARY.md` first, then use them in code.
- Calculation logic belongs in `src/utils/` (pure functions, with tests), not in components.

## Known pitfalls

- All tools are registered in one place: `src/components/tools/toolRegistry.ts` (slug, name, component). Overview tiles, the `/tool/<slug>` route and page titles come from it. Old numeric URLs (`/tool/1..3`) redirect via `legacyId`.
- `vite build` does not type-check: run `npm run typecheck` as well.
- The pre-commit hook only exists locally in `.git/hooks/` and is missing in fresh clones.
- `base: "/trading-pwa/"` in `vite.config.ts` and `basename` in `App.tsx` must match.
- Slider state has been fragile several times (commits "fix sliders state"): keep local value, committed value and props in sync.
