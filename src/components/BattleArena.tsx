import React, { useEffect, useRef, useState } from 'react';
import Editor from '@monaco-editor/react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Flame,
  Heart,
  HelpCircle,
  Loader2,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Swords,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import { WORLDS } from '../data/curriculum';
import { getCreatureById } from '../data/creatures';
import { codeExecutor, type RuntimeStatus } from '../services/codeExecutor';
import { getEligibleBattleCards } from '../services/curriculumEngine';
import { runAndValidateChallenge } from '../services/challengeValidator';
import { soundFx } from '../services/sound';
import { CreatureSprite } from './CreatureSprite';
import { BattleFxCanvas, type BattleFxEvent } from './BattleFxCanvas';
import { CodeBuddyDrawer } from './CodeBuddyDrawer';
import type {
  ActionCard,
  BattleChallenge,
  ChallengeValidationResult,
  CodeExecutionResult,
  EfficiencyRating,
  PlayerProgress,
  ProgrammingLanguage,
} from '../types/game';

interface BattleArenaProps {
  challenge: BattleChallenge;
  progress: PlayerProgress;
  onSwitchLanguage: (lang: ProgrammingLanguage) => void;
  onVictory: (summary: {
    rating: EfficiencyRating;
    damageDealt: number;
    turnsTaken: number;
    usedBugHunterCrit: boolean;
  }) => void;
  onDefeat: () => void;
  onExitToMap: () => void;
}

interface FloatingBanner {
  id: number;
  target: 'player' | 'enemy';
  text: string;
  tone: 'damage' | 'heal' | 'shield' | 'crit';
}

