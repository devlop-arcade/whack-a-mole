# Whack-a-Mole

Read the sibling devlop-arcade.github.io/AGENTS.md and docs/sdk.md for integration. Run `npm ci && npm run dev` here for standalone play, then `npm run build`. The hub owns login, family profiles, presence, public leaderboards and Pages.

Keep maxPlayers at 1. The public frame layout is [phase, score, seconds, target, streak, best]. Phases are 1 playing, 2 paused and 3 finished. Targets are 1 to 9 or 0 for none. Watchers must never change state or submit scores. Test touch and keyboard input, pause, a full timed round, best score, spectators and offline reload. Changes to the score rules must stay consistent with the hub registry.

Use the shared kit and scope styles to .whack. Refresh the standalone kit from the hub via `npm run sync:kit -- whack-a-mole`. Never add authentication code or secrets. Push the game first, then update the hub using `npm run pin -- whack-a-mole` after review. If a new game needs its own remote, always provide the user a clickable GitHub creation link.
