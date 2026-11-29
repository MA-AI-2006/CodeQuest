export type ProgrammingLanguage = 'python' | 'cpp';

export type ExperienceLevel = 'beginner' | 'some' | 'intermediate';

export type ElementType =
  | 'Fire'
  | 'Water'
  | 'Earth'
  | 'Lightning'
  | 'Nature'
  | 'Ice'
  | 'Shadow'
  | 'Light';

export type GameScreen =
  | 'WELCOME'
  | 'WORLD_MAP'
  | 'FIELD_GUIDE'
  | 'BATTLE'
  | 'VICTORY'
  | 'DEFEAT'
  | 'COLLECTION'
  | 'DECK'
  | 'ACHIEVEMENTS';

export type EfficiencyRating = 'NORMAL HIT' | 'SKILLED HIT' | 'CRITICAL HIT';

export type ConceptId =
  | 'output'
  | 'variables'
  | 'datatypes'
  | 'operators'
  | 'conditions'
  | 'loops'
  | 'collections'
  | 'functions'
  | 'oop_classes'
  | 'oop_constructors'
  | 'oop_encapsulation'
  | 'oop_inheritance'
  | 'oop_composition'
  | 'dsa_searching'
  | 'dsa_sorting'
  | 'dsa_recursion'
  | 'dsa_queues'
  | 'dsa_graphs';

export interface CreatureDefinition {
  id: string;
  name: string;
  element: ElementType;
  isStarter?: boolean;
  baseHp: number;
  baseAttack: number;
  baseDefense: number;
  specialName: string;
  specialDesc: string;
  lore: string;
  evolutions: [string, string, string]; // Stage 1, 2, 3 names
  unlockHint: string;
}

export interface OwnedCreature {
  creatureId: string;
  level: number;
  xp: number;
  stage: 1 | 2 | 3;
}

export type CardCategory = 'attack' | 'shield' | 'heal' | 'buff' | 'special';
export type CardRarity = 'Common' | 'Rare' | 'Epic' | 'Legendary';
export type CardDifficulty = 'Starter' | 'Apprentice' | 'Adept' | 'Master';

export interface CardChallengeSpec {
  objectiveTitle: string;
  objectiveDescription: string;
  starterCode: string;
  solutionCode: string;
  harnessCode?: string;
  expectedStdoutIncludes?: string[];
  expectedLineCount?: number;
  targetConceptPattern: string;
  targetConceptName: string;
  efficiencyTip: string;
  hint: string;
}

export interface ActionCard {
  id: string;
  name: string;
  category: CardCategory;
  rarity: CardRarity;
  element: ElementType;
  energyCost: number;
  concept: string;
  conceptId: ConceptId;
  requiredConcepts: ConceptId[];
  requiredLevel: number;
  difficulty: CardDifficulty;
  shortObjective: string;
  unlockRequirement: string;
  description: string;
  basePower: number;
  unlockNodeId?: string;
  python: CardChallengeSpec;
  cpp: CardChallengeSpec;
}

export interface WorkedExample {
  tier: 'Beginner' | 'Intermediate' | 'Battle Practical';
  title: string;
  code: string;
  lineByLine: Array<{ code: string; explanation: string }>;
  expectedOutput: string;
  howOutputIsProduced: string;
}

