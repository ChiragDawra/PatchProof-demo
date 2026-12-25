# Team brief

Goal: assign anirudh some work on the ui

## Contracts (fixed; follow them exactly)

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
- Get matches from `/api/m…
(Cut short. Full text: CREW_CONTRACTS.md)

## Finished work
- edge-tests by sagarchhikara: # edge-tests - Built: `test/edge-cases.test.js` (CommonJS, `node:test`, `node:assert/strict`) covering requested edge cases. - Cases: `odd`/`n`/`3`/`-n+3`/`3n`/count 0; invalid `"foo"` throws from `matchingIndices` and `compileNthRule`; `compileNthRule("even")` returns fn false@0 true@1. - Commands: `npm ci` (ok; 1 high vuln reported by npm, no audit fix run), `npm test` (node --test). - Result: 11 tests, 11 pass, 0…

## Other tasks
- ui-page: Build the nth-rule UI [public/index.html, public/styles.css, public/app.js] not started
- server: Serve the UI and API [src/server.js, test/server.test.js, package.json] not started
- integrate-ui: Integrate, verify and document [public/**, src/server.js, test/server.test.js, package.json, README.md] not started
