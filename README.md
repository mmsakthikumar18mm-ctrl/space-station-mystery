# Space Station Mystery

A 2D HTML5 Canvas sci-fi adventure game where you play as a space station engineer racing against time to investigate clues, diagnose hardware faults, and resolve a critical station malfunction.

## 1. Game Overview

Emergency lights are flashing across **Orbital Sector 04**, station power is unstable, and critical systems are locked down. Built with pure **HTML5**, **CSS3**, **Vanilla JavaScript**, and the **HTML5 2D Canvas API**, *Space Station Mystery* challenges you to explore two station sectors, inspect terminals and electrical panels, piece together diagnostic clues, and pinpoint the source of the failure before the countdown timer reaches `00:00`.

## 2. Game Features

- **2D Pixel-Art Sci-Fi Environment:** Procedural HTML5 Canvas visuals featuring a metallic grid floor, outer-space starfield viewport, airlock door, blinking corner emergency beacons, and glowing station consoles.
- **Animated Engineer Character:** Custom Canvas sprite with a directional cyan visor, utility belt, and animated walking boots supporting smooth 8-direction movement (`WASD` / `Arrow Keys`) with normalized diagonal speed.
- **Wall-Sliding Collision Detection:** Axis-Aligned Bounding Box (AABB) checks along horizontal and vertical axes separately so the player slides cleanly along walls and consoles instead of snagging.
- **Context-Sensitive Interaction System:** Edge-distance proximity detection highlights nearby interactive equipment in yellow, displays `"Press E to inspect <OBJECT>"`, and opens word-wrapped diagnostic message panels.
- **Duplicate-Safe Clue Progression:** Tracks discovered clues using a unique `Set` per level, marks completed clue terminals/panels with green screens and an `OK` badge, and prevents double-counting.
- **Two Playable Sectors:** Progress from **Level 1 (Control Room)** to **Level 2 (Reactor Corridor)** via the **Continue to Level 2** completion screen.
- **Live Sci-Fi HUD & Timer:** Displays Level, Score, `MM:SS` Countdown (`02:00` per level with a red critical warning under 30 seconds), Clues Found (`0 / 3`), dynamic Objective banner, and instant **Restart Level** support.
- **Zero External Dependencies:** Runs directly in any modern desktop browser with pure HTML5, CSS3, and Vanilla JavaScript.

## 3. Game Objectives

- Explore each sector of the space station while navigating around walls and equipment obstacles.
- Inspect terminals and electrical panels to discover **3 diagnostic clues** per level.
- Unlock and activate the sector's primary system console (**MAIN CORE** in Level 1, **REACTOR** in Level 2) once all clues are logged.
- Complete each level before the **02:00** countdown timer reaches `00:00`.
- Maximize your score across both levels (**up to 1,000 points total**).

## 4. Level 1 & Level 2 Details and Objectives

### Level 1 — Control Room
- **Setting:** An introductory single-room control deck with a starfield viewport, airlock door, and blinking red corner beacons.
- **Primary Objective:** *Inspect `NAV TERM`, `POWER LOG`, and `ELEC PANEL` (press `E`) to find 3 clues.*
- **Clue Objects (3):**
  - **NAV TERM** — Reveals power spikes originating from Sector B's electrical grid (`+100` pts).
  - **POWER LOG** — Logs a voltage overload at `03:14` pointing directly to the electrical panel (`+100` pts).
  - **ELEC PANEL** — Confirms **Relay Fuse #4** is melted (`+100` pts).
- **Optional Object:** **SUPPLY** crate (displays spare EVA tools and coolant info; does not count toward clues).
- **Unlocked Final Objective:** Once `3 / 3` clues are found, the HUD updates to *"All 3 clues found! Inspect MAIN CORE (press E) to confirm the malfunction."*
- **Completion Goal:** Inspect **MAIN CORE** to confirm the burned Relay Fuse #4 malfunction (`+200` pts) and unlock **Level 2**.

### Level 2 — Reactor Corridor
- **Setting:** A multi-zone corridor divided by interior bulkheads around a central reactor housing.
- **Primary Objective:** *Inspect `SENSOR A`, `RELAY B`, and `COOLANT` (press `E`) to diagnose the reactor.*
- **Clue Objects (3):**
  - **SENSOR A** — Reports rising reactor heat and coolant flow dropping to `15%` (`+100` pts).
  - **RELAY B** — Shows a tripped backup power breaker from the Sector 04 surge (`+100` pts).
  - **COOLANT** — Clears jammed intake valve `#2` (`+100` pts).
