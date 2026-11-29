import type { BattleChallenge } from '../types/game';
import { WORLD1_CHALLENGES } from './curriculumWorld1';
import { WORLD2_CHALLENGES } from './curriculumWorld2';
import { WORLD3_CHALLENGES } from './curriculumWorld3';

export interface WorldMeta {
  id: 1 | 2 | 3;
  name: string;
  subtitle: string;
  arenaImage: string;
  accentClass: string;
  description: string;
}

export const WORLDS: WorldMeta[] = [
  {
    id: 1,
    name: 'World 1: The Fundamentals Realm',
    subtitle: 'Sunlit Forests & Starlight Village',
    arenaImage: '/src/assets/images/arena_fundamentals_forest_1795968036231.jpg',
    accentClass: 'text-emerald-700',
    description:
      'Master output, variables, data types, operators, conditionals, loops, collections, and reusable functions.',
  },
  {
    id: 2,
    name: 'World 2: The OOP Kingdom',
    subtitle: 'Sky Castles & Royal Scriptorium',
    arenaImage: '/src/assets/images/arena_oop_kingdom_1795968036986.jpg',
    accentClass: 'text-violet-700',
    description:
      'Forge custom creature blueprints using classes, constructors, encapsulation, inheritance, and composition.',
  },
  {
    id: 3,
    name: 'World 3: The Algorithm Frontier',
    subtitle: 'Crystal Caverns & Chrono Nexus',
    arenaImage: '/src/assets/images/arena_algorithm_frontier_1795968037135.jpg',
    accentClass: 'text-cyan-700',
    description:
      'Conquer binary search, sorting, recursion, stacks, queues, trees, and graph traversal.',
  },
];

export const CHALLENGES: BattleChallenge[] = [
  ...WORLD1_CHALLENGES,
  ...WORLD2_CHALLENGES,
  ...WORLD3_CHALLENGES,
];

export function getChallengeById(id: string): BattleChallenge {
  return CHALLENGES.find((c) => c.id === id) ?? CHALLENGES[0];
}
