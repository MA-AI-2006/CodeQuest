import React from 'react';
import { ArrowUpCircle, CheckCircle2, Coins, Lock, Shield, Sparkles, Swords } from 'lucide-react';
import { CREATURES } from '../data/creatures';
import { CreatureSprite } from './CreatureSprite';
import type { PlayerProgress } from '../types/game';

interface CreatureCollectionViewProps {
  progress: PlayerProgress;
  onToggleTeamMember: (creatureId: string) => void;
  onUpgradeCreature: (creatureId: string) => void;
}

export const CreatureCollectionView: React.FC<CreatureCollectionViewProps> = ({
  progress,
  onToggleTeamMember,
  onUpgradeCreature,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Creature Collection
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            {progress.ownedCreatures.length} of {CREATURES.length} creatures unlocked · Select up to
            3 creatures for your Battle Team.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-4 py-2 rounded-xl self-start tabular-nums">
          <Coins className="w-4 h-4 text-amber-600" />
          <span>{progress.coins} Coins available for training</span>
        </div>
      </div>

      {/* Active Battle Team Bar */}
      <div className="p-5 rounded-2xl bg-white border border-emerald-200 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-slate-900 text-base">
            Active Battle Team ({progress.activeTeamIds.length} / 3)
          </h2>
          <span className="text-xs text-slate-500">First slot enters battles first</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {progress.activeTeamIds.map((id, idx) => {
            const def = CREATURES.find((c) => c.id === id);
            const owned = progress.ownedCreatures.find((o) => o.creatureId === id);
            if (!def || !owned) return null;
            return (
              <div
                key={id}
                className="p-3 rounded-xl bg-[#FAF8F3] border border-slate-200 flex items-center gap-3"
              >
                <CreatureSprite
                  creatureId={def.id}
                  element={def.element}
                  stage={owned.stage}
                  size={64}
                />
                <div className="min-w-0">
                  <div className="text-[11px] text-emerald-700 font-bold">Slot {idx + 1}</div>
                  <div className="font-display font-bold text-slate-900 text-sm truncate">
                    {def.evolutions[owned.stage - 1]}
                  </div>
                  <div className="text-xs text-slate-600 tabular-nums">
                    Lv.{owned.level} · Stage {owned.stage}/3
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* All 12 Creatures Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CREATURES.map((creature) => {
          const owned = progress.ownedCreatures.find((o) => o.creatureId === creature.id);
          const inTeam = progress.activeTeamIds.includes(creature.id);
          const stage = owned?.stage ?? 1;
          const level = owned?.level ?? 1;
          const trainCost = level * 30;
          const canTrain = Boolean(owned && progress.coins >= trainCost);
          const displayName = creature.evolutions[stage - 1];

          return (
            <div
              key={creature.id}
              className={`p-5 rounded-2xl border flex flex-col justify-between gap-4 transition-all ${
                owned
                  ? 'bg-white border-slate-200'
                  : 'bg-slate-100/80 border-slate-200/80 opacity-80'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-500">
                      <span>{creature.element} Element</span>
                      {owned && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="tabular-nums">
                            Lv.{level} · Stage {stage}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                      {displayName}
                    </h3>
                  </div>

                  {owned ? (
                    inTeam && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <Lock className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </div>

                <div className="py-2 flex justify-center bg-[#FAF8F3] rounded-xl border border-slate-100">
                  <div className={owned ? '' : 'grayscale opacity-50'}>
                    <CreatureSprite
                      creatureId={creature.id}
                      element={creature.element}
                      stage={stage}
                      size={112}
                    />
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{creature.lore}</p>

                <div className="grid grid-cols-3 gap-2 text-center text-xs tabular-nums">
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                    <div className="text-slate-500">HP</div>
                    <div className="font-bold text-slate-900">
                      {creature.baseHp + (level - 1) * 14}
                    </div>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                    <div className="text-slate-500 inline-flex items-center gap-0.5">
                      <Swords className="w-3 h-3" /> ATK
                    </div>
                    <div className="font-bold text-slate-900">
                      {creature.baseAttack + (level - 1) * 3}
                    </div>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                    <div className="text-slate-500 inline-flex items-center gap-0.5">
                      <Shield className="w-3 h-3" /> DEF
                    </div>
                    <div className="font-bold text-slate-900">
                      {creature.baseDefense + (level - 1) * 2}
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-700 bg-amber-50/60 border border-amber-100 rounded-xl p-2.5">
                  <span className="font-bold inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    {creature.specialName}:
                  </span>{' '}
                  {creature.specialDesc}
                </div>
              </div>

              {owned ? (
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onToggleTeamMember(creature.id)}
                    className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors ${
                      inTeam
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800 hover:bg-emerald-100'
                        : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {inTeam ? 'In Battle Team' : 'Add to Team'}
                  </button>
                  <button
                    type="button"
                    disabled={!canTrain}
                    onClick={() => onUpgradeCreature(creature.id)}
                    className="py-2.5 px-3 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white transition-colors disabled:opacity-45 inline-flex items-center gap-1 tabular-nums"
                  >
                    <ArrowUpCircle className="w-3.5 h-3.5" />
                    {level === 2 || level === 5 ? 'Evolve' : 'Train'} ({trainCost}c)
                  </button>
                </div>
              ) : (
                <div className="py-2.5 px-3 rounded-xl bg-slate-200/70 text-slate-600 text-xs font-semibold text-center">
                  Unlock: {creature.unlockHint}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
