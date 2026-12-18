# Project Guidelines

## Commands

`npm start`, `npm run build`, `npm test`, `npm run test:coverage`, `npx eslint src --ext .js,.jsx`

This project uses **npm** (`package-lock.json`). Never use `pnpm` or `yarn`.

Tailwind is compiled outside of CRA: `src/input.css` builds into `src/output.css`, which is committed. Run `npx tailwindcss -i ./src/input.css -o ./src/output.css --watch` during development.

## Code Patterns

- Never use nested ternaries. Extract the logic to a named function above `return` using a flat sequence of guard returns--one `if (...) return ...` per branch with the fallback last.
- Avoid multiline ternaries inline in JSX props. Extract them to a named function above `return`.
- Project imports in source files use absolute paths from `src` (via `jsconfig.json` `baseUrl`), e.g. `elements/P`, `hooks/useVocabBox`. Never relative paths. Only test files use `./` to import the file under test.
- Import ordering: packages first, then project imports grouped by tier in the order `elements/`, `layout/`, `components/` (A–Z within each tier), then `hooks/` as a separate group after a blank line.
- Tests structure: flat `it()` calls, no `describe`, assign DOM queries to a const before `expect`/`userEvent`.
- Formatting: tabs, single quotes in JS, double quotes for JSX attributes.
- Leave the existing `// eslint-disable-next-line react-hooks/exhaustive-deps` comments in place. Adding the suggested dependencies causes infinite render loops, because the custom hooks return new functions/objects each render.

## Bilingual Text

- All user-facing text must exist in both English and Spanish, rendered through `LenguaSpan` (`en`/`es` props) or a component that takes `en`/`es` props like `PageTitle`.
- Tests assert on rendered text. Changing English or Spanish copy usually means updating the matching `.test.js` file.

## Definition of Done

Run these after making changes, before reporting work done.

### After any changes

- `npm test` — all tests must pass. Run the full suite, never a filtered subset (`-t`, a single file). A change to a shared or reused component (anything in `elements/`, `layout/`, `context/`, `hooks/`, or a component rendered by a page) can break tests in files you did not touch.
- `npx eslint src --ext .js,.jsx` — must pass with zero errors and zero warnings
- Check that no real API keys or secrets are present in any changed files. Environment values (e.g. `REACT_APP_LENGUA_API_ENDPOINT`) belong in the gitignored `.env.*` files only and must never be committed

### After changing Tailwind classes

- If a class is used that isn't already in `src/output.css`, regenerate it with `npx tailwindcss -i ./src/input.css -o ./src/output.css` so the committed file includes it.

### After changing dependencies or build config

- `npm run build` — must compile without errors
- `npm audit --omit=dev` — must report 0 vulnerabilities. The remaining dev findings come from `react-scripts` build tooling and are expected

### Version control

- Never `git commit` or `git push`. Staging and version control are the user's responsibility.

### After renaming a component or file

- Re-check import order in every file that imports the renamed symbol. The rename may have broken alphabetical ordering.
