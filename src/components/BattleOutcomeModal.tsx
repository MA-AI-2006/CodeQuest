import React from 'react';
import { ArrowRight, Award, Coins, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { getCreatureById } from '../data/creatures';
import { getCardById, ACHIEVEMENTS } from '../data/cards';
import { CreatureSprite } from './CreatureSprite';
import type { BattleChallenge, EfficiencyRating } from '../types/game';

interface VictoryViewProps {
  challenge: BattleChallenge;
  rating: EfficiencyRating;
  xpEarned: number;
  coinsEarned: number;
  unlockedCreatureId?: string;
  unlockedCardId?: string;
  newlyUnlockedAchievements: string[];
  hasNextChallenge: boolean;
  onNextChallenge: () => void;
  onBackToMap: () => void;
}

export const VictoryView: React.FC<VictoryViewProps> = ({
  challenge,
  rating,
  xpEarned,
  coinsEarned,
  unlockedCreatureId,
  unlockedCardId,
  newlyUnlockedAchievements,
  hasNextChallenge,
  onNextChallenge,
  onBackToMap,
}) => {
  const newCreature = unlockedCreatureId ? getCreatureById(unlockedCreatureId) : null;
  const newCard = unlockedCardId ? getCardById(unlockedCardId) : null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="rounded-3xl bg-white border border-amber-200 shadow-lg p-6 sm:p-8 space-y-6 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 mx-auto">
          <Trophy className="w-8 h-8" />
        </div>

        <div>
          <p className="text-xs font-bold text-emerald-700">
            Victory in {challenge.regionName} · {rating}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
            {challenge.enemyName} Defeated!
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Your code powered your creature to victory and unlocked new mastery rewards.
          </p>
        </div>

        {/* XP & Coins */}
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
            <div className="text-xs font-semibold text-emerald-800">Player &amp; Team XP</div>
            <div className="font-display text-2xl font-extrabold text-emerald-900 mt-1 tabular-nums">
              +{xpEarned} XP
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <div className="text-xs font-semibold text-amber-800 flex items-center justify-center gap-1">
              <Coins className="w-3.5 h-3.5" /> Coins Earned
            </div>
            <div className="font-display text-2xl font-extrabold text-amber-900 mt-1 tabular-nums">
              +{coinsEarned}
            </div>
          </div>
        </div>

        {/* Unlocks */}
        {(newCreature || newCard || newlyUnlockedAchievements.length > 0) && (
          <div className="space-y-3 text-left pt-2">
            <h2 className="font-display text-sm font-bold text-slate-700 text-center">
              New Unlocks
            </h2>

            {newCreature && (
              <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-emerald-200 flex items-center gap-4">
                <CreatureSprite
                  creatureId={newCreature.id}
                  element={newCreature.element}
                  size={72}
                />
                <div>
                  <div className="text-xs font-bold text-emerald-700">New Creature Joined!</div>
                  <div className="font-display font-bold text-slate-900 text-base">
                    {newCreature.name} ({newCreature.element})
                  </div>
                  <div className="text-xs text-slate-600">{newCreature.lore}</div>
                </div>
              </div>
            )}

            {newCard && (
              <div className="p-4 rounded-2xl bg-violet-50/70 border border-violet-200 flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-violet-600 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-violet-700">New Action Card Unlocked</div>
                  <div className="font-display font-bold text-slate-900 text-sm">
                    {newCard.name} — {newCard.concept}
                  </div>
                </div>
              </div>
            )}

            {newlyUnlockedAchievements.map((achId) => {
              const ach = ACHIEVEMENTS.find((a) => a.id === achId);
              if (!ach) return null;
              return (
                <div
                  key={ach.id}
                  className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-center gap-3"
                >
                  <Award className="w-5 h-5 text-amber-600 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-amber-800">Achievement Earned</div>
                    <div className="font-display font-bold text-slate-900 text-sm">
                      {ach.title} — {ach.description}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button
            type="button"
            onClick={onBackToMap}
            className="px-6 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-display font-bold text-sm"
          >
            Return to Map
          </button>
          {hasNextChallenge && (
            <button
              type="button"
              onClick={onNextChallenge}
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2"
            >
              Next Region
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface DefeatViewProps {
  challenge: BattleChallenge;
  onRetry: () => void;
  onReviewGuide: () => void;
  onBackToMap: () => void;
}

export const DefeatView: React.FC<DefeatViewProps> = ({
  challenge,
  onRetry,
  onReviewGuide,
  onBackToMap,
}) => {
  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-12">
      <div className="rounded-3xl bg-white border border-rose-200 shadow-lg p-8 text-center space-y-5">
        <img
          src="/src/assets/images/code_buddy_portrait_1795968037337.jpg"
          alt="Code Buddy cheering you on"
          referrerPolicy="no-referrer"
          className="w-20 h-20 rounded-2xl object-cover border border-amber-200 mx-auto"
        />
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Your Team Needs a Rest!
          </h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            {challenge.enemyName} was tough this round, but every coder learns by iterating. Heal up
            and jump right back in!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button
            type="button"
            onClick={onRetry}
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Retry Battle
          </button>
          <button
            type="button"
            onClick={onReviewGuide}
            className="px-5 py-3 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-display font-bold text-sm"
          >
            Review Field Guide
          </button>
          <button
            type="button"
            onClick={onBackToMap}
            className="px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-display font-bold text-sm"
          >
            World Map
          </button>
        </div>
      </div>
    </div>
  );
};
