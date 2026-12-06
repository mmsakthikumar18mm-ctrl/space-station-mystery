# Space Station Mystery

A beginner-friendly 2D HTML5 Canvas adventure game where you play as a space station engineer racing against time to investigate clues, solve electrical puzzles, and find the source of a critical station malfunction.

## Game Description

Emergency alarms are blaring across the orbital station. Lights are flickering, key terminals are offline, and power levels are dropping fast. Explore the station across two playable levels, inspect terminals and panels, gather clues, and stop the malfunction before the timer runs out.

## Features

- Two playable levels (**Level 1: Find the Malfunction** and **Level 2: System Failure**)
- 2D pixel-art sci-fi environment rendered on HTML5 Canvas
- Smooth keyboard movement (`WASD` / `Arrow` keys) and wall/object collision detection
- Interactive computer terminals, electrical panels, and ordered switch puzzles
- Energy resource management in Level 2
- Sci-fi HUD with live score, countdown timer, clue counter, objectives, and level restart
- Built with pure **HTML5**, **CSS3**, **Vanilla JavaScript**, and **HTML5 Canvas** (no external frameworks or paid assets)

## Controls

| Key / Button | Action |
|---|---|
| **Arrow Keys** or **W / A / S / D** | Move the engineer |
| **E** | Interact with terminals, panels, and switches |
| **Space** | Continue / confirm dialogue or menu prompts |
| **Restart Button** | Restart the current level |

## Project Structure

```text
space-station-mystery/
├── index.html          # Main webpage and HTML5 Canvas container
├── style.css           # Dark space-themed page and canvas styling
├── README.md           # Project overview, controls, and setup guide
├── .gitignore          # Files and folders ignored by Git
├── assets/
│   ├── images/         # Local images and README screenshots
│   └── sounds/         # Local sound assets
└── js/
    ├── main.js         # Entry point that initializes the canvas and inputs
    ├── game.js         # Game loop, game states, timer, and score (upcoming)
    ├── player.js       # Player character movement and rendering (upcoming)
    ├── levels.js       # Station rooms, walls, switches, and clues (upcoming)
    ├── collision.js    # Collision and interaction proximity helpers (upcoming)
    └── ui.js           # HUD updates, menus, and dialogue screens (upcoming)
```

## Installation & How to Run

1. Clone or download this repository:
   ```bash
   git clone <your-repository-url>
   cd space-station-mystery
   ```
2. Open `index.html` directly in your desktop browser (**Chrome**, **Edge**, or **Firefox**), **or** right-click `index.html` in VS Code and select **Open with Live Server**.

## Screenshots

> Screenshots will be added to `assets/images/` once the playable levels and HUD are completed.
## Game Controls

- Arrow Keys: Move the player
- E: Interact with terminals
- Space: Continue gameplay
- Restart: Restart the current level

## Game Features

- Two playable levels
- Countdown timer
- Interactive terminals
- Collision detection
- Level progression
- Restart functionality