import { CHALLENGES } from '../data/curriculum';
import { ACTION_CARDS, getCardById } from '../data/cards';
import type {
  ActionCard,
  BattleChallenge,
  ConceptId,
  EfficiencyRating,
  PlayerProgress,
} from '../types/game';

export interface ConceptCurriculumEntry {
  level: number;
  conceptId: ConceptId;
  title: string;
  challengeId: string;
  worldId: 1 | 2 | 3;
}

export const CONCEPT_SEQUENCE: ConceptCurriculumEntry[] = [
  { level: 1, conceptId: 'output', title: 'Output & First Program', challengeId: 'w1_output', worldId: 1 },
  { level: 2, conceptId: 'variables', title: 'Variables', challengeId: 'w1_variables', worldId: 1 },
  { level: 3, conceptId: 'datatypes', title: 'Data Types', challengeId: 'w1_datatypes', worldId: 1 },
  { level: 4, conceptId: 'operators', title: 'Operators', challengeId: 'w1_operators', worldId: 1 },
  { level: 5, conceptId: 'conditions', title: 'Conditionals (if/else)', challengeId: 'w1_conditions', worldId: 1 },
  { level: 6, conceptId: 'loops', title: 'Loops (for/while)', challengeId: 'w1_loops', worldId: 1 },
  { level: 7, conceptId: 'collections', title: 'Collections (Lists & Maps)', challengeId: 'w1_collections', worldId: 1 },
  { level: 8, conceptId: 'functions', title: 'Functions', challengeId: 'w1_functions', worldId: 1 },
  { level: 9, conceptId: 'oop_classes', title: 'OOP Classes & Objects', challengeId: 'w2_classes', worldId: 2 },
  { level: 10, conceptId: 'oop_constructors', title: 'Constructors', challengeId: 'w2_constructors', worldId: 2 },
  { level: 11, conceptId: 'oop_encapsulation', title: 'Encapsulation', challengeId: 'w2_encapsulation', worldId: 2 },
  { level: 12, conceptId: 'oop_inheritance', title: 'Inheritance & Polymorphism', challengeId: 'w2_inheritance', worldId: 2 },
  { level: 13, conceptId: 'oop_composition', title: 'Composition', challengeId: 'w2_composition', worldId: 2 },
  { level: 14, conceptId: 'dsa_searching', title: 'Binary Search', challengeId: 'w3_searching', worldId: 3 },
  { level: 15, conceptId: 'dsa_sorting', title: 'Sorting', challengeId: 'w3_sorting', worldId: 3 },
  { level: 16, conceptId: 'dsa_recursion', title: 'Recursion', challengeId: 'w3_recursion', worldId: 3 },
  { level: 17, conceptId: 'dsa_queues', title: 'Stacks & Queues', challengeId: 'w3_stacks_queues', worldId: 3 },
  { level: 18, conceptId: 'dsa_graphs', title: 'Trees & Graphs (BFS)', challengeId: 'w3_graphs_trees', worldId: 3 },
];

export interface CurriculumSnapshot {
  highestUnlockedLevel: number; // 1..18
  introducedConcepts: ConceptId[];
  completedConcepts: ConceptId[];
  completedLessonIds: string[];
  unlockedConcepts: ConceptId[];
  notYetTaughtConcepts: ConceptId[];
  masteryByConcept: Partial<Record<ConceptId, EfficiencyRating>>;
}

