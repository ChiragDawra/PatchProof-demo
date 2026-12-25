# Team brief

Goal: assign sagar to run a debug test

## Contracts (fixed; follow them exactly)

## Goal
Run, debug and test the existing `patchproof-demo` npm project. All work is assigned to the laptop `sagarchhikara`. This is a small check-and-fix job, not a rewrite.

## Layout
- `src/index.js`: the library, CommonJS with `"use strict"`
- `test/index.test.js`: existing tests, keep them passing
- `test/edge-cases.test.js`: new edge case tests
- `package.json`, `package-lock.json`: do not change
- `README.md`: only the final task may change it

## Public API (names and signatures must not change)
- `compileNthRule(formula: string): (index: number) => boolean`
  - Returns the `nth-check` matcher. Indices are zero-based, while CSS positions are one-based, so `2n+1` matches index 0.
- `matchingIndices(formula: string, count: number): number[]`
  - Returns ascending zero-based matches in the range `0 <= i < count`.
- Export: `module.exports = { compileNthRule, matchingIndices }`

Invalid formulas throw the error raised by `nth-check`. Do not swallow or wrap it.

## Dependency rule
`nth-check` is pinned to 1.0.2 ON PURPOSE: the README says this demo needs the known vulnerability GHSA-rp65-9cf3-cjxr. Do not upgrade it, run `npm audit fix`, or add dependencies. Mention audit warnings in the report only. Do not write tests with attack strings or long inputs that trigger slow regex behaviour.

## Commands
- Install: `npm ci`
- Test: `npm test` (runs `node --test`)
- Smoke run: `node -e "const m=require('./src/index.js'); console.log(m.matchingIndices('2n+1', 6))"` should print `[ 0, 2, 4 ]`

There is no server, build step, API route or environment variable.

## Conventions
- Use only `node:test` and `node:assert/strict` for tests, with 2-space indentation, double quotes and semicolons.
- Do not commit `node_modules`.
- Change source only for a reproduced bug. If nothing is broken, making no code change is a valid result.
- Report commands run, real pass/fail counts, and any errors verbatim. Never weaken or delete a test to get a pass.

## Finished work
- edge-tests by sagarchhikara: # edge-tests - Built: `test/edge-cases.test.js` (CommonJS, `node:test`, `node:assert/strict`) covering requested edge cases. - Cases: `odd`/`n`/`3`/`-n+3`/`3n`/count 0; invalid `"foo"` throws from `matchingIndices` and `compileNthRule`; `compileNthRule("even")` returns fn false@0 true@1. - Commands: `npm ci` (ok; 1 high vuln reported by npm, no audit fix run), `npm test` (node --test). - Result: 11 tests, 11 pass, 0…

## Other tasks
- run-debug: Run and debug project [src/index.js] Chirag Dawra is on it
- final-check: Final run and fixes [src/index.js, test/index.test.js, test/edge-cases.test.js, README.md] not started
