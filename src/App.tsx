import React, { useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { Cloud, CloudOff, Coins, Loader2, LogIn, LogOut, RotateCcw, Sparkles } from 'lucide-react';
import { CHALLENGES } from './data/curriculum';
import { ACHIEVEMENTS } from './data/cards';
import {
  loadCloudProgress,
  saveCloudProgress,
  signOutUser,
  subscribeToAuth,
} from './firebase/firebase';
import {
  createInitialProgress,
  hasGuestProgress,
  mergeGuestAndCloudProgress,
  normalizePlayerProgress,
  progressStorage,
} from './services/storage';
import { isLessonCompleted } from './services/curriculumEngine';
import { soundFx } from './services/sound';
import { resolveMusicTrackForScreen } from './services/audioThemes';
import { AudioControls } from './components/AudioControls';
import { AuthGate } from './components/AuthGate';
import { WelcomeSetup } from './components/WelcomeSetup';
import { WorldMapView } from './components/WorldMapView';
import { FieldGuideView } from './components/FieldGuideView';
import { BattleArena } from './components/BattleArena';
import { VictoryView, DefeatView } from './components/BattleOutcomeModal';
import { CreatureCollectionView } from './components/CreatureCollectionView';
import { DeckView, AchievementsView } from './components/DeckAndAchievementsView';
import { CodeBuddyDrawer } from './components/CodeBuddyDrawer';
import type {
  BattleChallenge,
  EfficiencyRating,
  ExperienceLevel,
  GameScreen,
  PlayerProgress,
  ProgrammingLanguage,
} from './types/game';

interface VictorySummaryState {
  challenge: BattleChallenge;
  rating: EfficiencyRating;
  xpEarned: number;
  coinsEarned: number;
  unlockedCreatureId?: string;
  unlockedCardId?: string;
  newlyUnlockedAchievements: string[];
}

export default function App() {
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [guestMode, setGuestMode] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [cloudError, setCloudError] = useState<string | null>(null);

  const [progress, setProgress] = useState<PlayerProgress | null>(null);
  const [screen, setScreen] = useState<GameScreen>('WELCOME');
  const [activeChallenge, setActiveChallenge] = useState<BattleChallenge>(CHALLENGES[0]);
  const [victorySummary, setVictorySummary] = useState<VictorySummaryState | null>(null);
  const [globalBuddyOpen, setGlobalBuddyOpen] = useState(false);

  const hydratedUidRef = useRef<string | null>(null);
  const syncTimerRef = useRef<number | null>(null);

  // Subscribe to Firebase Auth state and hydrate cloud + guest progress on sign-in
  useEffect(() => {
    const unsub = subscribeToAuth(async (user) => {
      setAuthUser(user);

      if (!user) {
        hydratedUidRef.current = null;
        setAuthChecking(false);
        return;
      }

      setGuestMode(false);
      setCloudError(null);

      if (hydratedUidRef.current === user.uid) {
        setAuthChecking(false);
        return;
      }
      hydratedUidRef.current = user.uid;

      const localGuest = progressStorage.load();
      let cloud: PlayerProgress | null = null;
      let cloudLoadFailed = false;

      try {
        cloud = await loadCloudProgress(user.uid);
      } catch {
        cloudLoadFailed = true;
        setCloudError('Cloud save unavailable right now — playing with local backup.');
      }

      if (localGuest && localGuest.hasCompletedSetup) {
        const merged = mergeGuestAndCloudProgress(localGuest, cloud);
        soundFx.enabled = merged.soundEnabled;
        progressStorage.save(merged);
        setProgress(merged);
        setScreen('WORLD_MAP');

        const hadMeaningfulLocal =
          localGuest.xp > 0 ||
          localGuest.progressByLang.python.completedChallengeIds.length > 0 ||
          localGuest.progressByLang.cpp.completedChallengeIds.length > 0 ||
          localGuest.progressByLang.python.completedLessonIds.length > 0 ||
          localGuest.progressByLang.cpp.completedLessonIds.length > 0;

        if (!cloudLoadFailed) {
          saveCloudProgress(user.uid, merged).catch(() => {
            setCloudError('Cloud sync paused — progress saved locally.');
          });
          if (hadMeaningfulLocal) {
            setSyncNotice('Guest adventure progress migrated and synced to your cloud account.');
          }
        }
      } else if (cloud) {
        const normalized = normalizePlayerProgress(cloud);
        soundFx.enabled = normalized.soundEnabled;
        progressStorage.save(normalized);
        setProgress(normalized);
        setScreen(normalized.hasCompletedSetup ? 'WORLD_MAP' : 'WELCOME');
      } else {
        setProgress(null);
        setScreen('WELCOME');
      }

      setAuthChecking(false);
    });

    return unsub;
  }, []);

  // Auto-dismiss transient sync notice
  useEffect(() => {
    if (!syncNotice) return;
    const t = window.setTimeout(() => setSyncNotice(null), 5000);
    return () => window.clearTimeout(t);
  }, [syncNotice]);

  // Persist locally & debounced sync to Firestore whenever progress updates
  useEffect(() => {
    if (!progress) return;
    progressStorage.save(progress);

    if (authUser && progress.hasCompletedSetup) {
      if (syncTimerRef.current) {
        window.clearTimeout(syncTimerRef.current);
      }
      syncTimerRef.current = window.setTimeout(() => {
        saveCloudProgress(authUser.uid, progress)
          .then(() => setCloudError(null))
          .catch(() => setCloudError('Cloud sync paused — progress saved locally.'));
      }, 750);
    }

    return () => {
      if (syncTimerRef.current) {
        window.clearTimeout(syncTimerRef.current);
      }
    };
  }, [progress, authUser]);

  // Smoothly transition background music per screen without restarting nearby screens
  useEffect(() => {
    const trackId = resolveMusicTrackForScreen(screen, activeChallenge.encounterType);
    soundFx.setMusicTrack(trackId);
  }, [screen, activeChallenge.encounterType]);

  const handleContinueAsGuest = () => {
    const saved = progressStorage.load();
    setGuestMode(true);
    if (saved && saved.hasCompletedSetup) {
      soundFx.enabled = saved.soundEnabled;
      setProgress(saved);
      setScreen('WORLD_MAP');
    } else {
      setProgress(null);
      setScreen('WELCOME');
    }
  };

  const handleSignOut = async () => {
    soundFx.playClick();
    if (syncTimerRef.current) {
      window.clearTimeout(syncTimerRef.current);
    }
    try {
      await signOutUser();
    } catch {
      // Ignore sign-out errors cleanly
    }
    hydratedUidRef.current = null;
    progressStorage.clear();
    setGuestMode(false);
    setProgress(null);
    setScreen('WELCOME');
  };

  const handleSetupComplete = (
    username: string,
    language: ProgrammingLanguage,
    experience: ExperienceLevel,
    starterId: string
  ) => {
    soundFx.playUnlockOrEvolve();
    const fresh = createInitialProgress(username, language, experience, starterId);
    setProgress(fresh);
    setActiveChallenge(CHALLENGES[0]);
    setScreen('FIELD_GUIDE');
  };

  // Loading state during initial Firebase session restore
  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] flex flex-col items-center justify-center gap-3 text-slate-700">
        <Loader2 className="w-7 h-7 animate-spin text-emerald-600" />
        <p className="font-display font-bold text-sm text-slate-800">
          Summoning your CodeQuest adventure...
        </p>
      </div>
    );
  }

  // Show enchanted RPG Auth screen if neither signed in nor playing as guest
  if (!authUser && !guestMode) {
    return (
      <AuthGate
        onContinueAsGuest={handleContinueAsGuest}
        hasLocalGuestSave={hasGuestProgress()}
      />
    );
  }

  // Show starter & language setup for brand-new adventurers
  if (!progress || screen === 'WELCOME') {
    return (
      <WelcomeSetup
        initialUsername={authUser?.displayName ?? ''}
        onComplete={handleSetupComplete}
      />
    );
  }

  const handleSwitchLanguage = (lang: ProgrammingLanguage) => {
    setProgress((prev) => (prev ? { ...prev, activeLanguage: lang } : prev));
  };

  const handleCompleteLesson = (challengeId: string) => {
    setProgress((prev) => {
      if (!prev) return prev;
      const lang = prev.activeLanguage;
      const langProg = prev.progressByLang[lang];
      if (langProg.completedLessonIds.includes(challengeId)) {
        return prev;
      }
      return {
        ...prev,
        progressByLang: {
          ...prev.progressByLang,
          [lang]: {
            ...langProg,
            completedLessonIds: [...langProg.completedLessonIds, challengeId],
          },
        },
      };
    });
  };

  const handleStartChallenge = (challenge: BattleChallenge) => {
    setActiveChallenge(challenge);
    setScreen('FIELD_GUIDE');
  };

  const handleStartBattleDirectly = (challenge: BattleChallenge) => {
    setActiveChallenge(challenge);
    setScreen('BATTLE');
  };

  const handleBattleVictory = (summary: {
    rating: EfficiencyRating;
    damageDealt: number;
    turnsTaken: number;
    usedBugHunterCrit: boolean;
  }) => {
    setProgress((prev) => {
      if (!prev) return prev;
      const lang = prev.activeLanguage;
      const langProg = prev.progressByLang[lang];
      const alreadyCompleted = langProg.completedChallengeIds.includes(activeChallenge.id);

      const ratingMultiplier =
        summary.rating === 'CRITICAL HIT' ? 1.4 : summary.rating === 'SKILLED HIT' ? 1.2 : 1.0;

      const xpEarned = Math.round(
        (alreadyCompleted ? activeChallenge.rewardXp * 0.45 : activeChallenge.rewardXp) *
          ratingMultiplier
      );
      const coinsEarned = Math.round(
        (alreadyCompleted ? activeChallenge.rewardCoins * 0.45 : activeChallenge.rewardCoins) *
          ratingMultiplier
      );

      const nextXp = prev.xp + xpEarned;
      const nextLevel = Math.max(1, Math.floor(nextXp / 180) + 1);

      const nextCompletedIds = alreadyCompleted
        ? langProg.completedChallengeIds
        : [...langProg.completedChallengeIds, activeChallenge.id];

      const nextCompletedLessons = langProg.completedLessonIds.includes(activeChallenge.id)
        ? langProg.completedLessonIds
        : [...langProg.completedLessonIds, activeChallenge.id];

      // Unlock creature if new
      let nextCreatures = [...prev.ownedCreatures];
      let unlockedCreatureId: string | undefined;
      if (
        activeChallenge.unlockCreatureId &&
        !nextCreatures.some((c) => c.creatureId === activeChallenge.unlockCreatureId)
      ) {
        unlockedCreatureId = activeChallenge.unlockCreatureId;
        nextCreatures.push({
          creatureId: activeChallenge.unlockCreatureId,
          level: Math.max(1, nextLevel - 1),
          xp: 0,
          stage: 1,
        });
      }

      // Grant team XP & auto-level active team creatures
      nextCreatures = nextCreatures.map((c) => {
        if (!prev.activeTeamIds.includes(c.creatureId)) return c;
        const gained = c.xp + xpEarned;
        const levelUps = Math.floor(gained / 100);
        const newLvl = c.level + levelUps;
        const newStage: 1 | 2 | 3 = newLvl >= 6 ? 3 : newLvl >= 3 ? 2 : 1;
        return {
          ...c,
          xp: gained % 100,
          level: newLvl,
          stage: newStage,
        };
      });

      // Auto-add newly unlocked creature to team if team has < 3 slots
      const nextTeamIds = [...prev.activeTeamIds];
      if (unlockedCreatureId && nextTeamIds.length < 3) {
        nextTeamIds.push(unlockedCreatureId);
      }

      // Unlock action card if new
      const nextUnlockedCards = [...prev.unlockedCardIds];
      let unlockedCardId: string | undefined;
      if (
        activeChallenge.unlockCardId &&
        !nextUnlockedCards.includes(activeChallenge.unlockCardId)
      ) {
        unlockedCardId = activeChallenge.unlockCardId;
        nextUnlockedCards.push(activeChallenge.unlockCardId);
      }

      // Achievements
      const candidateAchievements: string[] = ['ach_first_battle'];
      if (lang === 'python') candidateAchievements.push('ach_first_python');
      if (lang === 'cpp') candidateAchievements.push('ach_first_cpp');
      if (summary.usedBugHunterCrit) candidateAchievements.push('ach_bug_hunter');
      if (activeChallenge.unlockAchievementId) {
        candidateAchievements.push(activeChallenge.unlockAchievementId);
      }

      const newlyUnlockedAchievements = candidateAchievements.filter(
        (id) => !prev.unlockedAchievementIds.includes(id)
      );

      const achievementCoins = newlyUnlockedAchievements.reduce((acc, id) => {
        const ach = ACHIEVEMENTS.find((a) => a.id === id);
        return acc + (ach?.rewardCoins ?? 0);
      }, 0);

      setVictorySummary({
        challenge: activeChallenge,
        rating: summary.rating,
        xpEarned,
        coinsEarned: coinsEarned + achievementCoins,
        unlockedCreatureId,
        unlockedCardId,
        newlyUnlockedAchievements,
      });

      window.setTimeout(() => {
        if (unlockedCreatureId) {
          soundFx.playUnlockOrEvolve();
        } else {
          soundFx.playRewardCoinsXp();
        }
      }, 350);

      return {
        ...prev,
        xp: nextXp,
        level: nextLevel,
        coins: prev.coins + coinsEarned + achievementCoins,
        ownedCreatures: nextCreatures,
        activeTeamIds: nextTeamIds,
        unlockedCardIds: nextUnlockedCards,
        unlockedAchievementIds: [
          ...prev.unlockedAchievementIds,
          ...newlyUnlockedAchievements,
        ],
        progressByLang: {
          ...prev.progressByLang,
          [lang]: {
            completedLessonIds: nextCompletedLessons,
            completedChallengeIds: nextCompletedIds,
            masteredRatings: {
              ...langProg.masteredRatings,
              [activeChallenge.id]: summary.rating,
            },
            lastChallengeId: activeChallenge.id,
          },
        },
      };
    });

    setScreen('VICTORY');
  };

  const handleToggleTeamMember = (creatureId: string) => {
    soundFx.playSelectCreature();
    setProgress((prev) => {
      if (!prev) return prev;
      const inTeam = prev.activeTeamIds.includes(creatureId);
      if (inTeam) {
        if (prev.activeTeamIds.length <= 1) return prev;
        return {
          ...prev,
          activeTeamIds: prev.activeTeamIds.filter((id) => id !== creatureId),
        };
      }
      const updated =
        prev.activeTeamIds.length >= 3
          ? [...prev.activeTeamIds.slice(0, 2), creatureId]
          : [...prev.activeTeamIds, creatureId];
      return { ...prev, activeTeamIds: updated };
    });
  };

  const handleUpgradeCreature = (creatureId: string) => {
    setProgress((prev) => {
      if (!prev) return prev;
      const target = prev.ownedCreatures.find((c) => c.creatureId === creatureId);
      if (!target) return prev;
      const cost = target.level * 30;
      if (prev.coins < cost) return prev;
      const newLevel = target.level + 1;
      const newStage: 1 | 2 | 3 = newLevel >= 6 ? 3 : newLevel >= 3 ? 2 : 1;
      if (newStage > target.stage) {
        soundFx.playUnlockOrEvolve();
      } else {
        soundFx.playHeal();
      }
      return {
        ...prev,
        coins: prev.coins - cost,
        ownedCreatures: prev.ownedCreatures.map((c) =>
          c.creatureId === creatureId ? { ...c, level: newLevel, stage: newStage } : c
        ),
      };
    });
  };

  const handleToggleCardInDeck = (cardId: string) => {
    setProgress((prev) => {
      if (!prev) return prev;
      const equipped = prev.equippedDeckIds.includes(cardId);
      if (equipped) {
        if (prev.equippedDeckIds.length <= 1) return prev;
        return {
          ...prev,
          equippedDeckIds: prev.equippedDeckIds.filter((id) => id !== cardId),
        };
      }
      const nextDeck =
        prev.equippedDeckIds.length >= 4
          ? [...prev.equippedDeckIds.slice(1), cardId]
          : [...prev.equippedDeckIds, cardId];
      return { ...prev, equippedDeckIds: nextDeck };
    });
  };

  const handleResetProgress = () => {
    progressStorage.clear();
    setProgress(null);
    setScreen('WELCOME');
  };

  const currentIdx = CHALLENGES.findIndex((c) => c.id === activeChallenge.id);
  const nextChallenge =
    currentIdx >= 0 && currentIdx + 1 < CHALLENGES.length ? CHALLENGES[currentIdx + 1] : null;

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-slate-900 flex flex-col">
      {/* Strict 3-Zone Top Bar */}
      <header className="bg-white/95 backdrop-blur-xs border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <button
            type="button"
            onClick={() => setScreen('WORLD_MAP')}
            className="font-display text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            CodeQuest
          </button>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setScreen('WORLD_MAP');
              }}
              className={`whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors ${
                screen === 'WORLD_MAP' ? 'text-emerald-700 underline underline-offset-8 decoration-2' : ''
              }`}
            >
              World Map
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setScreen('COLLECTION');
              }}
              className={`whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors ${
                screen === 'COLLECTION' ? 'text-emerald-700 underline underline-offset-8 decoration-2' : ''
              }`}
            >
              Creatures
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setScreen('DECK');
              }}
              className={`whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors ${
                screen === 'DECK' ? 'text-emerald-700 underline underline-offset-8 decoration-2' : ''
              }`}
            >
              Action Deck
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setScreen('ACHIEVEMENTS');
              }}
              className={`whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors ${
                screen === 'ACHIEVEMENTS' ? 'text-emerald-700 underline underline-offset-8 decoration-2' : ''
              }`}
            >
              Achievements
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setGlobalBuddyOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-display font-bold whitespace-nowrap shrink-0 transition-colors inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              Code Buddy
            </button>
          </div>
        </div>
      </header>

      {/* Adventurer Workspace Toolbar */}
      <div className="bg-[#F4EFE4] border-b border-amber-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2.5 text-slate-700 tabular-nums">
            <span className="font-display font-bold text-slate-900">{progress.username}</span>
            <span aria-hidden="true">·</span>
            <span>Level {progress.level}</span>
            <span aria-hidden="true">·</span>
            <span>{progress.xp} XP</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-semibold text-amber-800">
              <Coins className="w-3.5 h-3.5 text-amber-600" />
              {progress.coins}
            </span>
            <span aria-hidden="true">·</span>
            {authUser ? (
              <span className="inline-flex items-center gap-1 text-emerald-800 font-medium">
                {cloudError ? (
                  <CloudOff className="w-3.5 h-3.5 text-amber-700" />
                ) : (
                  <Cloud className="w-3.5 h-3.5 text-emerald-600" />
                )}
                {authUser.email ?? 'Cloud Synced'}
              </span>
            ) : (
              <span className="text-slate-600 font-medium">Guest Mode (Local Save)</span>
            )}
          </div>

          {/* Mobile quick nav */}
          <div className="flex md:hidden items-center gap-3 text-xs font-semibold text-slate-700">
            <button type="button" onClick={() => setScreen('WORLD_MAP')}>Map</button>
            <button type="button" onClick={() => setScreen('COLLECTION')}>Creatures</button>
            <button type="button" onClick={() => setScreen('DECK')}>Deck</button>
            <button type="button" onClick={() => setScreen('ACHIEVEMENTS')}>Badges</button>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-0.5 bg-white border border-slate-200 rounded-lg">
              <button
                type="button"
                onClick={() => handleSwitchLanguage('python')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                  progress.activeLanguage === 'python'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Python
              </button>
              <button
                type="button"
                onClick={() => handleSwitchLanguage('cpp')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                  progress.activeLanguage === 'cpp'
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                C++
              </button>
            </div>

            <AudioControls compact />

            {authUser ? (
              <button
                type="button"
                onClick={handleSignOut}
                title="Sign out"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-rose-700 font-semibold"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setGuestMode(false);
                }}
                title="Sign in to sync your save across devices"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In &amp; Sync</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleResetProgress}
              title="Start new adventure"
              className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-rose-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Transient Cloud Sync / Migration Banner */}
      {(syncNotice || cloudError) && (
        <div
          className={`px-4 py-2 text-xs font-medium text-center border-b ${
            syncNotice
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          {syncNotice ?? cloudError}
        </div>
      )}

      {/* Active Game Screen */}
      <main className="flex-1">
        {screen === 'WORLD_MAP' && (
          <WorldMapView
            progress={progress}
            onStartChallenge={handleStartChallenge}
            onStartBattleDirectly={handleStartBattleDirectly}
          />
        )}

        {screen === 'FIELD_GUIDE' && (
          <FieldGuideView
            challenge={activeChallenge}
            language={progress.activeLanguage}
            isLessonCompleted={isLessonCompleted(progress, activeChallenge.id)}
            onSwitchLanguage={handleSwitchLanguage}
            onCompleteLesson={handleCompleteLesson}
            onContinueToBattle={() => setScreen('BATTLE')}
            onBackToMap={() => setScreen('WORLD_MAP')}
          />
        )}

        {screen === 'BATTLE' && (
          <BattleArena
            key={`${activeChallenge.id}-${progress.activeLanguage}`}
            challenge={activeChallenge}
            progress={progress}
            onSwitchLanguage={handleSwitchLanguage}
            onVictory={handleBattleVictory}
            onDefeat={() => {
              soundFx.playDefeat();
              setScreen('DEFEAT');
            }}
            onExitToMap={() => setScreen('WORLD_MAP')}
          />
        )}

        {screen === 'VICTORY' && victorySummary && (
          <VictoryView
            challenge={victorySummary.challenge}
            rating={victorySummary.rating}
            xpEarned={victorySummary.xpEarned}
            coinsEarned={victorySummary.coinsEarned}
            unlockedCreatureId={victorySummary.unlockedCreatureId}
            unlockedCardId={victorySummary.unlockedCardId}
            newlyUnlockedAchievements={victorySummary.newlyUnlockedAchievements}
            hasNextChallenge={Boolean(nextChallenge)}
            onNextChallenge={() => {
              if (nextChallenge) {
                setActiveChallenge(nextChallenge);
                setScreen('FIELD_GUIDE');
              }
            }}
            onBackToMap={() => setScreen('WORLD_MAP')}
          />
        )}

        {screen === 'DEFEAT' && (
          <DefeatView
            challenge={activeChallenge}
            onRetry={() => setScreen('BATTLE')}
            onReviewGuide={() => setScreen('FIELD_GUIDE')}
            onBackToMap={() => setScreen('WORLD_MAP')}
          />
        )}

        {screen === 'COLLECTION' && (
          <CreatureCollectionView
            progress={progress}
            onToggleTeamMember={handleToggleTeamMember}
            onUpgradeCreature={handleUpgradeCreature}
          />
        )}

        {screen === 'DECK' && (
          <DeckView progress={progress} onToggleCardInDeck={handleToggleCardInDeck} />
        )}

        {screen === 'ACHIEVEMENTS' && <AchievementsView progress={progress} />}
      </main>

      {/* Global Code Buddy Drawer (when opened outside battle) */}
      <CodeBuddyDrawer
        isOpen={globalBuddyOpen}
        onClose={() => setGlobalBuddyOpen(false)}
        language={progress.activeLanguage}
        experienceLevel={progress.experienceLevel}
        worldTitle={`World ${activeChallenge.worldId}`}
        lessonTitle={
          progress.activeLanguage === 'python'
            ? activeChallenge.python.fieldGuide.conceptTitle
            : activeChallenge.cpp.fieldGuide.conceptTitle
        }
        challengeTitle={activeChallenge.objectiveTitle}
        challengeObjective={activeChallenge.objectiveDescription}
        playerCode=""
        executionOutput=""
        executionError=""
      />
    </div>
  );
}