- **Optional Object:** **CELL BAY** (displays standby auxiliary battery info; does not count toward clues).
- **Unlocked Final Objective:** Once `3 / 3` clues are found, the HUD updates to *"All 3 clues found! Inspect REACTOR (press E) to stabilize Level 2."*
- **Completion Goal:** Inspect **REACTOR** to resolve the system failure (`+200` pts) and complete the mission.

## 5. Scoring System

| Action | Points Awarded | Rules & Behavior |
|---|---|---|
| **Discover a Unique Clue** | **+100** | Awarded the first time you inspect each clue object (`NAV TERM`, `POWER LOG`, `ELEC PANEL`, `SENSOR A`, `RELAY B`, `COOLANT`). |
| **Re-inspect a Logged Clue** | **0** | Shows a `[Logged]` summary; duplicate clue collection and repeat points are blocked. |
| **Inspect Non-Clue / Locked Objects** | **0** | `SUPPLY`, `CELL BAY`, and locked `MAIN CORE` / `REACTOR` give helpful feedback with no point change. |
| **Resolve Level Malfunction** | **+200** | Awarded upon inspecting `MAIN CORE` (Level 1) or `REACTOR` (Level 2) after collecting `3 / 3` clues. |
| **Maximum Level Score** | **500** | `3 clues × 100 + 200 completion bonus = 500` points per level. |
| **Maximum Total Score** | **1,000** | Your Level 1 score carries forward into Level 2 (`500 + 500 = 1,000`). |

- **Restart Score Behavior:** Clicking **Restart Level** restores your score to the value you had when entering the current level (`0` in Level 1, or your carried-over score when restarting Level 2).

## 6. Player Interactions

1. **Proximity Detection (`44px` Range):** As you move around the room, the game continuously measures the distance from the engineer's center to the nearest edge of every interactive object (`Collision.findNearestInteractable`).
2. **Visual Target Highlight:** When within range, the nearest object's border turns **bright yellow** and a floating prompt appears above it: **`Press E to inspect <OBJECT>`**.
3. **Inspecting with `E`:** Pressing **`E`** opens an on-screen diagnostic message box at the bottom of the canvas:
   - **New Clue (Green Border):** Increments **Clues Found**, adds **+100** points, turns the terminal screen/LED green with an **`OK`** badge, and updates the HUD **OBJECTIVE** once `3 / 3` clues are logged.
   - **Already Logged Clue (Cyan Border):** Displays the `[Logged]` recap without changing your clue count or score.
   - **Locked Console (Amber Border):** Inspecting `MAIN CORE` or `REACTOR` before collecting `3 / 3` clues explains how many clues are still needed.
   - **Informational Crate (Slate Border):** Inspecting `SUPPLY` or `CELL BAY` displays helpful station flavor details.
4. **Reading & Closing Messages:** While a diagnostic message box is open, player movement pauses so you don't walk away mid-read (while the countdown timer keeps running). Press **`Space`** or **`E`** to close the box and resume moving.
5. **Level Completion & Continuation:** Inspecting the primary console with `3 / 3` clues opens the **Level Completed** overlay and reveals the **Continue to Level 2** button (or **Play Again (Level 1)** after Level 2), which can be clicked or activated with **`Space`**.

## 7. Game Controls

| Key / Input | Action | Notes |
|---|---|---|
| **W / A / S / D** or **Arrow Keys** | Move the engineer across the room | Works with Caps Lock on or off; Arrow keys will not scroll the page |
| **E** | Interact with nearby terminals, panels, consoles, or crates | Works when close to an object (yellow highlight + prompt visible); also closes open messages |
| **Space** | Close diagnostic message boxes or advance after completing a level | Also triggers Continue on level completion |
| **Mouse Click (on Canvas)** | Focus the game screen for keyboard input | Click inside `#gameCanvas` if keyboard input stops responding |
| **Restart Level** Button | Reset the current level's timer, clues, and player position | Resets countdown (`02:00`), clues (`0 / 3`), and level score |
| **Continue to Level 2** Button | Advance to the next sector | Appears on the Level 1 completion screen (also triggered with `Space`) |

## 8. How to Play

1. **Start Exploring:** When the game loads, the **02:00** countdown timer begins automatically. Use **WASD** or the **Arrow Keys** to move your engineer around the station.
2. **Watch for Prompts:** Walk close to any station terminal, panel, or crate. When you are in range, the object highlights in yellow and displays **`Press E to inspect <OBJECT>`**.
3. **Collect Clues:** Press **`E`** to read the diagnostic message. Each unique clue increases **Clues Found** (`0 / 3` → `3 / 3`) and adds **100 points** to your score. Press **`Space`** or **`E`** to close the message box.
   - *Note:* Re-inspecting an already logged terminal displays its `[Logged]` summary without awarding duplicate clues or points.
