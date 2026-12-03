# CHAINSPELL ⛓️ — the word that leads to the next word

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/longlixiao-ong/makefun-word-game-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/longlixiao-ong/makefun-word-game-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small, complete, original browser word game. No install, no network — open
`game/index.html` in desktop Chrome and play.

## The twist

It is not just "find a word". Every word you spell **chooses the first letter
of your next word**: the next word must start with the **last letter** of the
word you just spelled. A great word can paint you into a corner; a short word
can save the chain. Plan your ending!

On top of that, spelled letters **vanish** and fresh letters rain down, so the
board never sits still, and every valid word in a row raises your chain
multiplier (up to ×3).

## How to play

1. Spell a word by tapping **neighbour letters** on the 5×5 board (up, down,
   sideways or diagonal) — 3 letters or more.
2. Press **SPELL IT** (or `Enter`). Only real dictionary words score; longer
   words score much more.
3. Your next word must start with the **last letter** of the one you just
   spelled. The chain banner always shows the letter you need.
4. You have **90 seconds**. A wrong word breaks the chain and resets the
   multiplier.

## Controls

- Mouse: click tiles to pick them (click the last one again to undo)
- `A–Z`: type a letter to pick the matching neighbour tile
- `Enter`: spell the word · `Backspace`: undo a letter · `Esc`: clear
- `H`: hint (−15 points, flashes the start of a findable word)
- `X`: shuffle the board (−10 points)

## Scoring

3 letters = 30 · 4 = 60 · 5 = 100 · 6 = 150 · 7 = 200 · 8+ = 260+,
all multiplied by your chain multiplier (×1.00 + ×0.25 per consecutive word).

## Files

- `game/index.html` — the page; `game/styles.css` — the look
- `game/words.js` — the built-in dictionary (~1,500 common words)
- `game/board.js` — seeded board, word planting, gravity refill, path finding
- `game/game.js` — rules: chain, scoring, clock, hint, shuffle
- `game/ui.js` — rendering, input, overlays, screenshot scenes
- `game/main.js` — bootstrap (`?shot=start|play|end&seed=N` stages a scene)
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` with the vendored `vendor/makefun-game.ts`

## Local run

```sh
node serve.ts            # http://127.0.0.1:8080/
node shots.mjs           # real-browser screenshots into screenshots/
MAKEFUN_OUTPUT_DIR=out node main.ts   # build the hand-in dossier
```

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
