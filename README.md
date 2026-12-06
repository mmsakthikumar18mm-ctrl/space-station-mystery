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

## 3. Keyboard Controls

| Key / Control | Action |
|---|---|
| **W / A / S / D** or **Arrow Keys** | Move the engineer across the room |
| **E** | Interact with nearby terminals, panels, consoles, or crates (and close open messages) |
| **Space** | Close diagnostic message boxes or advance after completing a level |
| **Mouse Click (on Canvas)** | Focus the game screen for keyboard input |
| **Restart Level** Button | Reset the current level's timer, clues, and player position |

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

## 6. Installation & Running Instructions

No build tools, package managers, or external servers are required.

1. **Clone or download the repository:**
   ```bash
   git clone <your-repository-url>
   cd space-station-mystery
   ```
2. **Run in your browser:**
   - **Option A (Direct):** Open the `space-station-mystery` folder and double-click `index.html` to launch it in Chrome, Edge, or Firefox.
   - **Option B (VS Code Live Server):** Open the folder in VS Code, right-click `index.html`, and select **Open with Live Server**.

## 7. Technologies Used

- **HTML5** — Page structure, semantic HUD layout, and `<canvas>` element
- **CSS3** — Dark sci-fi styling, Flexbox/Grid HUD layout, responsive breakpoints, and emergency pulse animations
- **Vanilla JavaScript (ES6+)** — Modular game architecture, `requestAnimationFrame` 60fps loop, delta-time countdown, keyboard input handling, and AABB/proximity collision logic
- **HTML5 2D Canvas API** — Procedural pixel-art rendering for the space station interior, animated engineer sprite, prompts, and overlays

## Project Structure

```text
space-station-mystery/
├── index.html          # Webpage shell, HUD bars, Canvas, and script links
├── style.css           # Sci-fi theme, HUD panels, buttons, and animations
├── README.md           # Project documentation
├── .gitignore          # Files and folders ignored by Git
├── assets/
│   ├── images/         # Local images and README screenshots
│   └── sounds/         # Local sound assets
└── js/
    ├── collision.js    # Wall/obstacle overlap and proximity detection
    ├── levels.js       # Level 1 & Level 2 maps, clues, and room rendering
    ├── player.js       # Engineer sprite, animation, and movement
    ├── ui.js           # HUD updates, prompts, message boxes, and overlays
    ├── game.js         # Game loop, timer, score, clues, and level flow
    └── main.js         # Entry point, keyboard listeners, and button wiring
```

## Screenshots

> Screenshots will be added to `assets/images/` once final visual captures are taken.