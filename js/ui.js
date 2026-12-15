/**
 * ui.js
 * Updates the HTML HUD, manages the Continue button overlay,
 * and draws prompts, clue message boxes, and level status screens on Canvas.
 */

const UI = {
  levelEl: null,
  scoreEl: null,
  timerEl: null,
  cluesEl: null,
  objectiveEl: null,
  completeActionsEl: null,
  continueBtnEl: null,
  levelModalEl: null,
  levelGridEl: null,
  mainMenuEl: null,
  settingsModalEl: null,
  howtoModalEl: null,
  hudStatsEl: null,
  hudObjectiveEl: null,
  controlsBarEl: null,
  restartBtnEl: null,
  resourceCardEl: null,
  resourceLabelEl: null,
  resourceValueEl: null,
  lastRendered: null,

  init() {
    this.levelEl = document.getElementById("hud-level");
    this.scoreEl = document.getElementById("hud-score");
    this.timerEl = document.getElementById("hud-timer");
    this.cluesEl = document.getElementById("hud-clues");
    this.objectiveEl = document.getElementById("hud-objective");
    this.completeActionsEl = document.getElementById("level-complete-actions");
    this.continueBtnEl = document.getElementById("continue-btn");
    this.levelModalEl = document.getElementById("level-select-modal");
    this.levelGridEl = document.getElementById("level-select-grid");
    this.mainMenuEl = document.getElementById("main-menu-overlay");
    this.settingsModalEl = document.getElementById("settings-modal");
    this.howtoModalEl = document.getElementById("howto-modal");
    this.hudStatsEl = document.querySelector(".hud-stats");
    this.hudObjectiveEl = document.querySelector(".hud-objective");
    this.controlsBarEl = document.querySelector(".controls-bar");
    this.restartBtnEl = document.getElementById("restart-btn");
    this.resourceCardEl = document.getElementById("hud-resource-card");
    this.resourceLabelEl = document.getElementById("hud-resource-label");
    this.resourceValueEl = document.getElementById("hud-resource-value");
    this.lastRendered = {
      level: "",
      score: "",
      timer: "",
      timerCritical: null,
      clues: "",
      objective: ""
    };
  },

  formatTime(totalSeconds) {
    const safeSeconds = Math.max(0, Math.ceil(totalSeconds));
    const minutes = Math.floor(safeSeconds / 60);
    const seconds = safeSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  },

  updateHUD(state) {
    const totalLevels = typeof Game !== "undefined" ? Game.TOTAL_LEVELS : 5;
    const levelText = `${state.levelNumber} / ${totalLevels}`;
    const scoreText = String(state.score);
    const timerText = this.formatTime(state.timeRemaining);
    const isCritical = state.timeRemaining <= 30;
    const cluesText = `${state.cluesFound} / ${state.totalClues}`;
    const objectiveText = state.objective;

    if (this.levelEl && this.lastRendered.level !== levelText) {
      this.levelEl.textContent = levelText;
      this.lastRendered.level = levelText;
    }
    if (this.scoreEl && this.lastRendered.score !== scoreText) {
      this.scoreEl.textContent = scoreText;
      this.lastRendered.score = scoreText;
    }
    if (this.timerEl) {
      if (this.lastRendered.timer !== timerText) {
        this.timerEl.textContent = timerText;
        this.lastRendered.timer = timerText;
      }
      if (this.lastRendered.timerCritical !== isCritical) {
        this.timerEl.classList.toggle("timer-critical", isCritical);
        this.lastRendered.timerCritical = isCritical;
      }
    }
    if (this.cluesEl && this.lastRendered.clues !== cluesText) {
      this.cluesEl.textContent = cluesText;
      this.lastRendered.clues = cluesText;
    }
    if (this.objectiveEl && this.lastRendered.objective !== objectiveText) {
      this.objectiveEl.textContent = objectiveText;
      this.lastRendered.objective = objectiveText;
    }

    if (this.resourceCardEl && this.resourceLabelEl && this.resourceValueEl) {
      if (state.usesOxygen) {
        this.resourceCardEl.hidden = false;
        this.resourceLabelEl.textContent = "Oxygen";
        this.resourceValueEl.textContent = `${Math.ceil(state.oxygen)}%`;
        this.resourceValueEl.classList.toggle("timer-critical", state.oxygen <= 25);
      } else if (state.usesEnergy) {
        this.resourceCardEl.hidden = false;
        this.resourceLabelEl.textContent = "Energy";
        this.resourceValueEl.textContent = `${Math.ceil(state.energy)}%`;
        this.resourceValueEl.classList.toggle("timer-critical", state.energy < 30);
      } else if (state.totalSwitches > 0) {
        this.resourceCardEl.hidden = false;
        this.resourceLabelEl.textContent = "Switches";
        this.resourceValueEl.textContent = `${state.activatedSwitches.size} / ${state.totalSwitches}`;
        this.resourceValueEl.classList.remove("timer-critical");
      } else {
        this.resourceCardEl.hidden = true;
        this.resourceValueEl.classList.remove("timer-critical");
      }
    }
  },

  setContinueButton(visible, label = "Continue to Level 2") {
    if (!this.completeActionsEl) {
      return;
    }
    this.completeActionsEl.hidden = !visible;
    if (this.continueBtnEl) {
      this.continueBtnEl.textContent = label;
    }
  },

  isLevelSelectOpen() {
    return Boolean(this.levelModalEl && !this.levelModalEl.hidden);
  },

  toggleLevelSelect(visible) {
    if (!this.levelModalEl) {
      return;
    }
    this.levelModalEl.hidden = !visible;
  },

  isMainMenuOpen() {
    return Boolean(this.mainMenuEl && !this.mainMenuEl.hidden);
  },

  toggleMainMenu(visible) {
    if (this.mainMenuEl) {
      this.mainMenuEl.hidden = !visible;
    }
    if (this.hudStatsEl) this.hudStatsEl.hidden = visible;
    if (this.hudObjectiveEl) this.hudObjectiveEl.hidden = visible;
    if (this.controlsBarEl) this.controlsBarEl.hidden = visible;
    if (this.restartBtnEl) this.restartBtnEl.hidden = visible;
  },

  isSettingsOpen() {
    return Boolean(this.settingsModalEl && !this.settingsModalEl.hidden);
  },

  toggleSettings(visible) {
    if (this.settingsModalEl) {
      this.settingsModalEl.hidden = !visible;
    }
  },

  isHowToOpen() {
    return Boolean(this.howtoModalEl && !this.howtoModalEl.hidden);
  },

  toggleHowTo(visible) {
    if (this.howtoModalEl) {
      this.howtoModalEl.hidden = !visible;
    }
  },

  renderLevelSelect(levelsMeta, progression, currentLevel, onSelect) {
    if (!this.levelGridEl) {
      return;
    }
    this.levelGridEl.innerHTML = "";

    for (const meta of levelsMeta) {
      const isUnlocked = meta.levelNumber <= progression.unlockedLevel && meta.playable;
      const bestScore = progression.bestScores[meta.levelNumber] || 0;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "level-card";
      if (meta.levelNumber === currentLevel) {
        card.classList.add("is-current");
      }
      card.disabled = !isUnlocked;

      const statusText = !meta.playable
        ? "Coming Soon"
        : isUnlocked
          ? (meta.levelNumber < progression.unlockedLevel ? "Cleared" : "Unlocked")
          : "Locked";

      card.innerHTML = `
        <div class="level-card-top">
          <span>Level ${meta.levelNumber}</span>
          <span class="level-card-status">${statusText}</span>
        </div>
        <div class="level-card-name">${meta.title}</div>
        <div class="level-card-desc">${meta.summary}</div>
        <div class="level-card-score">Best Score: ${bestScore}</div>
      `;

      if (isUnlocked) {
        card.addEventListener("click", () => onSelect(meta.levelNumber));
      }
      this.levelGridEl.appendChild(card);
    }
  },

  drawInteractPrompt(ctx, obj, canvasWidth) {
    const text = `Press E to inspect ${obj.label}`;
    ctx.font = "bold 13px system-ui, sans-serif";
    const textWidth = ctx.measureText(text).width;
    const boxW = textWidth + 24;
    const boxH = 26;

    let boxX = obj.x + obj.width / 2 - boxW / 2;
    boxX = Math.max(12, Math.min(boxX, canvasWidth - boxW - 12));
    const boxY = Math.max(58, obj.y - 32);

    ctx.fillStyle = "rgba(4, 10, 26, 0.94)";
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    ctx.fillStyle = "#fef08a";
    ctx.textAlign = "center";
    ctx.fillText(text, boxX + boxW / 2, boxY + 17);
  },

  drawMessageBox(ctx, messageData, canvasWidth, canvasHeight) {
    const boxX = 36;
    const boxW = canvasWidth - 72;
    const boxH = 124;
    const boxY = canvasHeight - boxH - 16;
    const accent = messageData.accentColor || "#38bdf8";

    // Dark sci-fi panel background
    ctx.fillStyle = "rgba(6, 12, 28, 0.96)";
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    // Subtle header divider line
    ctx.fillStyle = "rgba(148, 163, 184, 0.2)";
    ctx.fillRect(boxX + 16, boxY + 32, boxW - 32, 1);

    // Header badge
    ctx.fillStyle = accent;
    ctx.font = "bold 13px monospace";
    ctx.textAlign = "left";
    ctx.fillText(messageData.title, boxX + 16, boxY + 23);

    // Wrapped message lines
    ctx.fillStyle = "#f1f5f9";
    ctx.font = "15px system-ui, sans-serif";
    const lines = this.wrapText(ctx, messageData.text, boxW - 32);
    lines.slice(0, 3).forEach((line, index) => {
      ctx.fillText(line, boxX + 16, boxY + 54 + index * 20);
    });

    // Dismiss hint
    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("Press SPACE or E to close", boxX + boxW - 16, boxY + boxH - 12);
  },

  wrapText(ctx, text, maxWidth) {
    const words = text.split(" ");
    const lines = [];
    let currentLine = "";

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) {
      lines.push(currentLine);
    }
    return lines;
  },

  drawLevelCompleteOverlay(ctx, state, canvasWidth, canvasHeight) {
    ctx.fillStyle = "rgba(2, 6, 23, 0.84)";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    const cardW = 560;
    const cardH = 266;
    const cardX = (canvasWidth - cardW) / 2;
    const cardY = (canvasHeight - cardH) / 2 - 8;

    ctx.fillStyle = "rgba(10, 18, 38, 0.97)";
    ctx.fillRect(cardX, cardY, cardW, cardH);
    ctx.strokeStyle = "#22c55e";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(cardX, cardY, cardW, cardH);

    ctx.fillStyle = "#4ade80";
    ctx.font = "bold 26px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(SpaceLevel.completionTitle, canvasWidth / 2, cardY + 50);

    ctx.fillStyle = "#f1f5f9";
    ctx.font = "15px system-ui, sans-serif";
    const summaryLines = this.wrapText(ctx, SpaceLevel.completionSummary, cardW - 48);
    summaryLines.slice(0, 2).forEach((line, index) => {
      ctx.fillText(line, canvasWidth / 2, cardY + 86 + index * 20);
    });

    ctx.fillStyle = "#7dd3fc";
    ctx.font = "bold 16px system-ui, sans-serif";
    ctx.fillText(
      `Score: ${state.score}   |   Time Remaining: ${this.formatTime(state.timeRemaining)}`,
      canvasWidth / 2,
      cardY + 134
    );

    ctx.fillStyle = "#94a3b8";
    ctx.font = "13px system-ui, sans-serif";
    const hintText = state.levelNumber === 1
      ? "Click 'Continue to Level 2' below (or press SPACE)"
      : "Click 'Play Again (Level 1)' below (or press SPACE)";
    ctx.fillText(hintText, canvasWidth / 2, cardY + 166);
  },

  drawTimeExpiredOverlay(ctx, canvasWidth, canvasHeight, reason = "TIME EXPIRED — POWER LOST") {
    ctx.fillStyle = "rgba(2, 6, 23, 0.84)";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    const cardW = 480;
    const cardH = 164;
    const cardX = (canvasWidth - cardW) / 2;
    const cardY = (canvasHeight - cardH) / 2;

    ctx.fillStyle = "rgba(18, 10, 24, 0.97)";
    ctx.fillRect(cardX, cardY, cardW, cardH);
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(cardX, cardY, cardW, cardH);

    ctx.fillStyle = "#f87171";
    ctx.font = "bold 24px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(reason || "TIME EXPIRED — POWER LOST", canvasWidth / 2, cardY + 60);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "15px system-ui, sans-serif";
    ctx.fillText("Station power failed before the malfunction was resolved.", canvasWidth / 2, cardY + 96);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "13px system-ui, sans-serif";
    ctx.fillText("Click 'Restart Level' above to reset the mission.", canvasWidth / 2, cardY + 128);
  }
};
