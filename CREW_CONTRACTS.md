## Goal
Add a small browser UI to `patchproof-demo`: type an nth formula and an item count, and see which items match. The repo had no UI before this. All work is assigned to the laptop `anirudh`.

## Layout
- `src/index.js`: existing library. Do not change.
- `src/server.js`: new. Local HTTP server, CommonJS, `node:http` only.
- `public/index.html`, `public/styles.css`, `public/app.js`: new. Plain HTML, CSS and browser JS, with no framework, bundler or CDN.
- `test/server.test.js`: new server tests.
- `test/index.test.js`, `test/edge-cases.test.js`: existing. Keep them passing; do not edit.
- `package.json`: the `server` task adds only `"start": "node src/server.js"` to `scripts`. No other change.
- `package-lock.json`: do not change.
- `README.md`: only the final task may change it.

## Existing library API (must not change)
- `compileNthRule(formula: string): (index: number) => boolean`
- `matchingIndices(formula: string, count: number): number[]`, returning ascending zero-based indices
- Invalid formulas throw the `nth-check` error. The library does not wrap it; the server turns it into a 400.

## Server module
- `module.exports = { createServer }`
- `createServer(): http.Server` returns a server that is not yet listening.
- It listens only when `require.main === module`, on host `127.0.0.1` and port `process.env.PORT`, default `3000`. It logs `http://127.0.0.1:<port>`.
- `PORT` is the only environment variable.

## Routes (GET only; other methods return 405 with a JSON error)
- `/` -> `public/index.html`, `text/html; charset=utf-8`
- `/styles.css` -> `public/styles.css`, `text/css; charset=utf-8`
- `/app.js` -> `public/app.js`, `text/javascript; charset=utf-8`
- `/api/matches?formula=<string>&count=<integer>` -> JSON
- Anything else -> 404 JSON error. Static files come from this fixed list, never from a path built from the URL.

## API payloads (`application/json; charset=utf-8`)
- 200: `{ "formula": "2n+1", "count": 6, "indices": [0, 2, 4] }`
  - `formula` is the trimmed input. `indices` are ZERO-BASED.
- All errors: `{ "error": "<readable message>" }`
- 400 when:
  - formula is missing or blank after trimming
  - formula is over 50 characters after trimming (check BEFORE calling the library)
  - count is missing or is not a plain decimal integer from 0 to 200
  - `nth-check` rejects the formula (use its message)

## UI rules
- Display ONE-BASED positions: item number = index + 1, so `2n+1` highlights items 1, 3, 5.
- Element ids: `rule-form`, `formula-input`, `count-input`, `status`, `error`, `grid`, `presets`
- Defaults: formula `2n+1`, count `20`. Input limits match the API: `maxlength="50"`, `min="0"`, `max="200"`.
- Get matches from `/api/matches`; do not reimplement nth parsing in the browser.
- Insert user or server text with `textContent`, never `innerHTML`.

## Dependency rule
`nth-check` is pinned to 1.0.2 ON PURPOSE for GHSA-rp65-9cf3-cjxr. Do not upgrade it, run `npm audit fix`, or add dependencies. Do not write attack strings or slow-regex inputs. The length test uses a simple string such as `"1".repeat(51)`, which must be rejected before reaching the library.

## Commands
- Install: `npm ci`
- Test: `npm test` (runs `node --test`)
- Run: `npm start`, then open `http://127.0.0.1:3000`

## Conventions
- 2-space indentation, double quotes, semicolons, `"use strict"` in JS files.
- Tests use only `node:test` and `node:assert/strict`.
- Do not commit `node_modules`, screenshots or scratch files.
- Report commands run, real pass/fail counts and errors verbatim. Never weaken or delete a test to get a pass. Say plainly what was not checked.
