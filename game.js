// 10-second click challenge. Game logic is kept in pure functions so it can be tested with Node.
// Every `now` argument is the current time in milliseconds; index.html owns the clock and the timer.
(function (root) {
  'use strict';

  var ROUND_MS = 10000;

  // phase is 'ready' (waiting for the first click), 'running' or 'finished' (waiting for a reset).
  function readyState(best) {
    return { phase: 'ready', startedAt: null, score: 0, best: best, newBest: false };
  }

  function createGame() {
    return readyState(0);
  }

  // Ends a running round once its time is up; otherwise returns the state as it is.
  function tick(state, now) {
    if (state.phase !== 'running' || now - state.startedAt < ROUND_MS) {
      return state;
    }
    var newBest = state.score > state.best;
    return {
      phase: 'finished',
      startedAt: state.startedAt,
      score: state.score,
      best: newBest ? state.score : state.best,
      newBest: newBest
    };
  }

  function click(state, now) {
    var current = tick(state, now);
    if (current.phase === 'finished') {
      return current;
    }
    return {
      phase: 'running',
      startedAt: current.phase === 'ready' ? now : current.startedAt,
      score: current.score + 1,
      best: current.best,
      newBest: false
    };
  }

  // A round still running is discarded; one whose time is already up counts for the best.
  function reset(state, now) {
    return readyState(tick(state, now).best);
  }

  // Whole seconds, rounded up, so 0 is shown only when the time is up.
  function secondsLeft(state, now) {
    if (state.phase === 'ready') {
      return ROUND_MS / 1000;
    }
    if (state.phase === 'finished') {
      return 0;
    }
    return Math.ceil(Math.max(0, ROUND_MS - (now - state.startedAt)) / 1000);
  }

  function describe(state, now) {
    return 'Seconds left: ' + secondsLeft(state, now) +
      ', Score: ' + state.score + ', Best: ' + state.best;
  }

  function describeResult(state) {
    if (state.phase !== 'finished') {
      return '';
    }
    var clicksPerSecond = (state.score / (ROUND_MS / 1000)).toFixed(1);
    var missing = state.best - state.score;
    var comparison = '';
    if (state.newBest) {
      comparison = ' New best!';
    } else if (missing > 0) {
      comparison = ' ' + missing + (missing === 1 ? ' click' : ' clicks') + ' short of your best.';
    }
    return "Time's up! Your score: " + state.score +
      ' (' + clicksPerSecond + ' clicks per second).' + comparison;
  }

  var api = {
    createGame: createGame,
    tick: tick,
    click: click,
    reset: reset,
    secondsLeft: secondsLeft,
    describe: describe,
    describeResult: describeResult
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }

  root.ClickGame = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
