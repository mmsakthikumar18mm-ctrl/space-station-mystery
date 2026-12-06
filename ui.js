/**
 * ui.js
 * Updates the HTML HUD (level, score, timer, clues, objective)
 * and draws Canvas status overlays when needed.
 */

const UI = {
    levelEl: null,
    scoreEl: null,
    timerEl: null,
    cluesEl: null,
    objectiveEl: null,

    init() {
        this.levelEl = document.getElementById("hud-level");
        this.scoreEl = document.getElementById("hud-score");
        this.timerEl = document.getElementById("hud-timer");
        this.cluesEl = document.getElementById("hud-clues");
        this.objectiveEl = document.getElementById("hud-objective");
    },

    formatTime(totalSeconds) {
        const safeSeconds = Math.max(0, Math.ceil(totalSeconds));
        const minutes = Math.floor(safeSeconds / 60);
        const seconds = safeSeconds % 60;
        return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    },

    updateHUD(state) {
        if (this.levelEl) {
            this.levelEl.textContent = `${state.levelNumber} / 2`;
        }
        if (this.scoreEl) {
            this.scoreEl.textContent = String(state.score);
        }
        if (this.timerEl) {
            this.timerEl.textContent = this.formatTime(state.timeRemaining);
            if (state.timeRemaining <= 30) {
                this.timerEl.classList.add("timer-critical");
            } else {
                this.timerEl.classList.remove("timer-critical");
            }
        }
        if (this.cluesEl) {
            this.cluesEl.textContent = `${state.cluesFound} / ${state.totalClues}`;
        }
        if (this.objectiveEl) {
            this.objectiveEl.textContent = state.objective;
        }
    },

    drawTimeExpiredOverlay(ctx, canvasWidth, canvasHeight) {
        ctx.fillStyle = "rgba(2, 6, 23, 0.78)";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 2;
        ctx.strokeRect(canvasWidth / 2 - 210, canvasHeight / 2 - 70, 420, 140);

        ctx.fillStyle = "#f87171";
        ctx.font = "bold 26px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("TIME EXPIRED — POWER LOST", canvasWidth / 2, canvasHeight / 2 - 14);

        ctx.fillStyle = "#cbd5e1";
        ctx.font = "15px system-ui, sans-serif";
        ctx.fillText("Click 'Restart Level' above to reset the mission.", canvasWidth / 2, canvasHeight / 2 + 24);
    }
};

console.log("[4/6] ui.js loaded");
