/**
 * game.js
 * Manages the main game loop, countdown timer, interaction system,
 * clue tracking, level completion, and level restarts.
 */

const Game = {
  TOTAL_LEVELS: 5,
  STORAGE_KEY: "space_station_mystery_progress_v1",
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
    totalSwitches: 0,
    activatedSwitches: new Set(),
    usesOxygen: false,
    oxygen: 100,
    usesEnergy: false,
    energy: 100,
    laserHitCooldown: 0,
    stepSoundCooldown: 0,
    gameOverReason: "",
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
    if (typeof GameAudio !== "undefined") {
      GameAudio.init();
    }
    this.loadLevel(1, false);
    UI.toggleMainMenu(true);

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
    this.state.totalSwitches = SpaceLevel.obstacles.filter((o) => o.isSwitch).length;
    this.state.activatedSwitches = new Set();
    this.state.usesOxygen = SpaceLevel.usesOxygen;
    this.state.oxygen = 100;
    this.state.usesEnergy = SpaceLevel.usesEnergy;
    this.state.energy = 100;
    this.state.laserHitCooldown = 0;
    this.state.gameOverReason = "";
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

    const nextLevel = this.state.levelNumber + 1;
    const nextMeta = this.getLevelsMeta().find((m) => m.levelNumber === nextLevel);
    if (nextMeta && nextMeta.playable) {
      this.loadLevel(nextLevel, true);
    } else {
      this.loadLevel(1, false);
    }
  },

  getProgression() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          unlockedLevel: Math.max(1, Math.min(this.TOTAL_LEVELS, Number(parsed.unlockedLevel) || 1)),
          bestScores: parsed.bestScores && typeof parsed.bestScores === "object" ? parsed.bestScores : {}
        };
      }
    } catch (err) {
      console.warn("Could not read saved progression:", err);
    }
    return { unlockedLevel: 1, bestScores: {} };
  },

  saveProgression(progression) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(progression));
    } catch (err) {
      console.warn("Could not save progression:", err);
    }
  },

  recordLevelCompletion(levelNumber, score) {
    const prog = this.getProgression();
    if (levelNumber >= prog.unlockedLevel && levelNumber < this.TOTAL_LEVELS) {
      prog.unlockedLevel = levelNumber + 1;
    }
    const prevBest = Number(prog.bestScores[levelNumber]) || 0;
    if (score > prevBest) {
      prog.bestScores[levelNumber] = score;
    }
    this.saveProgression(prog);
  },

  getLevelsMeta() {
    return [
      { levelNumber: 1, title: "First Mystery", summary: "Find 3 clues in the Control Room and inspect MAIN CORE.", playable: true },
      { levelNumber: 2, title: "Power Grid Failure", summary: "Investigate the Reactor Corridor and restore power.", playable: true },
      { levelNumber: 3, title: "Oxygen Crisis", summary: "Manage oxygen, find leaking pipes and repair valves.", playable: true },
      { levelNumber: 4, title: "Security Lockdown", summary: "Collect keycards, unlock doors and avoid laser hazards.", playable: true },
      { levelNumber: 5, title: "Final Core Meltdown", summary: "Repair the reactor using multiple objectives and limited energy.", playable: true }
    ];
  },

  openLevelSelect() {
    this.clearKeys();
    UI.renderLevelSelect(
      this.getLevelsMeta(),
      this.getProgression(),
      this.state.levelNumber,
      (levelNum) => this.selectLevel(levelNum)
    );
    UI.toggleLevelSelect(true);
  },

  closeLevelSelect() {
    UI.toggleLevelSelect(false);
    if (this.canvas) {
      this.canvas.focus();
    }
  },

  selectLevel(levelNumber) {
    const prog = this.getProgression();
    const meta = this.getLevelsMeta().find((m) => m.levelNumber === levelNumber);
    if (!meta || !meta.playable || levelNumber > prog.unlockedLevel) {
      return;
    }
    this.closeLevelSelect();
    UI.toggleMainMenu(false);
    this.loadLevel(levelNumber, false);
  },

  startFromMenu() {
    const prog = this.getProgression();
    const targetLevel = Math.max(1, Math.min(this.TOTAL_LEVELS, prog.unlockedLevel || 1));
    UI.toggleMainMenu(false);
    this.loadLevel(targetLevel, false);
    if (this.canvas) {
      this.canvas.focus();
    }
  },

  resetProgress() {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
    } catch (err) {
      console.warn("Could not reset progression:", err);
    }
    this.loadLevel(1, false);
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
        if (this.state.usesEnergy && this.state.energy < SpaceLevel.energyCostPerAction) {
          this.state.activeMessage = {
            title: "LOW ENERGY",
            text: `Need ${SpaceLevel.energyCostPerAction}% Energy to stabilize ${obj.label}. Recharge at an ENERGY CELL!`,
            accentColor: "#eab308"
          };
          this.clearKeys();
          return;
        }
        if (this.state.usesEnergy) {
          this.state.energy = Math.max(0, this.state.energy - SpaceLevel.energyCostPerAction);
        }
        this.state.discoveredClues.add(obj.id);
        this.state.cluesFound = this.state.discoveredClues.size;
        this.state.score += 100;

        // Unlock matching security door when a keycard is collected
        if (obj.isKeycard && obj.keycardColor) {
          SpaceLevel.obstacles = SpaceLevel.obstacles.filter(
            (item) => !(item.isDoor && item.doorColor === obj.keycardColor)
          );
          if (typeof GameAudio !== "undefined") GameAudio.playDoor();
        } else if (typeof GameAudio !== "undefined") {
          GameAudio.playClue();
        }

        if (this.state.cluesFound >= this.state.totalClues && this.state.activatedSwitches.size >= this.state.totalSwitches) {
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

    // Case 1b: Power switch nodes (Level 2)
    if (obj.isSwitch) {
      if (!this.state.activatedSwitches.has(obj.id)) {
        this.state.activatedSwitches.add(obj.id);
        this.state.score += 50;
        if (typeof GameAudio !== "undefined") GameAudio.playSwitch();

        if (this.state.cluesFound >= this.state.totalClues && this.state.activatedSwitches.size >= this.state.totalSwitches) {
          this.state.objective = SpaceLevel.readyObjective;
        }

        this.state.activeMessage = {
          title: `POWER SWITCH ON (${this.state.activatedSwitches.size} / ${this.state.totalSwitches})`,
          text: obj.switchText,
          accentColor: "#22c55e"
        };
        this.clearKeys();
        UI.updateHUD(this.state);
      } else {
        this.state.activeMessage = {
          title: `${obj.label} — ALREADY ON`,
          text: `${obj.label} power bus is already active.`,
          accentColor: "#38bdf8"
        };
        this.clearKeys();
      }
      return;
    }

    // Case 1c: O2 Refill Stations (Level 3)
    if (obj.isO2Station) {
      this.state.oxygen = 100;
      if (typeof GameAudio !== "undefined") GameAudio.playRefill();
      this.state.activeMessage = {
        title: "OXYGEN RESTORED (100%)",
        text: "Suit oxygen reserves refilled from station O2 tank.",
        accentColor: "#06b6d4"
      };
      this.clearKeys();
      UI.updateHUD(this.state);
      return;
    }

    // Case 1d: Energy Cells (Level 5)
    if (obj.isEnergyCell) {
      this.state.energy = 100;
      if (typeof GameAudio !== "undefined") GameAudio.playRefill();
      this.state.activeMessage = {
        title: "ENERGY RESTORED (100%)",
        text: "Suit repair tool recharged from station Energy Cell.",
        accentColor: "#eab308"
      };
      this.clearKeys();
      UI.updateHUD(this.state);
      return;
    }

    // Case 2: Final objective console (MAIN CORE in Level 1, REACTOR in Level 2)
    if (obj.isFinalObjective) {
      const missingClues = this.state.cluesFound < this.state.totalClues;
      const missingSwitches = this.state.activatedSwitches.size < this.state.totalSwitches;
      if (missingClues || missingSwitches) {
        const statusParts = [`${this.state.cluesFound}/${this.state.totalClues} clues`];
        if (this.state.totalSwitches > 0) {
          statusParts.push(`${this.state.activatedSwitches.size}/${this.state.totalSwitches} switches`);
        }
        this.state.activeMessage = {
          title: `${obj.label} — LOCKED`,
          text: `${obj.lockedText} (${statusParts.join(", ")})`,
          accentColor: "#f59e0b"
        };
        this.clearKeys();
      } else {
        if (this.state.usesEnergy && this.state.energy < SpaceLevel.energyCostPerAction) {
          this.state.activeMessage = {
            title: "LOW ENERGY",
            text: `Need ${SpaceLevel.energyCostPerAction}% Energy for ${obj.label}. Recharge at an ENERGY CELL!`,
            accentColor: "#eab308"
          };
          this.clearKeys();
          return;
        }
        if (this.state.usesEnergy) {
          this.state.energy = Math.max(0, this.state.energy - SpaceLevel.energyCostPerAction);
        }
        this.state.score += 200;
        this.state.isLevelComplete = true;
        this.state.activeMessage = null;
        this.clearKeys();
        this.recordLevelCompletion(this.state.levelNumber, this.state.score);
        if (typeof GameAudio !== "undefined") {
          if (this.state.levelNumber >= this.TOTAL_LEVELS) {
            GameAudio.playMissionVictory();
          } else {
            GameAudio.playLevelComplete();
          }
        }
        UI.updateHUD(this.state);

        const nextLevel = this.state.levelNumber + 1;
        const nextMeta = this.getLevelsMeta().find((m) => m.levelNumber === nextLevel);
        const nextLabel = nextMeta && nextMeta.playable
          ? `Continue to Level ${nextLevel}`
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

    if (
      this.state.isGameOver ||
      this.state.isLevelComplete ||
      UI.isLevelSelectOpen() ||
      UI.isMainMenuOpen() ||
      UI.isSettingsOpen() ||
      UI.isHowToOpen()
    ) {
      return;
    }

    // Decrease the countdown timer
    this.state.timeRemaining -= deltaTime;
    if (this.state.timeRemaining <= 0) {
      this.state.timeRemaining = 0;
      this.state.isGameOver = true;
      this.state.gameOverReason = "TIME EXPIRED — POWER LOST";
      this.state.activeMessage = null;
      this.clearKeys();
      if (typeof GameAudio !== "undefined") GameAudio.playGameOver();
      UI.updateHUD(this.state);
      return;
    }

    // Drain oxygen in Level 3 while actively playing
    if (this.state.usesOxygen && !this.state.activeMessage) {
      this.state.oxygen -= SpaceLevel.oxygenDrainRate * deltaTime;
      if (this.state.oxygen <= 0) {
        this.state.oxygen = 0;
        this.state.isGameOver = true;
        this.state.gameOverReason = "OXYGEN DEPLETED — LIFE SUPPORT FAILED";
        this.state.activeMessage = null;
        this.clearKeys();
        if (typeof GameAudio !== "undefined") GameAudio.playGameOver();
        UI.updateHUD(this.state);
        return;
      }
    }

    // Pause movement while reading an on-screen diagnostic message
    if (!this.state.activeMessage) {
      Player.update(deltaTime, this.state.keys, SpaceLevel.obstacles);

      if (this.state.stepSoundCooldown > 0) {
        this.state.stepSoundCooldown = Math.max(0, this.state.stepSoundCooldown - deltaTime);
      }
      if (Player.isMoving && this.state.stepSoundCooldown <= 0) {
        if (typeof GameAudio !== "undefined") GameAudio.playStep();
        this.state.stepSoundCooldown = 0.28;
      }

      if (this.state.laserHitCooldown > 0) {
        this.state.laserHitCooldown = Math.max(0, this.state.laserHitCooldown - deltaTime);
      }

      // Check active laser hazards
      if (this.state.laserHitCooldown <= 0 && SpaceLevel.lasers.length > 0) {
        for (const laser of SpaceLevel.lasers) {
          const cycle = (this.state.elapsedSeconds + laser.phase) % laser.period;
          const isActive = cycle < laser.activeDuration;
          if (isActive && Collision.rectsOverlap(Player, laser)) {
            this.state.laserHitCooldown = 1.0;
            if (typeof GameAudio !== "undefined") GameAudio.playLaserHit();
            this.state.timeRemaining = Math.max(0, this.state.timeRemaining - 5);
            this.state.score = Math.max(0, this.state.score - 25);

            // Knock back player away from laser center
            const playerCenterY = Player.y + Player.height / 2;
            const laserCenterY = laser.y + laser.height / 2;
            const knockY = playerCenterY < laserCenterY ? -28 : 28;
            const testBox = { x: Player.x, y: Player.y + knockY, width: Player.width, height: Player.height };
            if (!Collision.hitsObstacle(testBox, SpaceLevel.obstacles)) {
              Player.y += knockY;
            }
            break;
          }
        }
      }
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
      this.state.discoveredClues,
      this.state.activatedSwitches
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
      UI.drawTimeExpiredOverlay(this.ctx, width, height, this.state.gameOverReason);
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
