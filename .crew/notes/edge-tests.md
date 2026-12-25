# edge-tests

- Built: `test/edge-cases.test.js` (CommonJS, `node:test`, `node:assert/strict`) covering requested edge cases.
- Cases: `odd`/`n`/`3`/`-n+3`/`3n`/count 0; invalid `"foo"` throws from `matchingIndices` and `compileNthRule`; `compileNthRule("even")` returns fn false@0 true@1.
- Commands: `npm ci` (ok; 1 high vuln reported by npm, no audit fix run), `npm test` (node --test).
- Result: 11 tests, 11 pass, 0 fail (includes existing `test/index.test.js`).
- No src/package/README changes. No malicious/long regex inputs. Left undone: none for this task.
