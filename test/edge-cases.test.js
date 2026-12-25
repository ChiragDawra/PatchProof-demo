"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { compileNthRule, matchingIndices } = require("../src/index.js");

test("matchingIndices handles odd formula", () => {
  assert.deepEqual(matchingIndices("odd", 6), [0, 2, 4]);
});

test("matchingIndices handles n formula", () => {
  assert.deepEqual(matchingIndices("n", 4), [0, 1, 2, 3]);
});

test("matchingIndices handles constant formula", () => {
  assert.deepEqual(matchingIndices("3", 6), [2]);
});

test("matchingIndices handles negative offset formula", () => {
  assert.deepEqual(matchingIndices("-n+3", 6), [0, 1, 2]);
});

test("matchingIndices handles step formula", () => {
  assert.deepEqual(matchingIndices("3n", 9), [2, 5, 8]);
});

test("matchingIndices returns empty array for count 0", () => {
  assert.deepEqual(matchingIndices("2n+1", 0), []);
});

test("invalid formula throws from matchingIndices", () => {
  assert.throws(() => matchingIndices("foo", 5));
});

test("invalid formula throws from compileNthRule", () => {
  assert.throws(() => compileNthRule("foo"));
});

test("compileNthRule even returns expected matcher", () => {
  const matcher = compileNthRule("even");
  assert.equal(typeof matcher, "function");
  assert.equal(matcher(0), false);
  assert.equal(matcher(1), true);
});
