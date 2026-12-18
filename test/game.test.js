'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { createGame, click, reset, describe } = require('../game.js');

test('new game starts at zero clicks', () => {
  assert.strictEqual(createGame().clicks, 0);
});

test('click increments the click count', () => {
  assert.strictEqual(click(click(createGame())).clicks, 2);
});

test('reset returns a state with zero clicks after clicks', () => {
  const state = click(click(createGame()));
  assert.strictEqual(reset(state).clicks, 0);
});

test('reset leaves the input state unchanged', () => {
  const state = click(click(createGame()));
  const next = reset(state);
  assert.strictEqual(state.clicks, 2);
  assert.notStrictEqual(next, state);
});

test("a new game's best is zero", () => {
  assert.strictEqual(createGame().best, 0);
});

test('the best follows the clicks', () => {
  let state = createGame();
  state = click(state);
  assert.strictEqual(state.best, 1);
  state = click(state);
  assert.strictEqual(state.best, 2);
  state = click(state);
  assert.strictEqual(state.best, 3);
});

test('the best is kept across a reset', () => {
  const state = click(click(click(createGame())));
  const afterReset = reset(state);
  assert.strictEqual(afterReset.clicks, 0);
  assert.strictEqual(afterReset.best, 3);
  const afterClicks = click(click(afterReset));
  assert.strictEqual(afterClicks.best, 3);
});

test('a reset leaves its input state unchanged', () => {
  const state = click(click(createGame()));
  const next = reset(state);
  assert.strictEqual(state.clicks, 2);
  assert.strictEqual(state.best, 2);
  assert.strictEqual(next.clicks, 0);
  assert.notStrictEqual(next, state);
});

test('the text of a new game names zero clicks and zero best', () => {
  assert.strictEqual(describe(createGame()), 'Clicks: 0, Best: 0');
});

test('after clicks and a reset the text names zero clicks and the kept best', () => {
  const state = click(click(click(createGame())));
  const afterReset = reset(state);
  assert.strictEqual(describe(afterReset), 'Clicks: 0, Best: 3');
});
