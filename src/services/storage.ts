import type { PlayerProgress, ProgrammingLanguage } from '../types/game';

export interface ProgressStorageAdapter {
  load(): PlayerProgress | null;
  save(progress: PlayerProgress): void;
  clear(): void;
}

const STORAGE_KEY = 'codequest_rpg_progress_v1';

export function normalizePlayerProgress(raw: Partial<PlayerProgress>): PlayerProgress {
  const pythonRaw = raw.progressByLang?.python;
  const cppRaw = raw.progressByLang?.cpp;

  return {
    username: raw.username?.trim() || 'Adventurer',
    activeLanguage: raw.activeLanguage === 'cpp' ? 'cpp' : 'python',
    experienceLevel: raw.experienceLevel || 'beginner',
    xp: typeof raw.xp === 'number' ? raw.xp : 0,
    level: typeof raw.level === 'number' ? Math.max(1, raw.level) : 1,
    coins: typeof raw.coins === 'number' ? raw.coins : 50,
    soundEnabled: typeof raw.soundEnabled === 'boolean' ? raw.soundEnabled : true,
    ownedCreatures:
      Array.isArray(raw.ownedCreatures) && raw.ownedCreatures.length > 0
        ? raw.ownedCreatures
        : [{ creatureId: 'pyrokit', level: 1, xp: 0, stage: 1 }],
    activeTeamIds:
      Array.isArray(raw.activeTeamIds) && raw.activeTeamIds.length > 0
        ? raw.activeTeamIds
        : ['pyrokit'],
    unlockedCardIds:
      Array.isArray(raw.unlockedCardIds) && raw.unlockedCardIds.length > 0
        ? raw.unlockedCardIds
        : ['card_ember_strike', 'card_shield_chant', 'card_rally_chirp'],
    equippedDeckIds:
      Array.isArray(raw.equippedDeckIds) && raw.equippedDeckIds.length > 0
        ? raw.equippedDeckIds
        : ['card_ember_strike', 'card_shield_chant', 'card_rally_chirp'],
    unlockedAchievementIds: Array.isArray(raw.unlockedAchievementIds)
      ? raw.unlockedAchievementIds
      : [],
    inventory: Array.isArray(raw.inventory) ? raw.inventory : ['Potion', 'Elixir', 'SmokeBomb'],
    progressByLang: {
      python: {
        completedLessonIds: Array.isArray(pythonRaw?.completedLessonIds)
          ? pythonRaw.completedLessonIds
          : [...(pythonRaw?.completedChallengeIds ?? [])],
        completedChallengeIds: Array.isArray(pythonRaw?.completedChallengeIds)
          ? pythonRaw.completedChallengeIds
          : [],
        masteredRatings: pythonRaw?.masteredRatings ?? {},
        lastChallengeId: pythonRaw?.lastChallengeId ?? null,
      },
      cpp: {
        completedLessonIds: Array.isArray(cppRaw?.completedLessonIds)
          ? cppRaw.completedLessonIds
          : [...(cppRaw?.completedChallengeIds ?? [])],
        completedChallengeIds: Array.isArray(cppRaw?.completedChallengeIds)
          ? cppRaw.completedChallengeIds
          : [],
        masteredRatings: cppRaw?.masteredRatings ?? {},
        lastChallengeId: cppRaw?.lastChallengeId ?? null,
      },
    },
    hasCompletedSetup: Boolean(raw.hasCompletedSetup),
  };
}

class LocalProgressStorageAdapter implements ProgressStorageAdapter {
  load(): PlayerProgress | null {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
      return normalizePlayerProgress(parsed);
    } catch {
      return null;
    }
  }

  save(progress: PlayerProgress): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors cleanly
    }
  }

  clear(): void {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage clear errors
    }
  }
}

export const progressStorage: ProgressStorageAdapter = new LocalProgressStorageAdapter();

export function hasGuestProgress(): boolean {
  const saved = progressStorage.load();
  return Boolean(saved && saved.hasCompletedSetup);
}

