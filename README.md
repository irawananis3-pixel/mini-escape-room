# 🏮 Lantern Lockup — Escape the Night Warung

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/irawananis3-pixel/mini-escape-room/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/irawananis3-pixel/mini-escape-room/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

Bu Sri locked up her little kampung food stall (*warung*) for the night — with you
still inside. The whole room fits in one frame: a barred window, a stopped wall
clock, a calendar with one date circled in red, four coloured paper lanterns, a
cash drawer, a recipe book, a sleeping cat named Oyen… and an exit door held shut
by **three locks**:

1. 🔒 a **brass padlock** — its key hides behind other locks,
2. 🔢 a **4-digit keypad** — the code hangs on the wall in plain sight,
3. 🎨 a **colour dial** on a chain — the order is seasoned into a recipe.

Click anything that looks interesting, collect what you find in your **inventory**,
chain the puzzles together (plant pot → screwdriver → wall panel → small key →
cash drawer → brass key + note), and walk out before the 5-minute dawn timer runs
out. Three hints, a live score, WebAudio sound effects, and full keyboard support
(digits on the keypad, **H** hint, **R** restart, **M** mute, **Esc** step back,
**1–5** select inventory items).

Everything is original: one hand-drawn SVG room, no libraries, no network, no
assets — a single static `game/index.html` that plays offline in desktop Chrome.

## Run it

Play in a browser (any static server, or just open the file):

```sh
cd game && python3 -m http.server 8000   # then open http://localhost:8000
```

Build the make.fun submission output (`game/` + `screenshots/` + `dossier.json`):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts      # Node 22+, no install step
```

## Layout

- `game/index.html` — the entire game (inline CSS/JS, SVG room, WebAudio)
- `screenshots/` — four 1280×800 renders of the real game; the first is the cover
- `main.ts` — copies `game/` and `screenshots/` to the output dir, writes `dossier.json`
- `vendor/makefun-game.ts` — the make.fun kit library, copied unchanged
- `shots.json` — the screenshot states, for the record

## License

MIT — see [LICENSE](LICENSE).
