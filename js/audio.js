/**
 * audio.js
 * Web Audio API synthesizer for Space Station Mystery:
 * ambient sci-fi background music, sound effects, and mute toggle.
 * Audio only starts after the first user interaction.
 */

const GameAudio = {
  AUDIO_STORAGE_KEY: "space_station_mystery_audio_v1",
  ctx: null,
  musicEnabled: true,
  sfxEnabled: true,
  isMuted: false,
  isUnlocked: false,
  musicTimer: null,
  musicStep: 0,
  muteBtnEl: null,
  musicBtnEl: null,
  sfxBtnEl: null,

  init() {
    this.muteBtnEl = document.getElementById("mute-btn");
    this.musicBtnEl = document.getElementById("settings-music-btn");
    this.sfxBtnEl = document.getElementById("settings-sfx-btn");
    this.loadPreferences();
    this.updateMuteButton();
  },

  loadPreferences() {
    try {
      const raw = localStorage.getItem(this.AUDIO_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        this.musicEnabled = parsed.musicEnabled !== false;
        this.sfxEnabled = parsed.sfxEnabled !== false;
      }
    } catch (err) {
      console.warn("Could not load audio preferences:", err);
    }
    this.isMuted = !this.musicEnabled && !this.sfxEnabled;
  },

  savePreferences() {
    try {
      localStorage.setItem(
        this.AUDIO_STORAGE_KEY,
        JSON.stringify({
          musicEnabled: this.musicEnabled,
          sfxEnabled: this.sfxEnabled
        })
      );
    } catch (err) {
      console.warn("Could not save audio preferences:", err);
    }
  },

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        return;
      }
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    if (!this.isUnlocked) {
      this.isUnlocked = true;
      if (this.musicEnabled) {
        this.startMusic();
      }
    }
  },

  toggleMusic() {
    this.unlock();
    this.musicEnabled = !this.musicEnabled;
    this.isMuted = !this.musicEnabled && !this.sfxEnabled;
    if (this.musicEnabled) {
      this.startMusic();
    } else {
      this.stopMusic();
    }
    this.savePreferences();
    this.updateMuteButton();
  },

  toggleSfx() {
    this.unlock();
    this.sfxEnabled = !this.sfxEnabled;
    this.isMuted = !this.musicEnabled && !this.sfxEnabled;
    this.savePreferences();
    this.updateMuteButton();
  },

  toggleMute() {
    this.unlock();
    const nextMuted = !this.isMuted;
    this.isMuted = nextMuted;
    this.musicEnabled = !nextMuted;
    this.sfxEnabled = !nextMuted;
    if (this.musicEnabled) {
      this.startMusic();
    } else {
      this.stopMusic();
    }
    this.savePreferences();
    this.updateMuteButton();
  },

  updateMuteButton() {
    if (this.muteBtnEl) {
      this.muteBtnEl.textContent = this.isMuted ? "Sound: OFF" : "Sound: ON";
    }
    if (this.musicBtnEl) {
      this.musicBtnEl.textContent = this.musicEnabled ? "Music: ON" : "Music: OFF";
    }
    if (this.sfxBtnEl) {
      this.sfxBtnEl.textContent = this.sfxEnabled ? "SFX: ON" : "SFX: OFF";
    }
  },

  playTone(freq, duration, type = "sine", volume = 0.14, delay = 0, isMusic = false) {
    if (!this.ctx || !this.isUnlocked) {
      return;
    }
    if (isMusic && !this.musicEnabled) {
      return;
    }
    if (!isMusic && !this.sfxEnabled) {
      return;
    }
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  },

  startMusic() {
    if (this.musicTimer || !this.musicEnabled || !this.isUnlocked) {
      return;
    }
    const notes = [110, 130.81, 146.83, 130.81, 98, 130.81, 164.81, 146.83];
    this.musicTimer = setInterval(() => {
      if (!this.musicEnabled || !this.ctx || this.ctx.state !== "running") {
        return;
      }
      const freq = notes[this.musicStep % notes.length];
      this.playTone(freq, 0.48, "triangle", 0.045, 0, true);
      this.musicStep += 1;
    }, 520);
  },

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  },

  playStep() {
    this.playTone(140, 0.05, "triangle", 0.04);
  },

  playClue() {
    this.playTone(523.25, 0.12, "sine", 0.14, 0);
    this.playTone(659.25, 0.18, "sine", 0.14, 0.09);
  },

  playSwitch() {
    this.playTone(320, 0.08, "square", 0.09, 0);
    this.playTone(480, 0.1, "square", 0.09, 0.06);
  },

  playDoor() {
    this.playTone(220, 0.15, "sawtooth", 0.08, 0);
    this.playTone(330, 0.18, "triangle", 0.1, 0.1);
  },

  playRefill() {
    this.playTone(392, 0.1, "sine", 0.12, 0);
    this.playTone(587.33, 0.16, "sine", 0.12, 0.08);
  },

  playLaserHit() {
    this.playTone(150, 0.18, "sawtooth", 0.14, 0);
    this.playTone(110, 0.2, "sawtooth", 0.12, 0.08);
  },

  playLevelComplete() {
    this.playTone(523.25, 0.14, "triangle", 0.15, 0);
    this.playTone(659.25, 0.14, "triangle", 0.15, 0.12);
    this.playTone(783.99, 0.28, "triangle", 0.16, 0.24);
  },

  playMissionVictory() {
    this.playTone(523.25, 0.14, "triangle", 0.15, 0);
    this.playTone(659.25, 0.14, "triangle", 0.15, 0.11);
    this.playTone(783.99, 0.14, "triangle", 0.15, 0.22);
    this.playTone(1046.5, 0.38, "triangle", 0.17, 0.34);
  },

  playGameOver() {
    this.playTone(300, 0.2, "sawtooth", 0.12, 0);
    this.playTone(220, 0.22, "sawtooth", 0.12, 0.16);
    this.playTone(140, 0.35, "sawtooth", 0.12, 0.34);
  }
};
