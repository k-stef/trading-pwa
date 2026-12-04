# concepts

Click dummies: throwaway React pages that draft a screen or control in the app's own look before it is built. One folder per dummy: `index.html`, `main.tsx`, `decisions.md`. Made with the `tpwa-create-click-dummy` skill.

- The deliverable is ONE self-contained HTML file: `node scripts/build-concept.mjs <name>` writes `concepts/out/<name>.html` (about 250 KB, ignored by git) and smoke-tests it in jsdom. Send that file around; it opens from disk without a server.
- While iterating: `node scripts/dev-server.mjs start <N>` and the path `concepts/<name>/` under the printed URL.
- Not part of the build (Vite only builds the root `index.html`), not tested, not typechecked by the hook. Check with `npx tsc --noEmit -p concepts/tsconfig.json`.
- A dummy imports from `src/` (theme, components, formulas) and never changes it.
- Delete a dummy when its feature has shipped; keep what mattered in the ticket, `GLOSSARY.md` or the tool's `CLAUDE.md`.