export interface DetailedFieldGuidePractice {
  predictOutput: {
    prompt: string;
    code: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  fillBlank: {
    prompt: string;
    templateBefore: string;
    templateAfter: string;
    acceptedAnswers: string[];
    hint: string;
    explanation: string;
  };
  findError: {
    prompt: string;
    buggyCode: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  miniCoding: {
    prompt: string;
    starterCode: string;
    solutionCode: string;
    expectedStdoutIncludes: string[];
    harnessCode?: string;
    hint: string;
  };
  knowledgeCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface FieldGuideData {
  conceptTitle: string;
  conceptTag: string;
  summary: string;
  analogy: string;
  demoType:
    | 'print'
    | 'variable'
    | 'datatype'
    | 'operator'
    | 'condition'
    | 'loop'
    | 'collection'
    | 'function'
    | 'oop'
    | 'algorithm';
  syntaxTitle: string;
  exampleCode: string;
  lineByLine: Array<{ code: string; explanation: string }>;
  knowledgeCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  // Detailed multi-section Field Guide curriculum (Sections A - E)
  introduction: {
    whatIsIt: string;
    whyUseIt: string;
    whenUseful: string;
    analogy: string;
  };
  detailedExplanation: {
    steps: string[];
    keyTerms: Array<{ term: string; definition: string }>;
    underTheHood: string;
    commonMistakes: string[];
  };
  syntaxGuide: {
    syntaxPattern: string;
    symbolBreakdown: Array<{ symbol: string; meaning: string }>;
    pythonVsCppDiff: string[];
    commonSyntaxErrors: string[];
  };
  workedExamples: WorkedExample[];
  practice: DetailedFieldGuidePractice;
}

export interface ChallengeLanguageSpec {
  starterCode: string;
  solutionCode: string;
  /** Appended or run in the same language runtime to test functions/classes/variables */
  harnessCode?: string;
  /** Expected lines or exact tokens in stdout */
  expectedStdoutIncludes?: string[];
  /** Exact number of expected non-empty output lines if applicable */
  expectedLineCount?: number;
  /** Regex or pattern checks for Skilled / Critical efficiency bonus (not mandatory for Normal Hit) */
  targetConceptPattern: string;
  targetConceptName: string;
  efficiencyTip: string;
  fieldGuide: FieldGuideData;
}

export interface BattleChallenge {
  id: string;
  worldId: 1 | 2 | 3;
  regionOrder: number;
  conceptId: ConceptId;
  requiredConcepts: ConceptId[];
  regionName: string;
  mapCoords: { x: number; y: number }; // percentage on world map
  encounterType: 'wild' | 'trainer' | 'miniboss' | 'boss';
  enemyName: string;
  enemyCreatureId: string;
  enemyLevel: number;
  enemyMaxHp: number;
  enemyAttack: number;
  enemyIntent: string;
  cardUsedId: string;
  objectiveTitle: string;
  objectiveDescription: string;
  rewardXp: number;
  rewardCoins: number;
  unlockCardId?: string;
  unlockCreatureId?: string;
  unlockAchievementId?: string;
  python: ChallengeLanguageSpec;
  cpp: ChallengeLanguageSpec;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'Milestone' | 'Language' | 'Mastery';
  rewardCoins: number;
}

export interface LanguageProgress {
  completedLessonIds: string[];
  completedChallengeIds: string[];
  masteredRatings: Record<string, EfficiencyRating>;
  lastChallengeId: string | null;
}

export interface PlayerProgress {
  username: string;
  activeLanguage: ProgrammingLanguage;
  experienceLevel: ExperienceLevel;
  xp: number;
  level: number;
  coins: number;
  soundEnabled: boolean;
  ownedCreatures: OwnedCreature[];
  activeTeamIds: string[]; // up to 3 creature IDs
  unlockedCardIds: string[];
  equippedDeckIds: string[]; // up to 4 cards in active battle deck
  unlockedAchievementIds: string[];
  inventory: string[];
  progressByLang: Record<ProgrammingLanguage, LanguageProgress>;
  hasCompletedSetup: boolean;
}

export interface CodeExecutionResult {
  ok: boolean;
  language: ProgrammingLanguage;
  stdout: string;
  harnessStdout: string;
  stderr: string;
  error: string | null;
  phase: 'compile' | 'runtime' | 'timeout' | 'success';
  durationMs: number;
}

export interface ChallengeValidationResult {
  passed: boolean;
  execution: CodeExecutionResult;
  rating: EfficiencyRating | null;
  ratingMultiplier: number;
  ratingReason: string;
  feedbackMessage: string;
}
