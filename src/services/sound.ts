import { MUSIC_THEMES, midiToFreq, type MusicTrackId } from './audioThemes';

export interface AudioPreferences {
  musicVolume: number; // 0 to 1
  sfxVolume: number; // 0 to 1
  muted: boolean;
}

const AUDIO_PREFS_KEY = 'codequest_audio_prefs_v1';

const DEFAULT_PREFS: AudioPreferences = {
  musicVolume: 0.45,
  sfxVolume: 0.75,
  muted: false,
};

function loadPreferences(): AudioPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(AUDIO_PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<AudioPreferences>;
    return {
      musicVolume:
        typeof parsed.musicVolume === 'number'
          ? Math.max(0, Math.min(1, parsed.musicVolume))
          : DEFAULT_PREFS.musicVolume,
      sfxVolume:
        typeof parsed.sfxVolume === 'number'
          ? Math.max(0, Math.min(1, parsed.sfxVolume))
          : DEFAULT_PREFS.sfxVolume,
      muted: Boolean(parsed.muted),
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function savePreferences(prefs: AudioPreferences): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota issues
  }
}

type PrefsListener = (prefs: AudioPreferences) => void;

interface ActiveTrackRunner {
  trackId: MusicTrackId;
  gainNode: GainNode;
  timerId: number;
  stopRequested: boolean;
}

class CodeQuestAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;

  private prefs: AudioPreferences = loadPreferences();
  private listeners = new Set<PrefsListener>();
  private unlocked = false;
  private unlockListenersBound = false;

  private desiredTrackId: MusicTrackId | null = null;
  private currentRunner: ActiveTrackRunner | null = null;
  private sfxCooldowns = new Map<string, number>();

  constructor() {
    this.bindAutoplayAndVisibility();
  }

  // Backward-compatible property used in App.tsx
  get enabled(): boolean {
    return !this.prefs.muted;
  }

  set enabled(val: boolean) {
    this.setMuted(!val);
  }

  getPreferences(): AudioPreferences {
    return { ...this.prefs };
  }

  subscribe(listener: PrefsListener): () => void {
    this.listeners.add(listener);
    listener(this.getPreferences());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emitPrefs() {
    const snap = this.getPreferences();
    for (const l of this.listeners) l(snap);
  }

  setMusicVolume(volume: number) {
    const clamped = Math.max(0, Math.min(1, volume));
    this.prefs = { ...this.prefs, musicVolume: clamped };
    savePreferences(this.prefs);
    this.applyBusVolumes();
    this.emitPrefs();
  }

  setSfxVolume(volume: number) {
    const clamped = Math.max(0, Math.min(1, volume));
    this.prefs = { ...this.prefs, sfxVolume: clamped };
    savePreferences(this.prefs);
    this.applyBusVolumes();
    this.emitPrefs();
  }

  setMuted(muted: boolean) {
    this.prefs = { ...this.prefs, muted };
    savePreferences(this.prefs);
    this.applyBusVolumes();
    this.emitPrefs();
    if (!muted && this.unlocked && this.desiredTrackId && !this.currentRunner) {
      this.startTrack(this.desiredTrackId);
    }
  }

  toggleMute() {
    this.setMuted(!this.prefs.muted);
  }

  private bindAutoplayAndVisibility() {
    if (typeof window === 'undefined' || this.unlockListenersBound) return;
    this.unlockListenersBound = true;

    const unlock = () => {
      this.unlocked = true;
      const ctx = this.ensureContext();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      if (this.desiredTrackId && !this.prefs.muted) {
        if (!this.currentRunner || this.currentRunner.trackId !== this.desiredTrackId) {
          this.startTrack(this.desiredTrackId);
        }
      }
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      window.removeEventListener('touchstart', unlock);
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      if (document.hidden) {
        this.ctx.suspend().catch(() => {});
      } else if (this.unlocked && !this.prefs.muted) {
        this.ctx.resume().catch(() => {});
      }
    });

    window.addEventListener('pagehide', () => {
      this.stopMusicImmediate();
    });
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
      compressor.knee.setValueAtTime(18, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(4, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.musicBus = this.ctx.createGain();
      this.sfxBus = this.ctx.createGain();

      this.musicBus.connect(this.masterGain);
      this.sfxBus.connect(this.masterGain);
      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);

      this.applyBusVolumes();
    }
    if (this.unlocked && this.ctx.state === 'suspended' && !document.hidden) {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private applyBusVolumes() {
    if (!this.ctx || !this.masterGain || !this.musicBus || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    const masterTarget = this.prefs.muted ? 0.0001 : 1.0;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(masterTarget, now, 0.04);

    // Scale music slightly softer so SFX and voices stay crisp
    this.musicBus.gain.cancelScheduledValues(now);
    this.musicBus.gain.setTargetAtTime(this.prefs.musicVolume * 0.42, now, 0.05);

    this.sfxBus.gain.cancelScheduledValues(now);
    this.sfxBus.gain.setTargetAtTime(this.prefs.sfxVolume * 0.75, now, 0.04);
  }

  /**
   * Switch background music smoothly.
   * Does NOT restart if the same track is already playing.
   */
  setMusicTrack(trackId: MusicTrackId) {
    this.desiredTrackId = trackId;
    if (!this.unlocked || this.prefs.muted) return;
    if (this.currentRunner && this.currentRunner.trackId === trackId && !this.currentRunner.stopRequested) {
      return;
    }
    this.startTrack(trackId);
  }

  stopMusic() {
    this.desiredTrackId = null;
    if (!this.currentRunner || !this.ctx) return;
    this.fadeOutRunner(this.currentRunner, 0.4);
    this.currentRunner = null;
  }

  private stopMusicImmediate() {
    if (!this.currentRunner) return;
    this.currentRunner.stopRequested = true;
    window.clearInterval(this.currentRunner.timerId);
    try {
      this.currentRunner.gainNode.disconnect();
    } catch {
      // ignore disconnect errors
    }
    this.currentRunner = null;
  }

  private fadeOutRunner(runner: ActiveTrackRunner, fadeSeconds: number) {
    runner.stopRequested = true;
    window.clearInterval(runner.timerId);
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    runner.gainNode.gain.cancelScheduledValues(now);
    runner.gainNode.gain.setValueAtTime(Math.max(0.0001, runner.gainNode.gain.value), now);
    runner.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + fadeSeconds);
    window.setTimeout(() => {
      try {
        runner.gainNode.disconnect();
      } catch {
        // ignore
      }
    }, fadeSeconds * 1000 + 120);
  }

  private startTrack(trackId: MusicTrackId) {
    const ctx = this.ensureContext();
    if (!ctx || !this.musicBus) return;

    // Smoothly fade out any previous track so tracks never clash or overlap
    if (this.currentRunner) {
      this.fadeOutRunner(this.currentRunner, 0.45);
      this.currentRunner = null;
    }

    const theme = MUSIC_THEMES[trackId];
    const trackGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(theme.filterCutoffHz, ctx.currentTime);

    trackGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    trackGain.gain.exponentialRampToValueAtTime(1.0, ctx.currentTime + 0.65);

    filter.connect(trackGain);
    trackGain.connect(this.musicBus);

    const stepDurationSec = 60 / theme.tempoBpm / theme.stepsPerBeat;
    let stepIndex = 0;
    let nextNoteTime = ctx.currentTime + 0.08;

    const runner: ActiveTrackRunner = {
      trackId,
      gainNode: trackGain,
      timerId: 0,
      stopRequested: false,
    };

    const scheduleStep = (time: number, idx: number) => {
      const step = theme.steps[idx];
      if (!step) return;

      // Lead melody voice
      if (typeof step.lead === 'number') {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = theme.leadWave;
        osc.frequency.setValueAtTime(midiToFreq(step.lead), time);
        env.gain.setValueAtTime(0.0001, time);
        env.gain.linearRampToValueAtTime(0.24, time + 0.025);
        env.gain.exponentialRampToValueAtTime(0.001, time + stepDurationSec * 1.45);
        osc.connect(env);
        env.connect(filter);
        osc.start(time);
        osc.stop(time + stepDurationSec * 1.55);
      }

      // Harmony pad chord
      if (step.chord && step.chord.length > 0) {
        const chordDur = stepDurationSec * 3.8;
        for (const midi of step.chord) {
          const osc = ctx.createOscillator();
          const env = ctx.createGain();
          osc.type = theme.padWave;
          osc.frequency.setValueAtTime(midiToFreq(midi), time);
          env.gain.setValueAtTime(0.0001, time);
          env.gain.linearRampToValueAtTime(0.085, time + 0.08);
          env.gain.exponentialRampToValueAtTime(0.001, time + chordDur);
          osc.connect(env);
          env.connect(filter);
          osc.start(time);
          osc.stop(time + chordDur + 0.05);
        }
      }

      // Bass voice
      if (typeof step.bass === 'number') {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = theme.bassWave;
        osc.frequency.setValueAtTime(midiToFreq(step.bass), time);
        env.gain.setValueAtTime(0.0001, time);
        env.gain.linearRampToValueAtTime(0.2, time + 0.02);
        env.gain.exponentialRampToValueAtTime(0.001, time + stepDurationSec * 1.3);
        osc.connect(env);
        env.connect(filter);
        osc.start(time);
        osc.stop(time + stepDurationSec * 1.4);
      }
    };

    const tick = () => {
      if (runner.stopRequested || !this.ctx) return;
      if (this.ctx.state !== 'running') return;

      const lookahead = 0.25;
      while (nextNoteTime < this.ctx.currentTime + lookahead) {
        if (stepIndex >= theme.steps.length) {
          if (theme.loop) {
            stepIndex = 0;
          } else {
            runner.stopRequested = true;
            window.clearInterval(runner.timerId);
            break;
          }
        }
        scheduleStep(nextNoteTime, stepIndex);
        nextNoteTime += stepDurationSec;
        stepIndex += 1;
      }
    };

    runner.timerId = window.setInterval(tick, 75);
    this.currentRunner = runner;
    tick();
  }

  // =========================================================
  // SOUND EFFECTS (with cooldown throttling)
  // =========================================================

  private canPlaySfx(key: string, cooldownMs = 60): boolean {
    if (this.prefs.muted || this.prefs.sfxVolume <= 0.001) return false;
    const now = performance.now();
    const prev = this.sfxCooldowns.get(key) ?? 0;
    if (now - prev < cooldownMs) return false;
    this.sfxCooldowns.set(key, now);
    return true;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainVal = 0.16,
    delay = 0,
    freqEnd?: number
  ) {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxBus) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (typeof freqEnd === 'number') {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.sfxBus);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    if (!this.canPlaySfx('click', 45)) return;
    this.playTone(620, 0.055, 'triangle', 0.12, 0, 440);
  }

  playSelectCreature() {
    if (!this.canPlaySfx('creature', 70)) return;
    this.playTone(523.25, 0.09, 'triangle', 0.14, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.14, 0.055);
  }

  playCardSelect() {
    if (!this.canPlaySfx('card', 60)) return;
    this.playTone(520, 0.07, 'triangle', 0.13, 0, 680);
  }

  playStrike(isCrit = false) {
    if (!this.canPlaySfx('strike', 80)) return;
    this.playTone(220, 0.14, 'sawtooth', 0.16, 0, 95);
    this.playTone(isCrit ? 740 : 480, 0.16, 'triangle', 0.16, 0.05);
    if (isCrit) {
      this.playTone(987.77, 0.22, 'sine', 0.18, 0.11);
      this.playTone(1318.5, 0.26, 'sine', 0.15, 0.17);
    }
  }

  playDamageReceived() {
    if (!this.canPlaySfx('damage', 80)) return;
    this.playTone(170, 0.18, 'sawtooth', 0.18, 0, 72);
    this.playTone(115, 0.2, 'triangle', 0.16, 0.04, 60);
  }

  playShield() {
    if (!this.canPlaySfx('shield', 80)) return;
    this.playTone(392, 0.16, 'sine', 0.16, 0);
    this.playTone(587.33, 0.22, 'sine', 0.15, 0.07);
  }

  playHeal() {
    if (!this.canPlaySfx('heal', 80)) return;
    this.playTone(523.25, 0.12, 'sine', 0.14, 0);
    this.playTone(659.25, 0.12, 'sine', 0.14, 0.07);
    this.playTone(783.99, 0.2, 'sine', 0.16, 0.14);
  }

  playSpecialAbility() {
    if (!this.canPlaySfx('special', 90)) return;
    this.playTone(440, 0.14, 'triangle', 0.14, 0);
    this.playTone(554.37, 0.14, 'triangle', 0.14, 0.05);
    this.playTone(659.25, 0.16, 'triangle', 0.15, 0.1);
    this.playTone(880, 0.26, 'sine', 0.17, 0.15);
  }

  playCodeSuccess() {
    if (!this.canPlaySfx('codeSuccess', 90)) return;
    this.playTone(587.33, 0.1, 'triangle', 0.14, 0);
    this.playTone(880, 0.16, 'triangle', 0.15, 0.07);
  }

  playError() {
    if (!this.canPlaySfx('error', 110)) return;
    this.playTone(220, 0.12, 'triangle', 0.15, 0, 185);
    this.playTone(174.61, 0.18, 'triangle', 0.15, 0.1, 145);
  }

  playRewardCoinsXp() {
    if (!this.canPlaySfx('coins', 100)) return;
    this.playTone(987.77, 0.08, 'sine', 0.13, 0);
    this.playTone(1318.51, 0.18, 'sine', 0.15, 0.07);
  }

  playUnlockOrEvolve() {
    if (!this.canPlaySfx('evolve', 150)) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.18, 'triangle', 0.16, idx * 0.08);
    });
  }

  playVictory() {
    if (!this.canPlaySfx('victory', 200)) return;
    this.playTone(523.25, 0.12, 'triangle', 0.16, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.16, 0.09);
    this.playTone(783.99, 0.14, 'triangle', 0.16, 0.18);
    this.playTone(1046.5, 0.34, 'triangle', 0.18, 0.28);
  }

  playDefeat() {
    if (!this.canPlaySfx('defeat', 200)) return;
    this.playTone(392, 0.22, 'sine', 0.14, 0);
    this.playTone(349.23, 0.24, 'sine', 0.14, 0.18);
    this.playTone(293.66, 0.38, 'sine', 0.15, 0.36);
  }
}

export const soundFx = new CodeQuestAudioEngine();
