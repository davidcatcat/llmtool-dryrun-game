// Tiny click game. Game logic is kept in pure functions so it can be tested with Node.
(function (root) {
  'use strict';

  function createGame() {
    return { clicks: 0, best: 0 };
  }

  function click(state) {
    var clicks = state.clicks + 1;
    var best = clicks > state.best ? clicks : state.best;
    return { clicks: clicks, best: best };
  }

  function reset(state) {
    return { clicks: 0, best: state.best };
  }

  function describe(state) {
    return 'Clicks: ' + state.clicks + ', Best: ' + state.best;
  }

  var api = { createGame: createGame, click: click, reset: reset, describe: describe };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }

  if (typeof document !== 'undefined') {
    var state = createGame();
    var target = document.getElementById('target');
    if (target) {
      target.addEventListener('click', function () {
        state = click(state);
      });
    }
  }

  root.ClickGame = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