4. **Confirm the Malfunction:** Once you have **3 / 3** clues, the HUD **OBJECTIVE** updates. Head to the central console (**MAIN CORE** in Level 1 or **REACTOR** in Level 2) and press **`E`** to resolve the malfunction.
5. **Advance or Retry:** Click **Continue to Level 2** (or press **`Space`**) on the completion screen to unlock the next sector. If time runs out (`00:00`), click **Restart Level** to try again.

## 9. Installation Guide

No build tools, compilers, Node.js packages, or external servers are required.

### Prerequisites
- A modern desktop web browser: **Google Chrome**, **Microsoft Edge**, **Mozilla Firefox**, or **Safari**.
- *(Optional)* **Git** for cloning the repository, or **Visual Studio Code** if you plan to edit code or use Live Server.

### Option 1: Clone with Git
1. Open a terminal (Command Prompt, PowerShell, or Git Bash).
2. Run:
   ```bash
   git clone <your-repository-url>
   cd space-station-mystery
   ```

### Option 2: Download as ZIP
1. On GitHub, click **Code** → **Download ZIP**.
2. Extract the downloaded folder to your Desktop or preferred workspace (for example, `space-station-mystery/`).

## 10. Setup & Running Instructions

Verify that your folder contains `index.html`, `style.css`, and the `js/` folder (`collision.js`, `levels.js`, `player.js`, `ui.js`, `game.js`, `main.js`), then choose any launch method below:

### Method A: Open Directly in Browser (Fastest)
1. Open the `space-station-mystery` folder in File Explorer (or Finder).
2. Double-click **`index.html`** to launch the game in your default browser.

### Method B: Run with VS Code Live Server (Recommended for Development)
1. Open the `space-station-mystery` folder in **VS Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if not already installed.
3. Right-click **`index.html`** in the VS Code Explorer and click **Open with Live Server**.
4. Your browser will open at a local address (such as `http://127.0.0.1:5500/index.html`) and auto-refresh whenever you save edits.

### Method C: Local HTTP Server (Optional)
If you already have Python or Node.js installed and prefer serving over `http://localhost`:
```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js
npx serve .
```
Then visit `http://localhost:8000` (or the URL printed in your terminal).

## 11. Technologies Used

- **HTML5** — Page structure, semantic HUD layout, and `<canvas>` element
- **CSS3** — Dark sci-fi styling, Flexbox/Grid HUD layout, responsive breakpoints, and emergency pulse animations
- **Vanilla JavaScript (ES6+)** — Modular game architecture, `requestAnimationFrame` 60fps loop, delta-time countdown, keyboard input handling, and AABB/proximity collision logic
- **HTML5 2D Canvas API** — Procedural pixel-art rendering for the space station interior, animated engineer sprite, prompts, and overlays

## 12. Troubleshooting

| Problem | Likely Cause | How to Fix |
|---|---|---|
| **Browser shows an older version of the game or static screen** | The browser is serving cached HTML/JS files | Press **`Ctrl + F5`** (Windows/Linux) or **`Cmd + Shift + R`** (macOS) to perform a hard refresh, and confirm the address bar points to your current `space-station-mystery/index.html` folder. |
| **Keyboard keys (`WASD`, Arrows, `E`) do not respond** | The browser tab or canvas does not have focus, or a message box is open | Click once directly inside the game canvas (`#gameCanvas`). If a clue dialogue box is open at the bottom, press **`Space`** or **`E`** to close it before moving again. |
| **Pressing `E` near a terminal or panel does nothing** | The engineer is slightly outside interaction range | Move closer until the object's border turns **yellow** and **`Press E to inspect <OBJECT>`** appears above it, then press **`E`**. |
| **`MAIN CORE` or `REACTOR` says Diagnostics Locked** | Not all 3 clues in the current sector have been found yet | Check the **Clues Found** counter (`0 / 3` → `3 / 3`) and inspect all three clue objects (`NAV TERM`, `POWER LOG`, `ELEC PANEL` in Level 1; `SENSOR A`, `RELAY B`, `COOLANT` in Level 2) before returning to the central console. |
| **Clue count or score does not increase on re-inspection** | That clue was already logged | This is intentional—each clue can only be collected once per level to prevent duplicate scoring. |
| **Blank canvas or scripts failing to load** | Missing file or modified script path | Press **`F12`** → **Console** (and **Network**) tab to check for missing file errors, and ensure `index.html`, `style.css`, and the `js/` folder remain in their original relative locations. |

## 13. Project Structure & File Guide

