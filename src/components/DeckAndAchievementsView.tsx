import React from 'react';
import { Award, CheckCircle2, Flame, Heart, Lock, Shield, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS, ACTION_CARDS } from '../data/cards';
import {
  CONCEPT_SEQUENCE,
  getCurriculumSnapshot,
  isCardEligibleForSnapshot,
} from '../services/curriculumEngine';
import type { PlayerProgress } from '../types/game';

interface DeckViewProps {
  progress: PlayerProgress;
  onToggleCardInDeck: (cardId: string) => void;
}

export const DeckView: React.FC<DeckViewProps> = ({ progress, onToggleCardInDeck }) => {
  const snapshot = getCurriculumSnapshot(progress);
  const eligibleCount = ACTION_CARDS.filter((card) =>
    isCardEligibleForSnapshot(card, snapshot, progress)
  ).length;
  const activeEquippedEligible = progress.equippedDeckIds.filter((id) => {
    const found = ACTION_CARDS.find((c) => c.id === id);
    return found ? isCardEligibleForSnapshot(found, snapshot, progress) : false;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Action Card Deck
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            {activeEquippedEligible.length} / 4 curriculum-ready cards equipped ·{' '}
            {eligibleCount} of {ACTION_CARDS.length} cards unlocked through Level{' '}
            {snapshot.highestUnlockedLevel} ({progress.activeLanguage === 'python' ? 'Python' : 'C++'})
          </p>
        </div>

        <div className="text-xs text-slate-600 bg-white border border-slate-200 rounded-xl px-4 py-2.5">
          Curriculum Mastery: <strong>{snapshot.completedConcepts.length}</strong> /{' '}
          {CONCEPT_SEQUENCE.length} concepts · Current Tier:{' '}
          <strong className="text-emerald-700">
            {CONCEPT_SEQUENCE[snapshot.highestUnlockedLevel - 1]?.title ?? 'Master'}
          </strong>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACTION_CARDS.map((card) => {
          const unlocked = isCardEligibleForSnapshot(card, snapshot, progress);
          const equipped = unlocked && progress.equippedDeckIds.includes(card.id);

          return (
            <div
              key={card.id}
              className={`p-5 rounded-2xl border flex flex-col justify-between gap-4 ${
                unlocked ? 'bg-white border-slate-200' : 'bg-slate-100 border-slate-200 opacity-80'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {card.difficulty} · {card.element}
                  </span>
                  <span className="font-mono font-bold text-amber-700">
                    {card.energyCost} Energy
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {card.category === 'heal' ? (
                    <Heart className="w-5 h-5 text-emerald-600" />
                  ) : card.category === 'shield' ? (
                    <Shield className="w-5 h-5 text-cyan-600" />
                  ) : card.category === 'special' || card.category === 'buff' ? (
                    <Sparkles className="w-5 h-5 text-violet-600" />
                  ) : (
                    <Flame className="w-5 h-5 text-orange-500" />
                  )}
                  <h2 className="font-display text-lg font-bold text-slate-900">{card.name}</h2>
                </div>

                <p className="text-xs font-semibold text-teal-700">
                  Concept: {card.concept} (Lv.{card.requiredLevel}+)
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">{card.shortObjective}</p>
              </div>

              {unlocked ? (
                <button
                  type="button"
                  onClick={() => onToggleCardInDeck(card.id)}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold border transition-colors inline-flex items-center justify-center gap-1.5 ${
                    equipped
                      ? 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {equipped && <CheckCircle2 className="w-4 h-4" />}
                  {equipped ? 'Equipped in Battle Deck' : 'Equip Card'}
                </button>
              ) : (
                <div className="w-full py-2.5 px-4 rounded-xl bg-slate-200 text-slate-600 text-xs font-semibold flex items-center justify-center gap-1.5 text-center">
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>{card.unlockRequirement}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface AchievementsViewProps {
  progress: PlayerProgress;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({ progress }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Adventurer Achievements
        </h1>
        <p className="text-sm text-slate-600 mt-0.5">
          {progress.unlockedAchievementIds.length} of {ACHIEVEMENTS.length} badges earned across
          Python and C++.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ACHIEVEMENTS.map((ach) => {
          const unlocked = progress.unlockedAchievementIds.includes(ach.id);
          return (
            <div
              key={ach.id}
              className={`p-5 rounded-2xl border flex items-start gap-4 ${
                unlocked
                  ? 'bg-white border-amber-300 shadow-xs'
                  : 'bg-slate-100/80 border-slate-200 opacity-75'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  unlocked ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-500'
                }`}
              >
                <Award className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-slate-500">
                  {ach.category} · +{ach.rewardCoins} Coins
                </div>
                <h2 className="font-display font-bold text-slate-900 text-base mt-0.5">
                  {ach.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1">{ach.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
