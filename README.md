# llmtool-dryrun-game

A tiny static click game used only as an isolated dry-run target for llmtool
cross-repository workflow testing (davidcattoolsproject #396 / #1230 D2).

- Open `index.html` in a browser to play.
- A reset keeps the best score.
- The best score is kept only while the page is open; a reload starts again at zero.
- Run the tests with `npm test` (Node 18+, no dependencies).

This repository has no CI runners. llmtool may open and merge pull requests here because this repository is the named acceptance target for llmtool's project flow.
