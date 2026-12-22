[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/jhonkarl436-max/starloft-escape-room/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/jhonkarl436-max/starloft-escape-room/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/reward?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

# STARLOFT — Escape the Observatory Attic

Welcome to **STARLOFT**, an immersive, atmospheric point-and-click puzzle escape room game set in an old astronomer's attic filled with celestial charts, mechanical instruments, and cosmic mysteries.

## Kedalaman Nyata (Game Depth & Architecture)

- **3 Locks**: Zodiac Dial lock, Telescope calibration lock, and Master Hatch security vault.
- **16 Clues**: Full astronomical journal featuring 16 distinct celestial clues and star coordinates.
- **14 Hotspots**: Interactive room objects (Star Chart, Zodiac Dial, Wooden Drawer, Telescope, Mural, Astrolabe, Cabinet, Orrery, Keypad, Hatch, Bookshelf, Desk, Lantern, Wall Panel).
- **6 Inventory Items**: Candle, Key, Lens, Journal, Star Chart fragment, and Star Prism.
- **Puzzle Chain**: `chart -> dial -> drawer -> telescope -> cabinet -> prism -> keypad -> hatch`.

## How to Play & Progression

Your goal is to escape the observatory attic by unlocking 3 chained security mechanisms:
1. **The Zodiac Dial**: Decipher celestial alignments and unlock the primary mechanical lock protecting the instrument chest.
2. **The Telescope Assembly**: Locate missing lenses, calibrate optical instruments, and align the telescope to reveal hidden stellar clues.
3. **The Final Vault**: Combine all gathered intelligence and solve the master sequence to open the hatch and escape into the night.

Hints are available via the Hint button or shortcut `H` after 45 seconds of stagnation since the last progress (instantly available in shot preset mode). Your progress automatically resets hint levels upon advancing objectives. Consult your journal (`J`) to review all 16 collected clues.

## Controls

- **Mouse / Pointer**: Click hotspots to inspect objects, pick up items, solve puzzles, and interact with interface elements.
- **Inventory**: Click an inventory item to select it, then click target hotspots to use it.
- **Keyboard Shortcuts**:
  - `H`: Get a hint (unlocked after 45s idle/stuck time, immediate in shot mode).
  - `J`: Toggle journal (reviewing 16 clues).
  - `Escape`: Close active panel.
  - `0-9`: Enter digits on keypads.
  - `Backspace`: Clear keypad input.
  - `Enter`: Submit keypad input.

## Cara Jalan (Running the Game)

1. **Development Server**:
   ```bash
   node serve.ts
   ```
   Open `http://localhost:8080/` in your browser.

2. **Building & Packaging**:
   ```bash
   MAKEFUN_OUTPUT_DIR=/output node main.ts
   ```

## File Structure

```
├── game/
│   ├── index.html
│   └── src/
│       ├── audio.js
│       ├── main.js
│       ├── panels.js
│       ├── room.js
│       ├── state.js
│       └── ui.js
├── main.ts
├── serve.ts
├── shots.json
├── README.md
└── LICENSE
```

## License

MIT License.
