/**
 * main.js
 * Entry point for Space Station Mystery.
 * Connects the HTML canvas, keyboard events, Restart button, and Continue button.
 */

function normalizeKeyName(key) {
  if (key.length === 1) {
    return key.toLowerCase();
  }
  return key;
}

function startSpaceStationGame() {
  const canvas = document.getElementById("gameCanvas");
  const restartBtn = document.getElementById("restart-btn");
  const continueBtn = document.getElementById("continue-btn");
  const levelsBtn = document.getElementById("levels-btn");
  const closeLevelsBtn = document.getElementById("close-levels-btn");

  if (!canvas) {
    console.error("Could not find #gameCanvas element.");
    return;
  }

  // Start the game automatically and focus canvas for keyboard input
  Game.init(canvas);
  canvas.focus();

  // Clicking the canvas focuses it so keyboard input always works
  canvas.addEventListener("click", () => {
    canvas.focus();
  });

  // Listen for keyboard presses (WASD, Arrow keys, E, Space)
  window.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    const key = normalizeKeyName(event.key);

    if (key === "Escape" && UI.isLevelSelectOpen()) {
      Game.closeLevelSelect();
      return;
    }

    if (UI.isLevelSelectOpen()) {
      return;
    }

    if (
      key === "ArrowUp" ||
      key === "ArrowDown" ||
      key === "ArrowLeft" ||
      key === "ArrowRight" ||
      key === " "
    ) {
      event.preventDefault();
    }

    if (!event.repeat && (key === "e" || key === " ")) {
      Game.handleActionKey(key);
    }

    Game.setKey(key, true);
  });

  window.addEventListener("keyup", (event) => {
    const key = normalizeKeyName(event.key);

    if (key === "Escape" && UI.isLevelSelectOpen()) {
      Game.closeLevelSelect();
      return;
    }

    if (UI.isLevelSelectOpen()) {
      return;
    }
    Game.setKey(key, false);
  });

  // Prevent stuck keys if the player switches browser tabs
  window.addEventListener("blur", () => {
    Game.clearKeys();
  });

  // Wire up the Restart Level button
  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      Game.restartLevel();
      restartBtn.blur();
      canvas.focus();
    });
  }

  // Wire up the Continue button (unlocks Level 2 after Level 1 completion)
  if (continueBtn) {
    continueBtn.addEventListener("click", () => {
      Game.continueToNextLevel();
      continueBtn.blur();
      canvas.focus();
    });
  }

  // Wire up the Levels button and modal close button
  if (levelsBtn) {
    levelsBtn.addEventListener("click", () => {
      Game.openLevelSelect();
      levelsBtn.blur();
    });
  }

  if (closeLevelsBtn) {
    closeLevelsBtn.addEventListener("click", () => {
      Game.closeLevelSelect();
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startSpaceStationGame);
} else {
  startSpaceStationGame();
}
