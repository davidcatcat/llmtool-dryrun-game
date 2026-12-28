# llmtool-dryrun-game

A tiny static 10-second click challenge used only as an isolated dry-run target for llmtool
cross-repository workflow testing (davidcattoolsproject #396 / #1230 D2).

- Open `index.html` in a browser to play.
- The game needs JavaScript to be turned on in the browser.
- Click as many times as you can in 10 seconds. The first click starts the countdown and counts as 1 point; clicks after the time is up do not score.
- When the time is up the page shows your score, and says so if it is a new best or how many clicks you were short of the best. Press Reset to play again.
- A reset keeps the best score. A reset during a running round discards that round.
- The best score is kept only while the page is open; a reload starts again at zero.
- Run the tests with `npm test` (Node 18+, no dependencies).

This repository has no CI runners. llmtool may open and merge pull requests here because this repository is the named acceptance target for llmtool's project flow.

## Changes

- The result line says how many clicks a round was short of the best score.
