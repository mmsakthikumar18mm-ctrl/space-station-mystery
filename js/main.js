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

console.log("[6/6] main.js loaded");

function startSpaceStationGame() {
  const canvas = document.getElementById("gameCanvas");
  const restartBtn = document.getElementById("restart-btn");
  const continueBtn = document.getElementById("continue-btn");

  console.log(
    "[main.js] startSpaceStationGame -> canvas:",
    !!canvas,
    "| restartBtn:",
    !!restartBtn,
    "| continueBtn:",
    !!continueBtn
  );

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
    const key = normalizeKeyName(event.key);

    if (
      key === "ArrowUp" ||
      key === "ArrowDown" ||
      key === "ArrowLeft" ||
      key === "ArrowRight" ||
      key === " "
    ) {
      event.preventDefault();
    }

    if (!event.repeat) {
      console.log("[Keyboard] keydown registered:", key);
      if (key === "e" || key === " ") {
        Game.handleActionKey(key);
      }
    }

    Game.setKey(key, true);
  });

  window.addEventListener("keyup", (event) => {
    const key = normalizeKeyName(event.key);
    Game.setKey(key, false);
  });

  // Prevent stuck keys if the player switches browser tabs
  window.addEventListener("blur", () => {
    Game.clearKeys();
  });

  // Wire up the Restart Level button
  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      console.log("[Button] Restart Level clicked");
      Game.restartLevel();
      restartBtn.blur();
      canvas.focus();
    });
  }

  // Wire up the Continue button (unlocks Level 2 after Level 1 completion)
  if (continueBtn) {
    continueBtn.addEventListener("click", () => {
      console.log("[Button] Continue clicked");
      Game.continueToNextLevel();
      continueBtn.blur();
      canvas.focus();
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startSpaceStationGame);
} else {
  startSpaceStationGame();
}
