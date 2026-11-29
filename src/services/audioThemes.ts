import type { GameScreen } from '../types/game';

export type MusicTrackId =
  | 'menu'
  | 'exploration'
  | 'field_guide'
  | 'battle'
  | 'battle_boss'
  | 'victory'
  | 'defeat';

export interface ThemeStep {
  /** MIDI note numbers for melody / lead (null = rest) */
  lead?: number | null;
  /** MIDI note numbers for harmony / pad chord */
  chord?: number[];
  /** MIDI note number for bass */
  bass?: number | null;
}

export interface MusicThemeDefinition {
  id: MusicTrackId;
  title: string;
  tempoBpm: number;
  stepsPerBeat: number;
  loop: boolean;
  leadWave: OscillatorType;
  padWave: OscillatorType;
  bassWave: OscillatorType;
  filterCutoffHz: number;
  steps: ThemeStep[];
}

// Helper: convert MIDI note number to frequency in Hz
export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Original procedural fantasy RPG themes.
 * Modular registry so new worlds, arenas, or boss themes can be added easily.
 */
export const MUSIC_THEMES: Record<MusicTrackId, MusicThemeDefinition> = {
  // Welcoming fantasy main menu theme (Warm F Lydian harp & flute)
  menu: {
    id: 'menu',
    title: 'Dawn Over CodeQuest',
    tempoBpm: 84,
    stepsPerBeat: 2,
    loop: true,
    leadWave: 'triangle',
    padWave: 'sine',
    bassWave: 'sine',
    filterCutoffHz: 2200,
    steps: [
      { lead: 72, chord: [65, 69, 72], bass: 41 },
      { lead: 76 },
      { lead: 79 },
      { lead: 77 },
      { lead: 76, chord: [64, 67, 72], bass: 48 },
      { lead: 72 },
      { lead: 74 },
      { lead: null },
      { lead: 74, chord: [62, 65, 69], bass: 50 },
      { lead: 77 },
      { lead: 81 },
      { lead: 79 },
      { lead: 76, chord: [60, 64, 67], bass: 48 },
      { lead: 74 },
      { lead: 72 },
      { lead: null },
    ],
  },

  // Peaceful magical fantasy exploration music (C Major / A Minor pastoral)
  exploration: {
    id: 'exploration',
    title: 'Wandering the Realms',
    tempoBpm: 92,
    stepsPerBeat: 2,
    loop: true,
    leadWave: 'triangle',
    padWave: 'sine',
    bassWave: 'sine',
    filterCutoffHz: 1950,
    steps: [
      { lead: 72, chord: [60, 64, 67], bass: 48 },
      { lead: 74 },
      { lead: 76 },
      { lead: 79 },
      { lead: 76, chord: [57, 60, 64], bass: 45 },
      { lead: null },
      { lead: 74 },
      { lead: 72 },
      { lead: 69, chord: [53, 57, 60], bass: 41 },
      { lead: 72 },
      { lead: 76 },
      { lead: 74 },
      { lead: 72, chord: [55, 59, 62], bass: 43 },
      { lead: 71 },
      { lead: 67 },
      { lead: null },
    ],
  },

  // Calm, soft instrumental Field Guide music
  field_guide: {
    id: 'field_guide',
    title: 'Scholar’s Lantern',
    tempoBpm: 72,
    stepsPerBeat: 2,
    loop: true,
    leadWave: 'sine',
    padWave: 'sine',
    bassWave: 'sine',
    filterCutoffHz: 1400,
    steps: [
      { lead: 69, chord: [57, 60, 64], bass: 45 },
      { lead: null },
      { lead: 72 },
      { lead: 76 },
      { lead: 74, chord: [55, 59, 62], bass: 43 },
      { lead: null },
      { lead: 71 },
      { lead: null },
      { lead: 69, chord: [53, 57, 60], bass: 41 },
      { lead: 72 },
      { lead: 74 },
      { lead: null },
      { lead: 72, chord: [52, 55, 60], bass: 40 },
      { lead: null },
      { lead: 67 },
      { lead: null },
    ],
  },

  // Energetic, exciting orchestral fantasy battle theme (D Dorian driving pulse)
  battle: {
    id: 'battle',
    title: 'Clash of Syntax',
    tempoBpm: 132,
    stepsPerBeat: 2,
    loop: true,
    leadWave: 'sawtooth',
    padWave: 'triangle',
    bassWave: 'triangle',
    filterCutoffHz: 2600,
    steps: [
      { lead: 62, chord: [50, 57, 62], bass: 38 },
      { lead: 65, bass: 38 },
      { lead: 69, bass: 45 },
      { lead: 67, bass: 38 },
      { lead: 69, chord: [53, 57, 60], bass: 41 },
      { lead: 72, bass: 41 },
      { lead: 74, bass: 48 },
      { lead: 72, bass: 41 },
      { lead: 70, chord: [55, 58, 62], bass: 43 },
      { lead: 69, bass: 43 },
      { lead: 67, bass: 46 },
      { lead: 65, bass: 43 },
      { lead: 69, chord: [57, 61, 64], bass: 45 },
      { lead: 67, bass: 45 },
      { lead: 64, bass: 40 },
      { lead: 62, bass: 45 },
    ],
  },

  // High-stakes Boss / Mini-Boss battle theme (E Phrygian/Minor)
  battle_boss: {
    id: 'battle_boss',
    title: 'Guardian of the Realm',
    tempoBpm: 140,
    stepsPerBeat: 2,
    loop: true,
    leadWave: 'sawtooth',
    padWave: 'sawtooth',
    bassWave: 'triangle',
    filterCutoffHz: 2900,
    steps: [
      { lead: 64, chord: [52, 59, 64], bass: 40 },
      { lead: 67, bass: 40 },
      { lead: 71, bass: 47 },
      { lead: 72, bass: 40 },
      { lead: 71, chord: [55, 59, 62], bass: 43 },
      { lead: 69, bass: 43 },
      { lead: 67, bass: 47 },
      { lead: 66, bass: 43 },
      { lead: 64, chord: [53, 57, 60], bass: 41 },
      { lead: 67, bass: 41 },
      { lead: 71, bass: 45 },
      { lead: 76, bass: 41 },
      { lead: 74, chord: [59, 63, 66], bass: 47 },
      { lead: 72, bass: 47 },
      { lead: 71, bass: 43 },
      { lead: 67, bass: 47 },
    ],
  },

  // Cheerful, rewarding fantasy fanfare (plays once, then settles)
  victory: {
    id: 'victory',
    title: 'Triumph Fanfare',
    tempoBpm: 118,
    stepsPerBeat: 2,
    loop: false,
    leadWave: 'triangle',
    padWave: 'sine',
    bassWave: 'triangle',
    filterCutoffHz: 2800,
    steps: [
      { lead: 72, chord: [60, 64, 67], bass: 48 },
      { lead: 72 },
      { lead: 72 },
      { lead: 76, chord: [64, 67, 72], bass: 48 },
      { lead: 74, chord: [62, 67, 71], bass: 43 },
      { lead: 76 },
      { lead: 79, chord: [67, 71, 74], bass: 43 },
      { lead: 84, chord: [60, 64, 67, 72], bass: 48 },
      { lead: null },
      { lead: 79, chord: [60, 64, 67], bass: 48 },
      { lead: 84, chord: [60, 64, 67, 72], bass: 48 },
      { lead: null },
    ],
  },

  // Gentle, slightly emotional defeat theme
  defeat: {
    id: 'defeat',
    title: 'Rest by the Campfire',
    tempoBpm: 68,
    stepsPerBeat: 2,
    loop: false,
    leadWave: 'sine',
    padWave: 'sine',
    bassWave: 'sine',
    filterCutoffHz: 1300,
    steps: [
      { lead: 69, chord: [57, 60, 64], bass: 45 },
      { lead: null },
      { lead: 67 },
      { lead: 64 },
      { lead: 65, chord: [53, 57, 60], bass: 41 },
      { lead: null },
      { lead: 64 },
      { lead: 62 },
      { lead: 60, chord: [57, 60, 64], bass: 45 },
      { lead: null },
      { lead: null },
    ],
  },
};

export function resolveMusicTrackForScreen(
  screen: GameScreen,
  encounterType?: 'wild' | 'trainer' | 'miniboss' | 'boss'
): MusicTrackId {
  switch (screen) {
    case 'WELCOME':
      return 'menu';
    case 'FIELD_GUIDE':
      return 'field_guide';
    case 'BATTLE':
      return encounterType === 'boss' || encounterType === 'miniboss'
        ? 'battle_boss'
        : 'battle';
    case 'VICTORY':
      return 'victory';
    case 'DEFEAT':
      return 'defeat';
    case 'WORLD_MAP':
    case 'COLLECTION':
    case 'DECK':
    case 'ACHIEVEMENTS':
    default:
      return 'exploration';
  }
}
