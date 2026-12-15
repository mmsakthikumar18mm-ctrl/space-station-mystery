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
  const muteBtn = document.getElementById("mute-btn");
  const menuBtn = document.getElementById("menu-btn");
  const menuPlayBtn = document.getElementById("menu-play-btn");
  const menuLevelsBtn = document.getElementById("menu-levels-btn");
  const menuSettingsBtn = document.getElementById("menu-settings-btn");
  const menuHowtoBtn = document.getElementById("menu-howto-btn");
  const closeSettingsBtn = document.getElementById("close-settings-btn");
  const settingsMuteBtn = document.getElementById("settings-mute-btn");
  const settingsResetBtn = document.getElementById("settings-reset-btn");
  const closeHowtoBtn = document.getElementById("close-howto-btn");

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

  // Unlock Web Audio on first user interaction (no autoplay before interaction)
  const unlockAudioOnce = () => {
    if (typeof GameAudio !== "undefined") {
      GameAudio.unlock();
    }
  };
  window.addEventListener("keydown", unlockAudioOnce, { once: true });
  window.addEventListener("pointerdown", unlockAudioOnce, { once: true });

  // Listen for keyboard presses (WASD, Arrow keys, E, Space)
  window.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    const key = normalizeKeyName(event.key);

    if (key === "Escape") {
      if (UI.isLevelSelectOpen()) {
        Game.closeLevelSelect();
        return;
      }
      if (UI.isSettingsOpen()) {
        UI.toggleSettings(false);
        return;
      }
      if (UI.isHowToOpen()) {
        UI.toggleHowTo(false);
        return;
      }
    }

    if (UI.isLevelSelectOpen() || UI.isMainMenuOpen() || UI.isSettingsOpen() || UI.isHowToOpen()) {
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

    if (key === "Escape") {
      if (UI.isLevelSelectOpen()) {
        Game.closeLevelSelect();
        return;
      }
      if (UI.isSettingsOpen()) {
        UI.toggleSettings(false);
        return;
      }
      if (UI.isHowToOpen()) {
        UI.toggleHowTo(false);
        return;
      }
    }

    if (UI.isLevelSelectOpen() || UI.isMainMenuOpen() || UI.isSettingsOpen() || UI.isHowToOpen()) {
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

  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      if (typeof GameAudio !== "undefined") {
        GameAudio.toggleMute();
        if (settingsMuteBtn) {
          settingsMuteBtn.textContent = GameAudio.isMuted ? "Sound: OFF" : "Sound: ON";
        }
      }
      muteBtn.blur();
      canvas.focus();
    });
  }

  // Main Menu, Settings, and How to Play buttons
  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      Game.clearKeys();
      UI.toggleMainMenu(true);
      menuBtn.blur();
    });
  }

  if (menuPlayBtn) {
    menuPlayBtn.addEventListener("click", () => {
      Game.startFromMenu();
    });
  }

  if (menuLevelsBtn) {
    menuLevelsBtn.addEventListener("click", () => {
      Game.openLevelSelect();
    });
  }

  if (menuSettingsBtn) {
    menuSettingsBtn.addEventListener("click", () => {
      if (settingsMuteBtn && typeof GameAudio !== "undefined") {
        settingsMuteBtn.textContent = GameAudio.isMuted ? "Sound: OFF" : "Sound: ON";
      }
      UI.toggleSettings(true);
    });
  }

  if (closeSettingsBtn) {
    closeSettingsBtn.addEventListener("click", () => {
      UI.toggleSettings(false);
    });
  }

  if (settingsMuteBtn) {
    settingsMuteBtn.addEventListener("click", () => {
      if (typeof GameAudio !== "undefined") {
        GameAudio.toggleMute();
        settingsMuteBtn.textContent = GameAudio.isMuted ? "Sound: OFF" : "Sound: ON";
      }
    });
  }

  if (settingsResetBtn) {
    settingsResetBtn.addEventListener("click", () => {
      Game.resetProgress();
      UI.toggleSettings(false);
    });
  }

  if (menuHowtoBtn) {
    menuHowtoBtn.addEventListener("click", () => {
      UI.toggleHowTo(true);
    });
  }

  if (closeHowtoBtn) {
    closeHowtoBtn.addEventListener("click", () => {
      UI.toggleHowTo(false);
    });
  }

  // Wire up Mobile / Touch Controls (D-pad + Inspect/Continue buttons)
  document.querySelectorAll(".touch-btn[data-key]").forEach((btn) => {
    const key = btn.getAttribute("data-key");
    const press = (event) => {
      event.preventDefault();
      btn.classList.add("is-pressed");
      Game.setKey(key, true);
    };
    const release = (event) => {
      event.preventDefault();
      btn.classList.remove("is-pressed");
      Game.setKey(key, false);
    };
    btn.addEventListener("pointerdown", press);
    btn.addEventListener("pointerup", release);
    btn.addEventListener("pointercancel", release);
    btn.addEventListener("pointerleave", release);
  });

  document.querySelectorAll(".touch-btn[data-action]").forEach((btn) => {
    const actionKey = btn.getAttribute("data-action");
    btn.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      Game.handleActionKey(actionKey);
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startSpaceStationGame);
} else {
  startSpaceStationGame();
}
