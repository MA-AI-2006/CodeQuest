import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Lock, MapPin, Swords } from 'lucide-react';
import { CHALLENGES, WORLDS } from '../data/curriculum';
import { getCreatureById } from '../data/creatures';
import { isLessonCompleted } from '../services/curriculumEngine';
import { soundFx } from '../services/sound';
import { CreatureSprite } from './CreatureSprite';
import type { BattleChallenge, PlayerProgress } from '../types/game';

interface WorldMapViewProps {
  progress: PlayerProgress;
  onStartChallenge: (challenge: BattleChallenge) => void;
  onStartBattleDirectly?: (challenge: BattleChallenge) => void;
}

export const WorldMapView: React.FC<WorldMapViewProps> = ({
  progress,
  onStartChallenge,
  onStartBattleDirectly,
}) => {
  const completedIds = progress.progressByLang[progress.activeLanguage].completedChallengeIds;

  // Determine the highest unlocked region index
  const firstUncompletedIdx = CHALLENGES.findIndex((c) => !completedIds.includes(c.id));
  const maxUnlockedIndex = firstUncompletedIdx === -1 ? CHALLENGES.length - 1 : firstUncompletedIdx;

  const [selectedId, setSelectedId] = useState<string>(
    CHALLENGES[Math.min(maxUnlockedIndex, CHALLENGES.length - 1)].id
  );
  const [worldFilter, setWorldFilter] = useState<0 | 1 | 2 | 3>(0);

  const selectedChallenge = CHALLENGES.find((c) => c.id === selectedId) ?? CHALLENGES[0];
  const selectedIndex = CHALLENGES.findIndex((c) => c.id === selectedChallenge.id);
  const isSelectedUnlocked = selectedIndex <= maxUnlockedIndex;
  const isSelectedCompleted = completedIds.includes(selectedChallenge.id);
  const isSelectedLessonDone = isLessonCompleted(progress, selectedChallenge.id);
  const selectedEnemy = getCreatureById(selectedChallenge.enemyCreatureId);
  const selectedWorld = WORLDS.find((w) => w.id === selectedChallenge.worldId) ?? WORLDS[0];

  const visibleChallenges =
    worldFilter === 0 ? CHALLENGES : CHALLENGES.filter((c) => c.worldId === worldFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* World Selector Strip */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Adventure World Map
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            {completedIds.length} of {CHALLENGES.length} regions conquered in{' '}
            <strong className="text-slate-900">
              {progress.activeLanguage === 'python' ? 'Python' : 'C++'}
            </strong>
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl self-start">
          {(
            [
              { id: 0, label: 'All Realms' },
              { id: 1, label: 'Fundamentals' },
              { id: 2, label: 'OOP Kingdom' },
              { id: 3, label: 'Algorithms' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundFx.playClick();
                setWorldFilter(tab.id);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                worldFilter === tab.id
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Map + Selected Region Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Panoramic Map */}
        <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-amber-200/80 bg-amber-50 shadow-sm min-h-[380px] sm:min-h-[460px]">
          <img
            src="/src/assets/images/world_map_panorama_1795968035042.jpg"
            alt="CodeQuest interactive fantasy world map showing all three realms"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/20 pointer-events-none" />

          {/* Realm Labels */}
          <div className="hidden sm:flex justify-between absolute top-3 inset-x-4 pointer-events-none">
            <span className="text-xs font-display font-bold text-white bg-slate-900/60 backdrop-blur-xs px-3 py-1 rounded-lg">
              1. Fundamentals Realm
            </span>
            <span className="text-xs font-display font-bold text-white bg-slate-900/60 backdrop-blur-xs px-3 py-1 rounded-lg">
              2. OOP Kingdom
            </span>
            <span className="text-xs font-display font-bold text-white bg-slate-900/60 backdrop-blur-xs px-3 py-1 rounded-lg">
              3. Algorithm Frontier
            </span>
          </div>

          {/* Clickable Region Pins */}
          {visibleChallenges.map((challenge) => {
            const idx = CHALLENGES.findIndex((c) => c.id === challenge.id);
            const unlocked = idx <= maxUnlockedIndex;
            const completed = completedIds.includes(challenge.id);
            const isSelected = challenge.id === selectedId;
            const isBoss =
              challenge.encounterType === 'boss' || challenge.encounterType === 'miniboss';

            return (
              <button
                key={challenge.id}
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setSelectedId(challenge.id);
                }}
                title={`${challenge.regionName}: ${challenge.objectiveTitle}`}
                style={{
                  left: `${challenge.mapCoords.x}%`,
                  top: `${challenge.mapCoords.y}%`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-transform ${
                  isSelected ? 'scale-125 z-20' : 'hover:scale-110 z-10'
                }`}
              >
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 shadow-md transition-colors ${
                    completed
                      ? 'bg-emerald-500 border-white text-white'
                      : unlocked
                        ? isBoss
                          ? 'bg-amber-500 border-white text-white'
                          : 'bg-cyan-500 border-white text-white'
                        : 'bg-slate-600/90 border-slate-300 text-slate-200'
                  } ${isSelected ? 'ring-4 ring-white/80' : ''}`}
                >
                  {completed ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : unlocked ? (
                    isBoss ? (
                      <Swords className="w-4 h-4" />
                    ) : (
                      <MapPin className="w-4 h-4" />
                    )
                  ) : (
                    <Lock className="w-4 h-4" />
                  )}
                </div>
                <span className="hidden md:block mt-1 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[10px] font-semibold whitespace-nowrap opacity-90 group-hover:opacity-100">
                  {challenge.regionOrder}. {challenge.regionName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Region Mission Card */}
        <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  {selectedWorld.name} · Region {selectedChallenge.regionOrder}
                </span>
                <span
                  className={`font-semibold ${
                    isSelectedLessonDone ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {isSelectedLessonDone ? 'Lesson Mastered' : 'Study Required'}
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                {selectedChallenge.regionName}
              </h2>
              <p className="text-sm font-medium text-teal-700 mt-0.5">
                {selectedChallenge.objectiveTitle}
              </p>
            </div>

            {/* Opponent Preview */}
            <div className="p-4 rounded-xl bg-[#FAF8F3] border border-slate-200 flex items-center gap-4">
              <CreatureSprite
                creatureId={selectedEnemy.id}
                element={selectedEnemy.element}
                size={84}
                facing="left"
              />
              <div className="min-w-0">
                <div className="text-xs text-slate-500">
                  {selectedChallenge.encounterType.toUpperCase()} · Lv.{' '}
                  {selectedChallenge.enemyLevel}
                </div>
                <div className="font-display font-bold text-slate-900 text-base truncate">
                  {selectedChallenge.enemyName}
                </div>
                <div className="text-xs text-slate-600 mt-0.5 tabular-nums">
                  HP {selectedChallenge.enemyMaxHp} · ATK {selectedChallenge.enemyAttack}
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {selectedChallenge.objectiveDescription}
            </p>

            {/* Rewards Summary */}
            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 tabular-nums">
              <span>Reward: +{selectedChallenge.rewardXp} XP</span>
              <span aria-hidden="true">·</span>
              <span>+{selectedChallenge.rewardCoins} Coins</span>
              {selectedChallenge.unlockCreatureId && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-700 font-semibold">
                    Unlocks {getCreatureById(selectedChallenge.unlockCreatureId).name}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="space-y-2 pt-2">
            {isSelectedUnlocked ? (
              <>
                <button
                  type="button"
                  onClick={() => onStartChallenge(selectedChallenge)}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  {isSelectedLessonDone
                    ? 'Review Field Guide Lesson'
                    : 'Study Field Guide & Unlock Battle'}
                </button>
                {isSelectedLessonDone && onStartBattleDirectly && (
                  <button
                    type="button"
                    onClick={() => onStartBattleDirectly(selectedChallenge)}
                    className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-display font-bold text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <Swords className="w-4 h-4" />
                    {isSelectedCompleted ? 'Replay Region Battle' : 'Enter Battle Arena'}
                  </button>
                )}
              </>
            ) : (
              <div className="w-full py-3 px-4 rounded-xl bg-slate-100 text-slate-500 font-semibold text-sm flex items-center justify-center gap-2">
                <Lock className="w-4 h-4" />
                Complete Region {selectedChallenge.regionOrder - 1} to Unlock
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Region Quick Path List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {visibleChallenges.map((c) => {
          const idx = CHALLENGES.findIndex((item) => item.id === c.id);
          const unlocked = idx <= maxUnlockedIndex;
          const completed = completedIds.includes(c.id);
          const rating = progress.progressByLang[progress.activeLanguage].masteredRatings[c.id];

          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                selectedId === c.id
                  ? 'border-emerald-500 bg-white ring-2 ring-emerald-500/20'
                  : 'border-slate-200 bg-white/80 hover:bg-white'
              } ${!unlocked ? 'opacity-65' : ''}`}
            >
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  W{c.worldId} · Region {c.regionOrder}
                </span>
                {completed ? (
                  <span className="text-emerald-700 font-semibold">{rating || 'Cleared'}</span>
                ) : unlocked ? (
                  <span className="text-cyan-700 font-semibold">
                    {isLessonCompleted(progress, c.id) ? 'Battle Ready' : 'Lesson Next'}
                  </span>
                ) : (
                  <span>Locked</span>
                )}
              </div>
              <div className="font-display font-bold text-slate-900 text-sm mt-1 truncate">
                {c.regionName}
              </div>
              <div className="text-xs text-slate-600 truncate mt-0.5">
                {progress.activeLanguage === 'python'
                  ? c.python.fieldGuide.conceptTitle
                  : c.cpp.fieldGuide.conceptTitle}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