export function getCurriculumSnapshot(
  progress: PlayerProgress,
  activeChallenge?: BattleChallenge
): CurriculumSnapshot {
  const langProg = progress.progressByLang[progress.activeLanguage];
  const completedChallengeIds = langProg.completedChallengeIds ?? [];
  const completedLessonIds = langProg.completedLessonIds ?? [];

  const firstIncompleteIndex = CHALLENGES.findIndex(
    (c) => !completedChallengeIds.includes(c.id)
  );
  const maxUnlockedIndex =
    firstIncompleteIndex === -1 ? CHALLENGES.length - 1 : firstIncompleteIndex;

  // Player's unlocked curriculum level (1-indexed, 1..18)
  const highestUnlockedLevel = Math.max(
    1,
    maxUnlockedIndex + 1,
    activeChallenge ? activeChallenge.regionOrder : 1
  );

  // Strict ceiling: never unlock concepts beyond highestUnlockedLevel
  const unlockedConcepts = CONCEPT_SEQUENCE.filter(
    (entry) => entry.level <= highestUnlockedLevel
  ).map((entry) => entry.conceptId);

  const introducedConcepts = CONCEPT_SEQUENCE.filter(
    (entry) =>
      entry.level <= highestUnlockedLevel ||
      completedLessonIds.includes(entry.challengeId)
  ).map((entry) => entry.conceptId);

  const completedConcepts = CONCEPT_SEQUENCE.filter((entry) =>
    completedChallengeIds.includes(entry.challengeId)
  ).map((entry) => entry.conceptId);

  const notYetTaughtConcepts = CONCEPT_SEQUENCE.filter(
    (entry) => !unlockedConcepts.includes(entry.conceptId)
  ).map((entry) => entry.conceptId);

  const masteryByConcept: Partial<Record<ConceptId, EfficiencyRating>> = {};
  for (const entry of CONCEPT_SEQUENCE) {
    const rating = langProg.masteredRatings?.[entry.challengeId];
    if (rating) {
      masteryByConcept[entry.conceptId] = rating;
    }
  }

  return {
    highestUnlockedLevel,
    introducedConcepts,
    completedConcepts,
    completedLessonIds,
    unlockedConcepts,
    notYetTaughtConcepts,
    masteryByConcept,
  };
}

export function isLessonCompleted(
  progress: PlayerProgress,
  challengeId: string
): boolean {
  const langProg = progress.progressByLang[progress.activeLanguage];
  return (
    (langProg.completedLessonIds ?? []).includes(challengeId) ||
    (langProg.completedChallengeIds ?? []).includes(challengeId)
  );
}

export function isCardEligibleForSnapshot(
  card: ActionCard,
  snapshot: CurriculumSnapshot,
  progress: PlayerProgress
): boolean {
  if (card.requiredLevel > snapshot.highestUnlockedLevel) {
    return false;
  }
  const hasAllConcepts = card.requiredConcepts.every((concept) =>
    snapshot.unlockedConcepts.includes(concept)
  );
  if (!hasAllConcepts) {
    return false;
  }
  if (card.unlockNodeId) {
    // Special reward card is available once its node is reached or card is unlocked
    const nodeChallenge = CHALLENGES.find((c) => c.id === card.unlockNodeId);
    const reachedNode =
      nodeChallenge !== undefined && nodeChallenge.regionOrder <= snapshot.highestUnlockedLevel;
    return reachedNode || progress.unlockedCardIds.includes(card.id);
  }
  return true;
}

/**
 * Computes the strictly curriculum-filtered battle deck (up to 4 cards) for the active encounter.
 * Guarantees:
 * - Zero cards requiring concepts not yet introduced/unlocked (e.g., Level 1 shows ONLY Output cards).
 * - Current quest card (activeChallenge.cardUsedId) is always included in slot 0.
 * - Previously unlocked cards may appear for revision, with newer/equipped cards prioritized.
 */
export function getEligibleBattleCards(
  progress: PlayerProgress,
  activeChallenge: BattleChallenge
): ActionCard[] {
  const snapshot = getCurriculumSnapshot(progress, activeChallenge);
  const eligiblePool = ACTION_CARDS.filter((card) =>
    isCardEligibleForSnapshot(card, snapshot, progress)
  );

  const questCard =
    eligiblePool.find((c) => c.id === activeChallenge.cardUsedId) ??
    getCardById(activeChallenge.cardUsedId);

  const result: ActionCard[] = [questCard];

  // Prioritize eligible cards the player explicitly equipped in their deck
  for (const id of progress.equippedDeckIds) {
    if (result.length >= 4) break;
    const found = eligiblePool.find((c) => c.id === id);
    if (found && !result.some((r) => r.id === found.id)) {
      result.push(found);
    }
  }

  // Fill remaining slots (up to 4) with closest level-appropriate eligible cards (highest level first for relevance, keeping variety)
  const remaining = eligiblePool
    .filter((c) => !result.some((r) => r.id === c.id))
    .sort((a, b) => b.requiredLevel - a.requiredLevel);

  for (const card of remaining) {
    if (result.length >= 4) break;
    result.push(card);
  }

  return result;
}