```text
space-station-mystery/
├── index.html          # Webpage shell, HUD bars, Canvas, and script links
├── style.css           # Sci-fi theme, HUD panels, buttons, and animations
├── README.md           # Project documentation
├── .gitignore          # Files and folders ignored by Git
├── assets/
│   ├── images/         # Local images, sprites, and README screenshots
│   └── sounds/         # Local sound effects and audio assets
└── js/
    ├── collision.js    # Wall/obstacle overlap and proximity detection
    ├── levels.js       # Level 1 & Level 2 maps, clues, and room rendering
    ├── player.js       # Engineer sprite, animation, and movement
    ├── ui.js           # HUD updates, prompts, message boxes, and overlays
    ├── game.js         # Game loop, timer, score, clues, and level flow
    └── main.js         # Entry point, keyboard listeners, and button wiring
```

### Root HTML, CSS & Project Files
- **`index.html`** — Defines the webpage layout, including the header (`Space Station Mystery`), the **Restart Level** button (`#restart-btn`), the 4-card stats bar (`#hud-level`, `#hud-score`, `#hud-timer`, `#hud-clues`), the objective banner (`#hud-objective`), the `800×500` `<canvas id="gameCanvas">` screen, the **Continue** button overlay (`#continue-btn`), and the ordered `<script defer>` tags.
- **`style.css`** — Styles the dark space radial background, glowing cyan sci-fi panels, pulsing red emergency alert dot (`@keyframes emergencyPulse`), button hover states, tabular timer digits (`.timer-critical` under 30 seconds), responsive grid layout, and keyboard badge strip.
- **`README.md`** — Project documentation covering gameplay, controls, installation, setup, troubleshooting, and architecture.
- **`.gitignore`** — Excludes OS metadata (`.DS_Store`, `Thumbs.db`), editor folders (`.vscode/`, `.idea/`), logs/temp files (`*.log`, `*.tmp`), and `node_modules/` from Git commits.

### JavaScript Folder (`js/`)
Scripts are loaded in dependency order via `<script defer>` so the game works both over `file://` and a local web server:

1. **`js/collision.js`** (`Collision`) — Provides Axis-Aligned Bounding Box (AABB) overlap helpers (`rectsOverlap`, `hitsObstacle`) to stop the player from walking through walls or consoles, plus `distanceToRect` and `findNearestInteractable` to detect which terminal or panel is closest to the player.
2. **`js/levels.js`** (`LEVEL_DATA`, `SpaceLevel`) — Stores the room layouts, obstacle boundaries, clue messages, and objectives for **Level 1 (Control Room)** and **Level 2 (Reactor Corridor)**. Renders the metallic floor grid, outer space viewport window, airlock door, blinking red corner beacons, and station equipment (highlighting nearby objects and marking logged clues with `OK`).
3. **`js/player.js`** (`Player`) — Manages the engineer's position, facing direction, diagonal-normalized **WASD / Arrow** movement speed, horizontal/vertical wall-sliding collision checks, and procedural pixel-art sprite rendering (helmet, directional cyan visor, utility belt, and animated walking boots).
4. **`js/ui.js`** (`UI`) — Caches and updates HTML HUD elements only when values change (`updateHUD`), toggles the **Continue** button overlay (`setContinueButton`), and draws on-canvas UI elements including the `"Press E to inspect ..."` prompt, word-wrapped diagnostic message boxes (`drawMessageBox`), **Level Completed** card, and **Time Expired** screen.
5. **`js/game.js`** (`Game`) — Runs the `requestAnimationFrame` 60fps loop (`loop`, `update`, `draw`), tracks countdown time and score, handles `E` / `Space` interactions (`handleActionKey`, `tryInteract`), prevents duplicate clue collection with a `discoveredClues` `Set`, and manages level loading, restarting (`restartLevel`), and Level 2 unlocking (`continueToNextLevel`).
6. **`js/main.js`** — Bootstraps `Game.init(canvas)` on load, focuses `#gameCanvas` on startup and click, registers `keydown` / `keyup` / `blur` listeners (preventing page scrolling on Arrow keys and Spacebar), and connects clicks on **Restart Level** and **Continue**.

### Assets Folder (`assets/`)
- **`assets/`** — Dedicated container for non-code media resources so visual and audio files stay separate from game logic. (Current visuals are rendered directly on HTML5 Canvas with zero external asset dependencies.)
- **`assets/images/`** — Stores local sprites, icons, backgrounds, and screenshots referenced by `README.md`.
- **`assets/sounds/`** — Stores local sound effects or background audio files when added.
- **`.gitkeep`** — Empty placeholder files inside `assets/images/` and `assets/sounds/` so Git preserves those directories until media files are added.

## 14. Screenshots

> Screenshots will be added to `assets/images/` once final visual captures are taken.