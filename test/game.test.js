'use strict';
const test = require('node:test');
const assert = require('node:assert');
const {
  createGame, tick, click, reset, secondsLeft, describe, describeResult
} = require('../game.js');

const START = 5000;
const END = START + 10000;

// Clicks `count` times at the start time, leaving the round running.
function startRound(state, count) {
  for (let i = 0; i < count; i += 1) {
    state = click(state, START);
  }
  return state;
}

function playRound(state, count) {
  return tick(startRound(state, count), END);
}

test('a new game waits with score 0, best 0 and 10 seconds left', () => {
  const state = createGame();
  assert.strictEqual(state.phase, 'ready');
  assert.strictEqual(tick(state, END), state);
  assert.strictEqual(describe(state, END), 'Seconds left: 10, Score: 0, Best: 0');
});

test('the first click starts the round and counts as 1 point', () => {
  const state = click(createGame(), START);
  assert.strictEqual(state.phase, 'running');
  assert.strictEqual(state.score, 1);
  assert.strictEqual(secondsLeft(state, START), 10);
});

test('a click just before 10 seconds scores', () => {
  const state = click(click(createGame(), START), END - 1);
  assert.strictEqual(state.score, 2);
  assert.strictEqual(state.phase, 'running');
});

test('clicks at or after 10 seconds end the round without scoring or starting another', () => {
  const running = startRound(createGame(), 2);
  for (const now of [END, END + 1]) {
    const state = click(running, now);
    assert.strictEqual(state.phase, 'finished');
    assert.strictEqual(state.score, 2);
    assert.deepStrictEqual(click(state, now + 1), state);
  }
});

test('the seconds left go down with time alone and reach 0 only when the time is up', () => {
  const state = click(createGame(), START);
  assert.strictEqual(secondsLeft(state, START + 1000), 9);
  assert.strictEqual(secondsLeft(state, END - 1), 1);
  assert.strictEqual(secondsLeft(state, END), 0);
  assert.strictEqual(secondsLeft(tick(state, END), END + 5000), 0);
});

test('the best and the result do not change while the round runs', () => {
  const state = tick(startRound(createGame(), 3), END - 1);
  assert.strictEqual(state.phase, 'running');
  assert.strictEqual(describe(state, END - 1), 'Seconds left: 1, Score: 3, Best: 0');
  assert.strictEqual(describeResult(state), '');
});

test('a higher score becomes the best and shows the new-best message', () => {
  const state = playRound(createGame(), 23);
  assert.strictEqual(state.best, 23);
  assert.strictEqual(
    describeResult(state),
    "Time's up! Your score: 23 (2.3 clicks per second). New best!"
  );
});

test('an equal or lower score keeps the best and only a lower one shows the missing clicks', () => {
  const before = reset(playRound(createGame(), 20), END);
  for (const [count, expected] of [
    [2, "Time's up! Your score: 2 (0.2 clicks per second). 18 clicks short of your best."],
    [19, "Time's up! Your score: 19 (1.9 clicks per second). 1 click short of your best."],
    [20, "Time's up! Your score: 20 (2.0 clicks per second)."]
  ]) {
    const state = playRound(before, count);
    assert.strictEqual(state.best, 20);
    assert.strictEqual(describeResult(state), expected);
  }
});

test('a reset after a round clears it and keeps the best', () => {
  const state = reset(playRound(createGame(), 3), END);
  assert.strictEqual(state.phase, 'ready');
  assert.strictEqual(describe(state, END), 'Seconds left: 10, Score: 0, Best: 3');
  assert.strictEqual(describeResult(state), '');
});

test('a reset during a running round discards it and keeps the best', () => {
  const before = reset(playRound(createGame(), 3), END);
  const state = reset(startRound(before, 5), END - 1);
  assert.deepStrictEqual(state, before);
});

test('a reset once the time is up still counts the round for the best', () => {
  const state = reset(startRound(createGame(), 3), END);
  assert.strictEqual(state.phase, 'ready');
  assert.strictEqual(state.best, 3);
});

test('click, tick and reset leave their input state unchanged', () => {
  const state = Object.freeze(startRound(createGame(), 2));
  const copy = { ...state };
  click(state, START + 1);
  tick(state, END);
  reset(state, START + 1);
  assert.deepStrictEqual(state, copy);
});