export const BattleArena: React.FC<BattleArenaProps> = ({
  challenge,
  progress,
  onSwitchLanguage,
  onVictory,
  onDefeat,
  onExitToMap,
}) => {
  const language = progress.activeLanguage;
  const world = WORLDS.find((w) => w.id === challenge.worldId) ?? WORLDS[0];
  const enemyDef = getCreatureById(challenge.enemyCreatureId);

  // Player active team state
  const teamIds = progress.activeTeamIds.length > 0 ? progress.activeTeamIds : ['pyrokit'];
  const [activeTeamIdx, setActiveTeamIdx] = useState(0);
  const activeOwned =
    progress.ownedCreatures.find((c) => c.creatureId === teamIds[activeTeamIdx]) ??
    progress.ownedCreatures[0];
  const playerDef = getCreatureById(activeOwned.creatureId);

  const playerMaxHp = playerDef.baseHp + (activeOwned.level - 1) * 14;
  const [teamHps, setTeamHps] = useState<number[]>(() =>
    teamIds.map((id) => {
      const def = getCreatureById(id);
      const owned = progress.ownedCreatures.find((c) => c.creatureId === id);
      return def.baseHp + ((owned?.level ?? 1) - 1) * 14;
    })
  );
  const playerHp = teamHps[activeTeamIdx] ?? playerMaxHp;

  const [enemyHp, setEnemyHp] = useState(challenge.enemyMaxHp);
  const [playerShield, setPlayerShield] = useState(0);
  const [energy, setEnergy] = useState(3);
  const maxEnergy = 3;
  const [turnPhase, setTurnPhase] = useState<'player' | 'animating' | 'enemy'>('player');
  const [turnsTaken, setTurnsTaken] = useState(0);
  const [bestRating, setBestRating] = useState<EfficiencyRating>('NORMAL HIT');
  const [totalDamage, setTotalDamage] = useState(0);
  const [battleLog, setBattleLog] = useState<string>(
    `${challenge.enemyName} challenges you! Pick an Action Card below to write code and battle.`
  );

  // Animations & FX
  const [playerAnim, setPlayerAnim] = useState<'idle' | 'attack' | 'hit' | 'shield' | 'victory'>('idle');
  const [enemyAnim, setEnemyAnim] = useState<'idle' | 'attack' | 'hit' | 'shield' | 'victory'>('idle');
  const [fxEvent, setFxEvent] = useState<BattleFxEvent | null>(null);
  const [floating, setFloating] = useState<FloatingBanner[]>([]);

  // Deck & Sliding Coding Panel — strictly filtered by curriculum progression
  const deckCards: ActionCard[] = getEligibleBattleCards(progress, challenge);

  const [selectedCard, setSelectedCard] = useState<ActionCard | null>(null);
  const [code, setCode] = useState<string>('');
  const [isRunning, setIsRunning] = useState(false);
  const [execResult, setExecResult] = useState<CodeExecutionResult | null>(null);
  const [validation, setValidation] = useState<ChallengeValidationResult | null>(null);
  const [runtimeStatus, setRuntimeStatus] = useState<RuntimeStatus>({
    phase: 'idle',
    message: '',
  });
  const [buddyOpen, setBuddyOpen] = useState(false);
  const fxCounter = useRef(1);

  // Warm up active runtime when entering battle
  useEffect(() => {
    const unsub = codeExecutor.subscribe((lang, status) => {
      if (lang === language) {
        setRuntimeStatus(status);
      }
    });
    codeExecutor.warmup(language);
    return unsub;
  }, [language]);

  // Build challenge spec for either the primary quest card OR any curriculum-eligible Action Card
  const getActiveCardChallenge = (card: ActionCard): BattleChallenge => {
    if (card.id === challenge.cardUsedId) {
      return challenge;
    }

    const activeSpec = language === 'python' ? card.python : card.cpp;
    return {
      ...challenge,
      objectiveTitle: activeSpec.objectiveTitle,
      objectiveDescription: activeSpec.objectiveDescription,
      python: {
        ...challenge.python,
        starterCode: card.python.starterCode,
        solutionCode: card.python.solutionCode,
        harnessCode: card.python.harnessCode,
        expectedStdoutIncludes: card.python.expectedStdoutIncludes,
        expectedLineCount: card.python.expectedLineCount,
        targetConceptPattern: card.python.targetConceptPattern,
        targetConceptName: card.python.targetConceptName,
        efficiencyTip: card.python.efficiencyTip,
      },
      cpp: {
        ...challenge.cpp,
        starterCode: card.cpp.starterCode,
        solutionCode: card.cpp.solutionCode,
        harnessCode: card.cpp.harnessCode,
        expectedStdoutIncludes: card.cpp.expectedStdoutIncludes,
        expectedLineCount: card.cpp.expectedLineCount,
        targetConceptPattern: card.cpp.targetConceptPattern,
        targetConceptName: card.cpp.targetConceptName,
        efficiencyTip: card.cpp.efficiencyTip,
      },
    };
  };

  const openCard = (card: ActionCard) => {
    if (turnPhase !== 'player' || energy < card.energyCost) return;
    soundFx.playCardSelect();
    const activeChallenge = getActiveCardChallenge(card);
    const spec = language === 'python' ? activeChallenge.python : activeChallenge.cpp;
    setSelectedCard(card);
    setCode(spec.starterCode);
    setExecResult(null);
    setValidation(null);
  };

  // Update starter code if user switches language while panel is open
  useEffect(() => {
    if (!selectedCard) return;
    const activeChallenge = getActiveCardChallenge(selectedCard);
    const spec = language === 'python' ? activeChallenge.python : activeChallenge.cpp;
    setCode(spec.starterCode);
    setExecResult(null);
    setValidation(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  const spawnFloating = (
    target: 'player' | 'enemy',
    text: string,
    tone: FloatingBanner['tone']
  ) => {
    const id = fxCounter.current++;
    setFloating((prev) => [...prev, { id, target, text, tone }]);
    window.setTimeout(() => {
      setFloating((prev) => prev.filter((f) => f.id !== id));
    }, 1100);
  };

  const triggerEnemyTurn = (currentPlayerHps: number[], currentShield: number, teamIndex: number) => {
    setTurnPhase('enemy');
    setEnemyAnim('attack');
    setBattleLog(`${challenge.enemyName} strikes back with ${challenge.enemyIntent}!`);

    window.setTimeout(() => {
      setEnemyAnim('idle');
      const rawDamage = challenge.enemyAttack;
      const blocked = Math.min(currentShield, rawDamage);
      const netDamage = Math.max(2, rawDamage - blocked);
      const nextShield = Math.max(0, currentShield - rawDamage);

      setPlayerAnim('hit');
      setFxEvent({
        id: fxCounter.current++,
        kind: 'enemyHit',
        element: enemyDef.element,
      });
      soundFx.playDamageReceived();
      spawnFloating(
        'player',
        blocked > 0 ? `-${netDamage} (${blocked} blocked)` : `-${netDamage}`,
        'damage'
      );

      const updatedHps = [...currentPlayerHps];
      const nextHp = Math.max(0, (updatedHps[teamIndex] ?? 0) - netDamage);
      updatedHps[teamIndex] = nextHp;
      setTeamHps(updatedHps);
      setPlayerShield(nextShield);

      window.setTimeout(() => {
        setPlayerAnim('idle');

        // Check if active creature fainted
        if (nextHp <= 0) {
          const aliveIdx = updatedHps.findIndex((hp) => hp > 0);
          if (aliveIdx === -1) {
            onDefeat();
            return;
          }
          setActiveTeamIdx(aliveIdx);
          setBattleLog(
            `${playerDef.name} fainted! ${getCreatureById(teamIds[aliveIdx]).name} leaps into the arena!`
          );
        }

        setEnergy((e) => Math.min(maxEnergy, e + 2));
        setTurnPhase('player');
      }, 450);
    }, 550);
  };

  const handleRunOnly = async () => {
    if (!selectedCard || isRunning) return;
    setIsRunning(true);
    setValidation(null);
    const activeChallenge = getActiveCardChallenge(selectedCard);
    const spec = language === 'python' ? activeChallenge.python : activeChallenge.cpp;
    const result = await codeExecutor.execute(language, code, spec.harnessCode);
    setExecResult(result);
    if (result.ok) soundFx.playCodeSuccess();
    else soundFx.playError();
    setIsRunning(false);
  };

  const handleRunAndCast = async () => {
    if (!selectedCard || isRunning || turnPhase !== 'player') return;
    setIsRunning(true);
    const activeChallenge = getActiveCardChallenge(selectedCard);
    const result = await runAndValidateChallenge(activeChallenge, language, code);
    setExecResult(result.execution);
    setValidation(result);
    setIsRunning(false);

    if (!result.passed) {
      soundFx.playError();
      return;
    }

    soundFx.playCodeSuccess();

    // Validated! Convert real code execution result into battle mechanics
    const nextTurnCount = turnsTaken + 1;
    setTurnsTaken(nextTurnCount);
    setEnergy((e) => Math.max(0, e - selectedCard.energyCost));
    setTurnPhase('animating');

    const rating = result.rating ?? 'NORMAL HIT';
    if (
      rating === 'CRITICAL HIT' ||
      (rating === 'SKILLED HIT' && bestRating === 'NORMAL HIT')
    ) {
      setBestRating(rating);
    }

    const isQuestCard = selectedCard.id === challenge.cardUsedId;
    const questPowerBonus = isQuestCard ? 1.55 : 1.0;
    const rawPower = Math.round(
      (selectedCard.basePower + activeOwned.level * 4) *
        result.ratingMultiplier *
        questPowerBonus
    );

    if (selectedCard.category === 'heal') {
      soundFx.playHeal();
      setPlayerAnim('shield');
      setFxEvent({ id: fxCounter.current++, kind: 'heal', element: 'Nature' });
      const healed = rawPower;
      const updated = [...teamHps];
      updated[activeTeamIdx] = Math.min(playerMaxHp, (updated[activeTeamIdx] ?? 0) + healed);
      setTeamHps(updated);
      spawnFloating('player', `+${healed} HP`, 'heal');
      setBattleLog(`${playerDef.name} cast ${selectedCard.name} (${rating}) and healed ${healed} HP!`);
      setSelectedCard(null);

      window.setTimeout(() => {
        setPlayerAnim('idle');
        triggerEnemyTurn(updated, playerShield, activeTeamIdx);
      }, 650);
      return;
    }

    if (selectedCard.category === 'shield' || selectedCard.category === 'buff') {
      soundFx.playShield();
      setPlayerAnim('shield');
      setFxEvent({ id: fxCounter.current++, kind: 'shield', element: selectedCard.element });
      const shieldGain = rawPower;
      const nextShield = playerShield + shieldGain;
      setPlayerShield(nextShield);
      spawnFloating('player', `+${shieldGain} Shield`, 'shield');

      // Elemental counter cards also deal counter damage!
      const counterDmg = Math.round(rawPower * 0.75);
      const nextEnemyHp = Math.max(0, enemyHp - counterDmg);
      setEnemyHp(nextEnemyHp);
      setTotalDamage((d) => d + counterDmg);
      spawnFloating('enemy', `-${counterDmg} (${rating})`, rating === 'CRITICAL HIT' ? 'crit' : 'damage');
      setBattleLog(
        `${playerDef.name} raised a ${shieldGain}-pt shield and countered for ${counterDmg} damage!`
      );
      setSelectedCard(null);

      window.setTimeout(() => {
        setPlayerAnim('idle');
        if (nextEnemyHp <= 0) {
          setPlayerAnim('victory');
          soundFx.playVictory();
          window.setTimeout(() => {
            onVictory({
              rating,
              damageDealt: totalDamage + counterDmg,
              turnsTaken: nextTurnCount,
              usedBugHunterCrit: rating === 'CRITICAL HIT',
            });
          }, 800);
        } else {
          triggerEnemyTurn(teamHps, nextShield, activeTeamIdx);
        }
      }, 700);
      return;
    }

    // Attack / Special Strike
    const isCrit = rating === 'CRITICAL HIT';
    if (selectedCard.category === 'special') {
      soundFx.playSpecialAbility();
    } else {
      soundFx.playStrike(isCrit);
    }
    setPlayerAnim('attack');
    setFxEvent({
      id: fxCounter.current++,
      kind: 'strike',
      element: selectedCard.element,
    });

    const nextEnemyHp = Math.max(0, enemyHp - rawPower);
    setTimeout(() => {
      setEnemyAnim('hit');
      setEnemyHp(nextEnemyHp);
      setTotalDamage((d) => d + rawPower);
      spawnFloating('enemy', `-${rawPower} ${isCrit ? 'CRIT!' : ''}`, isCrit ? 'crit' : 'damage');
      setBattleLog(
        `${playerDef.name} unleashed ${selectedCard.name} (${rating}) for ${rawPower} damage!`
      );
    }, 220);

    setSelectedCard(null);

    window.setTimeout(() => {
      setPlayerAnim('idle');
      setEnemyAnim('idle');
      if (nextEnemyHp <= 0) {
        setPlayerAnim('victory');
        soundFx.playVictory();
        window.setTimeout(() => {
          onVictory({
            rating,
            damageDealt: totalDamage + rawPower,
            turnsTaken: nextTurnCount,
            usedBugHunterCrit: rating === 'CRITICAL HIT' || bestRating === 'CRITICAL HIT',
          });
        }, 850);
      } else {
        triggerEnemyTurn(teamHps, playerShield, activeTeamIdx);
      }
    }, 750);
  };

  const handleRechargeTurn = () => {
    if (turnPhase !== 'player') return;
    setEnergy(maxEnergy);
    setBattleLog(`${playerDef.name} focused its energy and restored full stamina!`);
    triggerEnemyTurn(teamHps, playerShield, activeTeamIdx);
  };

  const activeCardChallenge = selectedCard ? getActiveCardChallenge(selectedCard) : challenge;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-4">
      {/* Compact Battle Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExitToMap}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Retreat to Map
        </button>

        <div className="text-xs font-medium text-slate-600">
          <span>{world.name}</span>
          <span aria-hidden="true"> · </span>
          <span className="font-semibold text-slate-900">{challenge.regionName}</span>
          <span aria-hidden="true"> · </span>
          <span>Turn {turnsTaken + 1}</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 p-0.5 bg-white border border-slate-200 rounded-lg">
            <button
              type="button"
              onClick={() => onSwitchLanguage('python')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                language === 'python'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Python
            </button>
            <button
              type="button"
              onClick={() => onSwitchLanguage('cpp')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                language === 'cpp'
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              C++
            </button>
          </div>
          <button
            type="button"
            onClick={() => setBuddyOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold border border-amber-300 transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Ask Code Buddy
          </button>
        </div>
      </div>

      {/* Main Layout: Arena + Optional Sliding Coding Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left/Top Battle Arena */}
        <div
          className={`${
            selectedCard ? 'lg:col-span-5' : 'lg:col-span-12'
          } flex flex-col gap-4 transition-all`}
        >
          {/* Visual Arena Canvas */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-300/80 shadow-sm h-[360px] sm:h-[420px] bg-slate-900">
            <img
              src={world.arenaImage}
              alt={`${world.name} battle arena`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/35 pointer-events-none" />

            <BattleFxCanvas event={fxEvent} />

            {/* OPPONENT HUD (Top Right) */}
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 w-60 sm:w-68 p-3 rounded-xl bg-white/92 backdrop-blur-xs border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between text-xs">
                <span className="font-display font-bold text-slate-900 truncate">
                  {challenge.enemyName}
                </span>
                <span className="font-mono font-semibold text-slate-600 shrink-0">
                  Lv.{challenge.enemyLevel}
                </span>
              </div>
              <div className="mt-1.5 h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-rose-500 transition-all duration-300"
                  style={{ width: `${Math.max(0, (enemyHp / challenge.enemyMaxHp) * 100)}%` }}
                />
              </div>
              <div className="mt-1 flex items-center justify-between text-[11px] text-slate-600 tabular-nums">
                <span>
                  HP: {enemyHp} / {challenge.enemyMaxHp}
                </span>
                <span className="text-rose-700 font-semibold truncate">
                  {challenge.enemyIntent}
                </span>
              </div>
            </div>

            {/* PLAYER HUD (Top Left) */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-30 w-60 sm:w-68 p-3 rounded-xl bg-white/92 backdrop-blur-xs border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between text-xs">
                <span className="font-display font-bold text-slate-900 truncate">
                  {playerDef.evolutions[activeOwned.stage - 1]}
                </span>
                <span className="font-mono font-semibold text-slate-600 shrink-0">
                  Lv.{activeOwned.level}
                </span>
              </div>
              <div className="mt-1.5 h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${Math.max(0, (playerHp / playerMaxHp) * 100)}%` }}
                />
              </div>
              <div className="mt-1 flex items-center justify-between text-[11px] text-slate-700 tabular-nums">
                <span>
                  HP: {playerHp} / {playerMaxHp}
                  {playerShield > 0 ? ` (+${playerShield} Shield)` : ''}
                </span>
                <span className="font-semibold text-amber-700 flex items-center gap-0.5">
                  <Zap className="w-3 h-3" />
                  {energy}/{maxEnergy}
                </span>
              </div>
            </div>

            {/* PLAYER CREATURE (Bottom Left Pedestal) */}
            <div className="absolute bottom-6 left-[12%] sm:left-[15%] z-10 flex flex-col items-center">
              <AnimatePresence>
                {floating
                  .filter((f) => f.target === 'player')
                  .map((f) => (
                    <motion.div
                      key={f.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: -28 }}
                      exit={{ opacity: 0 }}
                      className={`font-display font-extrabold text-sm px-2.5 py-0.5 rounded-lg shadow-sm mb-1 ${
                        f.tone === 'heal'
                          ? 'bg-emerald-500 text-white'
                          : f.tone === 'shield'
                            ? 'bg-cyan-500 text-white'
                            : 'bg-rose-600 text-white'
                      }`}
                    >
                      {f.text}
                    </motion.div>
                  ))}
              </AnimatePresence>
              <CreatureSprite
                creatureId={playerDef.id}
                element={playerDef.element}
                stage={activeOwned.stage}
                facing="right"
                animState={playerAnim}
                size={selectedCard ? 120 : 148}
              />
            </div>

            {/* ENEMY CREATURE (Bottom Right Pedestal) */}
            <div className="absolute bottom-8 right-[12%] sm:right-[15%] z-10 flex flex-col items-center">
              <AnimatePresence>
                {floating
                  .filter((f) => f.target === 'enemy')
                  .map((f) => (
                    <motion.div
                      key={f.id}
                      initial={{ opacity: 0, y: 8, scale: 0.9 }}
                      animate={{ opacity: 1, y: -32, scale: 1.05 }}
                      exit={{ opacity: 0 }}
                      className={`font-display font-extrabold text-sm px-2.5 py-0.5 rounded-lg shadow-sm mb-1 ${
                        f.tone === 'crit'
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-rose-600 text-white'
                      }`}
                    >
                      {f.text}
                    </motion.div>
                  ))}
              </AnimatePresence>
              <CreatureSprite
                creatureId={enemyDef.id}
                element={enemyDef.element}
                facing="left"
                animState={enemyAnim}
                size={selectedCard ? 124 : 154}
              />
            </div>

            {/* Battle Narration Strip */}
            <div className="absolute bottom-2 inset-x-3 z-30 px-3.5 py-2 rounded-xl bg-slate-950/75 backdrop-blur-xs text-white text-xs sm:text-sm font-medium flex items-center justify-between gap-3">
              <span className="truncate">{battleLog}</span>
              {teamIds.length > 1 && turnPhase === 'player' && (
                <div className="flex items-center gap-1 shrink-0">
                  {teamIds.map((id, idx) => (
                    <button
                      key={id}
                      type="button"
                      disabled={(teamHps[idx] ?? 0) <= 0 || idx === activeTeamIdx}
                      onClick={() => {
                        soundFx.playSelectCreature();
                        setActiveTeamIdx(idx);
                      }}
                      className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                        idx === activeTeamIdx
                          ? 'bg-emerald-500 text-white'
                          : (teamHps[idx] ?? 0) > 0
                            ? 'bg-white/15 hover:bg-white/25 text-white'
                            : 'bg-white/5 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {getCreatureById(id).name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Card Deck */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display font-bold text-slate-900 text-sm">
                  Action Card Deck
                </h2>
                <p className="text-xs text-slate-500">
                  Select a card to open the code editor and cast your move.
                </p>
              </div>
              {energy < 1 && turnPhase === 'player' && (
                <button
                  type="button"
                  onClick={handleRechargeTurn}
                  className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold"
                >
                  Recharge Energy (Skip Turn)
                </button>
              )}
            </div>

            <div className={`grid gap-3 ${selectedCard ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}>
              {deckCards.map((card) => {
                const isQuestMove = card.id === challenge.cardUsedId;
                const isSelected = selectedCard?.id === card.id;
                const canAfford = energy >= card.energyCost && turnPhase === 'player';

                return (
                  <button
                    key={card.id}
                    type="button"
                    disabled={!canAfford}
                    onClick={() => openCard(card)}
                    className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/80 ring-2 ring-emerald-500/25'
                        : isQuestMove
                          ? 'border-amber-400 bg-amber-50/40 hover:bg-amber-50/80'
                          : 'border-slate-200 bg-[#FAF8F3] hover:border-slate-300 hover:bg-white'
                    } ${!canAfford ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-slate-900">
                        {card.category === 'heal' ? (
                          <Heart className="w-4 h-4 text-emerald-600" />
                        ) : card.category === 'shield' ? (
                          <Shield className="w-4 h-4 text-cyan-600" />
                        ) : card.category === 'special' ? (
                          <Sparkles className="w-4 h-4 text-violet-600" />
                        ) : (
                          <Flame className="w-4 h-4 text-orange-500" />
                        )}
                        {card.name}
                      </span>
                      <span className="text-xs font-mono font-bold text-amber-700 shrink-0">
                        {card.energyCost}E
                      </span>
                    </div>

                    <div className="text-xs text-slate-600 leading-snug">{card.shortObjective}</div>

                    <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-200/70">
                      <span className="font-medium text-slate-500">
                        {card.difficulty} · {card.concept}
                      </span>
                      {isQuestMove && (
                        <span className="font-bold text-amber-800">Quest Move</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sliding Coding Panel */}
        <AnimatePresence>
          {selectedCard && (
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.2 }}
              className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 shadow-lg flex flex-col overflow-hidden"
            >
              {/* Coding Panel Header */}
              <div className="px-5 py-4 border-b border-slate-200 bg-[#FAF8F3] flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{selectedCard.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedCard.difficulty}</span>
                    <span aria-hidden="true">·</span>
                    <span>{language === 'python' ? 'Python (Pyodide)' : 'C++ (Wasm Clang++)'}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                    {activeCardChallenge.objectiveTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                    {activeCardChallenge.objectiveDescription}
                  </p>
                  {selectedCard.id !== challenge.cardUsedId && (
                    <p className="text-xs text-amber-800 mt-1">
                      Tip: {(language === 'python' ? selectedCard.python : selectedCard.cpp).hint}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60"
                  aria-label="Close coding panel"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Runtime Download / Status Bar */}
              {runtimeStatus.phase === 'loading' && (
                <div className="px-5 py-2 bg-cyan-50 border-b border-cyan-200 flex items-center justify-between gap-3 text-xs text-cyan-900">
                  <span className="flex items-center gap-2 font-medium">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    {runtimeStatus.message}
                  </span>
                  {typeof runtimeStatus.progressPercent === 'number' && (
                    <span className="font-mono font-bold">{runtimeStatus.progressPercent}%</span>
                  )}
                </div>
              )}

              {/* Monaco Code Editor */}
              <div className="h-[270px] sm:h-[300px] border-b border-slate-200">
                <Editor
                  height="100%"
                  language={language === 'python' ? 'python' : 'cpp'}
                  value={code}
                  onChange={(val) => setCode(val ?? '')}
                  theme="vs-light"
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    fontFamily: 'JetBrains Mono, monospace',
                    lineNumbers: 'on',
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 4,
                    wordWrap: 'on',
                    padding: { top: 12, bottom: 12 },
                  }}
                />
              </div>

              {/* Editor Controls */}
              <div className="px-5 py-3 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={handleRunAndCast}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-display font-bold shadow-xs transition-colors inline-flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {isRunning ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Swords className="w-4 h-4" />
                    )}
                    {isRunning ? 'Executing...' : 'Run & Cast'}
                  </button>

                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={handleRunOnly}
                    className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Test Run
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const spec =
                        language === 'python'
                          ? activeCardChallenge.python
                          : activeCardChallenge.cpp;
                      setCode(spec.starterCode);
                      setExecResult(null);
                      setValidation(null);
                    }}
                    className="px-3 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setBuddyOpen(true)}
                  className="px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  Hint / Code Buddy
                </button>
              </div>

              {/* Real Output & Validation Console */}
              <div className="p-4 bg-slate-950 text-slate-100 font-mono text-xs space-y-2 min-h-[140px] max-h-[210px] overflow-y-auto">
                <div className="flex items-center justify-between text-slate-400 text-[11px]">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    {language === 'python'
                      ? 'Python Output (Pyodide)'
                      : 'C++ Output (WebAssembly Clang + WASI)'}
                  </span>
                  {execResult && (
                    <span>
                      {execResult.phase.toUpperCase()} · {execResult.durationMs}ms
                    </span>
                  )}
                </div>

                {!execResult ? (
                  <p className="text-slate-400">
                    Click <strong>Run &amp; Cast</strong> to execute your code in the real browser{' '}
                    {language === 'python' ? 'Pyodide' : 'Clang++ WebAssembly'} sandbox.
                  </p>
                ) : (
                  <>
                    {execResult.stdout && (
                      <pre className="text-emerald-300 whitespace-pre-wrap break-words">
                        {execResult.stdout}
                      </pre>
                    )}
                    {execResult.error && (
                      <pre className="text-rose-300 whitespace-pre-wrap break-words">
                        {execResult.error}
                      </pre>
                    )}
                    {!execResult.stdout && !execResult.error && (
                      <p className="text-slate-400">(Program finished with no output)</p>
                    )}
                  </>
                )}

                {validation && (
                  <div
                    className={`mt-2 p-2.5 rounded-lg border font-sans text-xs ${
                      validation.passed
                        ? 'bg-emerald-950/70 border-emerald-700 text-emerald-200'
                        : 'bg-amber-950/70 border-amber-700 text-amber-200'
                    }`}
                  >
                    <strong>{validation.passed ? 'Validated: ' : 'Check Failed: '}</strong>
                    {validation.feedbackMessage}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Code Buddy AI Drawer */}
      <CodeBuddyDrawer
        isOpen={buddyOpen}
        onClose={() => setBuddyOpen(false)}
        language={language}
        experienceLevel={progress.experienceLevel}
        worldTitle={world.name}
        lessonTitle={
          language === 'python'
            ? activeCardChallenge.python.fieldGuide.conceptTitle
            : activeCardChallenge.cpp.fieldGuide.conceptTitle
        }
        challengeTitle={activeCardChallenge.objectiveTitle}
        challengeObjective={activeCardChallenge.objectiveDescription}
        playerCode={code}
        executionOutput={execResult?.stdout ?? ''}
        executionError={execResult?.error ?? ''}
      />
    </div>
  );
};
