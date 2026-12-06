/**
 * game.js
 * Manages the main game loop, countdown timer, interaction system,
 * clue tracking, level completion, and level restarts.
 */

const Game = {
  canvas: null,
  ctx: null,
  lastTimestamp: 0,

  state: {
    levelNumber: 1,
    score: 0,
    levelStartScore: 0,
    timeRemaining: 120,
    cluesFound: 0,
    totalClues: 3,
    objective: "",
    isGameOver: false,
    isLevelComplete: false,
    elapsedSeconds: 0,
    keys: {},
    discoveredClues: new Set(),
    nearbyInteractable: null,
    activeMessage: null
  },

  init(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");

    if (!this.ctx) {
      console.error("Could not get 2D context from #gameCanvas.");
      return;
    }

    UI.init();
    this.loadLevel(1, false);

    // Start the 60fps animation/game loop
    this.lastTimestamp = performance.now();
    requestAnimationFrame((timestamp) => this.loop(timestamp));
  },

  loadLevel(levelNumber, keepScore = false) {
    SpaceLevel.load(levelNumber);

    if (!keepScore) {
      this.state.score = 0;
    }
    this.state.levelStartScore = this.state.score;
    this.state.levelNumber = SpaceLevel.levelNumber;
    this.state.timeRemaining = SpaceLevel.startTimeSeconds;
    this.state.cluesFound = 0;
    this.state.totalClues = SpaceLevel.totalClues;
    this.state.objective = SpaceLevel.objective;
    this.state.isGameOver = false;
    this.state.isLevelComplete = false;
    this.state.keys = {};
    this.state.discoveredClues = new Set();
    this.state.nearbyInteractable = null;
    this.state.activeMessage = null;

    Player.reset(SpaceLevel.playerStart);
    UI.setContinueButton(false);
    UI.updateHUD(this.state);
  },

  restartLevel() {
    this.state.score = this.state.levelStartScore;
    this.loadLevel(this.state.levelNumber, true);
  },

  continueToNextLevel() {
    if (!this.state.isLevelComplete) {
      return;
    }

    if (this.state.levelNumber === 1) {
      this.loadLevel(2, true);
    } else {
      this.loadLevel(1, false);
    }
  },

  setKey(key, isPressed) {
    this.state.keys[key] = isPressed;
  },

  clearKeys() {
    this.state.keys = {};
  },

  handleActionKey(key) {
    if (this.state.isGameOver) {
      return;
    }

    if (this.state.isLevelComplete) {
      if (key === " ") {
        this.continueToNextLevel();
      }
      return;
    }

    // Close an open message box on Space or E
    if (this.state.activeMessage) {
      if (key === " " || key === "e") {
        this.state.activeMessage = null;
      }
      return;
    }

    // Interact with the nearest station terminal or panel when E is pressed
    if (key === "e") {
      this.tryInteract();
    }
  },

  tryInteract() {
    const obj = Collision.findNearestInteractable(Player, SpaceLevel.obstacles);
    this.state.nearbyInteractable = obj;

    if (!obj) {
      return;
    }

    // Case 1: Clue objects (NAV TERM, POWER LOG, ELEC PANEL, etc.)
    if (obj.isClue) {
      if (!this.state.discoveredClues.has(obj.id)) {
        this.state.discoveredClues.add(obj.id);
        this.state.cluesFound = this.state.discoveredClues.size;
        this.state.score += 100;

        if (this.state.cluesFound >= this.state.totalClues) {
          this.state.objective = SpaceLevel.readyObjective;
        }

        this.state.activeMessage = {
          title: `CLUE DISCOVERED (${this.state.cluesFound} / ${this.state.totalClues})`,
          text: obj.clueText,
          accentColor: "#22c55e"
        };
        this.clearKeys();
        UI.updateHUD(this.state);
      } else {
        this.state.activeMessage = {
          title: `${obj.label} — ALREADY LOGGED`,
          text: obj.repeatText,
          accentColor: "#38bdf8"
        };
        this.clearKeys();
      }
      return;
    }

    // Case 2: Final objective console (MAIN CORE in Level 1, REACTOR in Level 2)
    if (obj.isFinalObjective) {
      if (this.state.cluesFound < this.state.totalClues) {
        this.state.activeMessage = {
          title: `${obj.label} — LOCKED`,
          text: `${obj.lockedText} (${this.state.cluesFound}/${this.state.totalClues} clues found)`,
          accentColor: "#f59e0b"
        };
        this.clearKeys();
      } else {
        this.state.score += 200;
        this.state.isLevelComplete = true;
        this.state.activeMessage = null;
        this.clearKeys();
        UI.updateHUD(this.state);

        const nextLabel = this.state.levelNumber === 1
          ? "Continue to Level 2"
          : "Play Again (Level 1)";
        UI.setContinueButton(true, nextLabel);
      }
      return;
    }

    // Case 3: Non-clue informational object (SUPPLY, CELL BAY)
    this.state.activeMessage = {
      title: obj.label,
      text: obj.infoText,
      accentColor: "#94a3b8"
    };
    this.clearKeys();
  },

  update(deltaTime) {
    this.state.elapsedSeconds += deltaTime;

    if (this.state.isGameOver || this.state.isLevelComplete) {
      return;
    }

    // Decrease the countdown timer
    this.state.timeRemaining -= deltaTime;
    if (this.state.timeRemaining <= 0) {
      this.state.timeRemaining = 0;
      this.state.isGameOver = true;
      this.state.activeMessage = null;
      this.clearKeys();
      UI.updateHUD(this.state);
      return;
    }

    // Pause movement while reading an on-screen diagnostic message
    if (!this.state.activeMessage) {
      Player.update(deltaTime, this.state.keys, SpaceLevel.obstacles);
    }

    // Check which interactive object is closest to the player
    this.state.nearbyInteractable = Collision.findNearestInteractable(
      Player,
      SpaceLevel.obstacles
    );

    // Keep the HUD synced with the latest timer and score
    UI.updateHUD(this.state);
  },

  draw() {
    const { width, height } = this.canvas;
    this.ctx.clearRect(0, 0, width, height);

    // Draw the space station room (highlighting any nearby interactive object)
    SpaceLevel.draw(
      this.ctx,
      width,
      height,
      this.state.elapsedSeconds,
      this.state.nearbyInteractable,
      this.state.discoveredClues
    );

    // Draw the engineer player
    Player.draw(this.ctx);

    // Show "Press E to inspect ..." prompt when near an object
    if (
      this.state.nearbyInteractable &&
      !this.state.activeMessage &&
      !this.state.isGameOver &&
      !this.state.isLevelComplete
    ) {
      UI.drawInteractPrompt(this.ctx, this.state.nearbyInteractable, width);
    }

    // Show the active dialogue/clue box if open
    if (this.state.activeMessage && !this.state.isGameOver && !this.state.isLevelComplete) {
      UI.drawMessageBox(this.ctx, this.state.activeMessage, width, height);
    }

    // Show Level Complete or Time Expired overlay
    if (this.state.isLevelComplete) {
      UI.drawLevelCompleteOverlay(this.ctx, this.state, width, height);
    } else if (this.state.isGameOver) {
      UI.drawTimeExpiredOverlay(this.ctx, width, height);
    }
  },

  loop(timestamp) {
    // Calculate seconds passed since last frame (clamped between 0s and 0.1s for safety)
    const deltaTime = Math.max(0, Math.min((timestamp - this.lastTimestamp) / 1000, 0.1));
    this.lastTimestamp = timestamp;

    this.update(deltaTime);
    this.draw();

    requestAnimationFrame((nextTimestamp) => this.loop(nextTimestamp));
  }
};
