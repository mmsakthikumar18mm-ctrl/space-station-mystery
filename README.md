# Space Station Mystery

A 2D HTML5 Canvas sci-fi adventure game where you play as a space station engineer racing against time to investigate clues, diagnose hardware faults, and resolve a critical station malfunction.

## 1. Game Overview

Emergency lights are flashing across **Orbital Sector 04**, station power is unstable, and critical systems are locked down. Built with pure **HTML5**, **CSS3**, **Vanilla JavaScript**, and the **HTML5 2D Canvas API**, *Space Station Mystery* challenges you to explore two station sectors, inspect terminals and electrical panels, piece together diagnostic clues, and pinpoint the source of the failure before the countdown timer reaches `00:00`.

## 2. Game Objectives

- Explore each sector of the space station while avoiding walls and equipment obstacles.
- Inspect terminals and electrical panels to discover **3 diagnostic clues** per level.
- Unlock and activate the sector's primary system console (**MAIN CORE** in Level 1, **REACTOR** in Level 2) once all clues are logged.
- Complete each level before the **02:00** countdown timer expires.
- Maximize your score (**+100** per unique clue discovered, **+200** upon resolving the level malfunction).

## 3. Game Controls

| Key / Input | Action | Notes |
|---|---|---|
| **W / A / S / D** or **Arrow Keys** | Move the engineer across the room | Works with Caps Lock on or off; Arrow keys will not scroll the page |
| **E** | Interact with nearby terminals, panels, consoles, or crates | Works when close to an object (yellow highlight + prompt visible); also closes open messages |
| **Space** | Close diagnostic message boxes or advance after completing a level | Also triggers Continue on level completion |
| **Mouse Click (on Canvas)** | Focus the game screen for keyboard input | Click inside `#gameCanvas` if keyboard input stops responding |
| **Restart Level** Button | Reset the current level's timer, clues, and player position | Resets countdown (`02:00`), clues (`0 / 3`), and level score |
| **Continue to Level 2** Button | Advance to the next sector | Appears on the Level 1 completion screen (also triggered with `Space`) |

## 4. How to Play

1. **Start Exploring:** When the game loads, the **02:00** countdown timer begins automatically. Use **WASD** or the **Arrow Keys** to move your engineer around the station.
2. **Watch for Prompts:** Walk close to any station terminal, panel, or crate. When you are in range, the object highlights in yellow and displays **`Press E to inspect <OBJECT>`**.
3. **Collect Clues:** Press **`E`** to read the diagnostic message. Each unique clue increases **Clues Found** (`0 / 3` → `3 / 3`) and adds **100 points** to your score. Press **`Space`** or **`E`** to close the message box.
   - *Note:* Re-inspecting an already logged terminal displays its `[Logged]` summary without awarding duplicate clues or points.
4. **Confirm the Malfunction:** Once you have **3 / 3** clues, the HUD **OBJECTIVE** updates. Head to the central console (**MAIN CORE** in Level 1 or **REACTOR** in Level 2) and press **`E`** to resolve the malfunction.
5. **Advance or Retry:** Click **Continue to Level 2** (or press **`Space`**) on the completion screen to unlock the next sector. If time runs out (`00:00`), click **Restart Level** to try again.

## 5. Level Details

### Level 1 — Control Room
- **Setting:** An introductory single-room control deck with a starfield viewport, airlock door, and blinking red corner beacons.
- **Clue Objects (3):**
  - **NAV TERM** — Reveals power spikes originating from the electrical grid.
  - **POWER LOG** — Logs an overload at `03:14` pointing to the electrical panel.
  - **ELEC PANEL** — Confirms **Relay Fuse #4** is melted.
- **Optional Object:** **SUPPLY** crate (spare EVA tools and coolant packs).
- **Final Objective:** Inspect **MAIN CORE** after gathering all 3 clues to confirm the malfunction source and unlock Level 2.

### Level 2 — Reactor Corridor
- **Setting:** A multi-zone corridor divided by interior bulkheads around a central reactor housing.
- **Clue Objects (3):**
  - **SENSOR A** — Reports rising reactor heat and coolant flow dropping to `15%`.
  - **RELAY B** — Shows a tripped backup power breaker from the Sector 04 surge.
  - **COOLANT** — Clears jammed intake valve `#2`.
- **Optional Object:** **CELL BAY** (auxiliary standby battery cells).
- **Final Objective:** Inspect **REACTOR** after gathering all 3 clues to stabilize the system failure.

## 6. Installation Guide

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

## 7. Setup & Running Instructions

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

## 8. Technologies Used

- **HTML5** — Page structure, semantic HUD layout, and `<canvas>` element
- **CSS3** — Dark sci-fi styling, Flexbox/Grid HUD layout, responsive breakpoints, and emergency pulse animations
- **Vanilla JavaScript (ES6+)** — Modular game architecture, `requestAnimationFrame` 60fps loop, delta-time countdown, keyboard input handling, and AABB/proximity collision logic
- **HTML5 2D Canvas API** — Procedural pixel-art rendering for the space station interior, animated engineer sprite, prompts, and overlays

## 9. Troubleshooting

| Problem | Likely Cause | How to Fix |
|---|---|---|
| **Browser shows an older version of the game or static screen** | The browser is serving cached HTML/JS files | Press **`Ctrl + F5`** (Windows/Linux) or **`Cmd + Shift + R`** (macOS) to perform a hard refresh, and confirm the address bar points to your current `space-station-mystery/index.html` folder. |
| **Keyboard keys (`WASD`, Arrows, `E`) do not respond** | The browser tab or canvas does not have focus, or a message box is open | Click once directly inside the game canvas (`#gameCanvas`). If a clue dialogue box is open at the bottom, press **`Space`** or **`E`** to close it before moving again. |
| **Pressing `E` near a terminal or panel does nothing** | The engineer is slightly outside interaction range | Move closer until the object's border turns **yellow** and **`Press E to inspect <OBJECT>`** appears above it, then press **`E`**. |
| **`MAIN CORE` or `REACTOR` says Diagnostics Locked** | Not all 3 clues in the current sector have been found yet | Check the **Clues Found** counter (`0 / 3` → `3 / 3`) and inspect all three clue objects (`NAV TERM`, `POWER LOG`, `ELEC PANEL` in Level 1; `SENSOR A`, `RELAY B`, `COOLANT` in Level 2) before returning to the central console. |
| **Clue count or score does not increase on re-inspection** | That clue was already logged | This is intentional—each clue can only be collected once per level to prevent duplicate scoring. |
| **Blank canvas or scripts failing to load** | Missing file or modified script path | Press **`F12`** → **Console** (and **Network**) tab to check for missing file errors, and ensure `index.html`, `style.css`, and the `js/` folder remain in their original relative locations. |

## 10. Project Structure & File Guide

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

## 11. Screenshots

> Screenshots will be added to `assets/images/` once final visual captures are taken.