export function mergeGuestAndCloudProgress(
  guest: PlayerProgress,
  cloud: PlayerProgress | null
): PlayerProgress {
  if (!cloud) return normalizePlayerProgress(guest);

  const uniq = (a: string[], b: string[]) => Array.from(new Set([...a, ...b]));

  const creatureMap = new Map(cloud.ownedCreatures.map((c) => [c.creatureId, { ...c }]));
  for (const gc of guest.ownedCreatures) {
    const existing = creatureMap.get(gc.creatureId);
    if (!existing) {
      creatureMap.set(gc.creatureId, { ...gc });
    } else if (gc.level > existing.level || (gc.level === existing.level && gc.xp > existing.xp)) {
      creatureMap.set(gc.creatureId, { ...gc });
    }
  }

  return normalizePlayerProgress({
    ...cloud,
    username: cloud.username || guest.username,
    xp: Math.max(cloud.xp, guest.xp),
    level: Math.max(cloud.level, guest.level),
    coins: Math.max(cloud.coins, guest.coins),
    ownedCreatures: Array.from(creatureMap.values()),
    activeTeamIds: cloud.activeTeamIds.length > 0 ? cloud.activeTeamIds : guest.activeTeamIds,
    unlockedCardIds: uniq(cloud.unlockedCardIds, guest.unlockedCardIds),
    equippedDeckIds: cloud.equippedDeckIds.length > 0 ? cloud.equippedDeckIds : guest.equippedDeckIds,
    unlockedAchievementIds: uniq(cloud.unlockedAchievementIds, guest.unlockedAchievementIds),
    progressByLang: {
      python: {
        completedLessonIds: uniq(
          cloud.progressByLang.python.completedLessonIds,
          guest.progressByLang.python.completedLessonIds
        ),
        completedChallengeIds: uniq(
          cloud.progressByLang.python.completedChallengeIds,
          guest.progressByLang.python.completedChallengeIds
        ),
        masteredRatings: {
          ...guest.progressByLang.python.masteredRatings,
          ...cloud.progressByLang.python.masteredRatings,
        },
        lastChallengeId:
          cloud.progressByLang.python.lastChallengeId ?? guest.progressByLang.python.lastChallengeId,
      },
      cpp: {
        completedLessonIds: uniq(
          cloud.progressByLang.cpp.completedLessonIds,
          guest.progressByLang.cpp.completedLessonIds
        ),
        completedChallengeIds: uniq(
          cloud.progressByLang.cpp.completedChallengeIds,
          guest.progressByLang.cpp.completedChallengeIds
        ),
        masteredRatings: {
          ...guest.progressByLang.cpp.masteredRatings,
          ...cloud.progressByLang.cpp.masteredRatings,
        },
        lastChallengeId:
          cloud.progressByLang.cpp.lastChallengeId ?? guest.progressByLang.cpp.lastChallengeId,
      },
    },
    hasCompletedSetup: cloud.hasCompletedSetup || guest.hasCompletedSetup,
  });
}

export function createInitialProgress(
  username: string,
  language: ProgrammingLanguage,
  experienceLevel: PlayerProgress['experienceLevel'],
  starterCreatureId: string
): PlayerProgress {
  return {
    username: username.trim() || 'Adventurer',
    activeLanguage: language,
    experienceLevel,
    xp: 0,
    level: 1,
    coins: 50,
    soundEnabled: true,
    ownedCreatures: [
      {
        creatureId: starterCreatureId,
        level: 1,
        xp: 0,
        stage: 1,
      },
    ],
    activeTeamIds: [starterCreatureId],
    unlockedCardIds: ['card_ember_strike', 'card_shield_chant', 'card_rally_chirp'],
    equippedDeckIds: ['card_ember_strike', 'card_shield_chant', 'card_rally_chirp'],
    unlockedAchievementIds: [],
    inventory: ['Potion', 'Elixir', 'SmokeBomb'],
    progressByLang: {
      python: {
        completedLessonIds: [],
        completedChallengeIds: [],
        masteredRatings: {},
        lastChallengeId: null,
      },
      cpp: {
        completedLessonIds: [],
        completedChallengeIds: [],
        masteredRatings: {},
        lastChallengeId: null,
      },
    },
    hasCompletedSetup: true,
  };
}
