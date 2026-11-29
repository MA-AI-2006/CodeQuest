import React, { useState } from 'react';
import { ArrowRight, Code2, Sparkles } from 'lucide-react';
import { CREATURES } from '../data/creatures';
import { soundFx } from '../services/sound';
import { AudioControls } from './AudioControls';
import { CreatureSprite } from './CreatureSprite';
import type { ExperienceLevel, ProgrammingLanguage } from '../types/game';

interface WelcomeSetupProps {
  initialUsername?: string;
  onComplete: (
    username: string,
    language: ProgrammingLanguage,
    experience: ExperienceLevel,
    starterId: string
  ) => void;
}

const STARTERS = CREATURES.filter((c) => c.isStarter);

export const WelcomeSetup: React.FC<WelcomeSetupProps> = ({ initialUsername = '', onComplete }) => {
  const [username, setUsername] = useState(initialUsername);
  const [language, setLanguage] = useState<ProgrammingLanguage>('python');
  const [experience, setExperience] = useState<ExperienceLevel>('beginner');
  const [starterId, setStarterId] = useState<string>(STARTERS[0].id);

  const selectedStarter = STARTERS.find((s) => s.id === starterId) ?? STARTERS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(username.trim() || 'Adventurer', language, experience, starterId);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-slate-900">
      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden border-b border-amber-200/70">
        <img
          src="/src/assets/images/hero_codequest_banner_1795968035625.jpg"
          alt="CodeQuest fantasy meadow with castles and crystal mountains"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F3] via-slate-950/35 to-slate-950/20" />
        <div className="absolute top-4 right-4 z-20">
          <AudioControls />
        </div>
        <div className="absolute inset-x-0 bottom-6 max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-amber-100 drop-shadow-sm">
              Creature-Collecting Programming RPG
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
              CodeQuest
            </h1>
            <p className="text-base md:text-lg text-amber-50 font-medium drop-shadow-sm mt-1">
              Your code. Your creatures. Your adventure.
            </p>
          </div>
        </div>
      </div>

      {/* Main Setup Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Code Buddy Welcome + Setup Inputs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Code Buddy Greeting */}
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-amber-200/80 shadow-xs">
              <img
                src="/src/assets/images/code_buddy_portrait_1795968037337.jpg"
                alt="Code Buddy greeting you"
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-2xl object-cover border border-amber-200 shrink-0"
              />
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Welcome to CodeQuest, Adventurer!
                </h2>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  I’m <strong>Code Buddy</strong>. Out here, monsters don’t battle with button
                  mashing—every strike, shield, and combo is powered by real Python or C++ code you
                  write yourself!
                </p>
              </div>
            </div>

            {/* 1. Adventurer Name */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 space-y-5">
              <div>
                <label
                  htmlFor="cq-username"
                  className="block font-display text-sm font-bold text-slate-800 mb-2"
                >
                  1. What should we call you?
                </label>
                <input
                  id="cq-username"
                  type="text"
                  maxLength={24}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your trainer name (e.g., Aria)"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-[#FAF8F3] text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* 2. Language Choice */}
              <div>
                <span className="block font-display text-sm font-bold text-slate-800 mb-2">
                  2. Choose your coding language (you can switch anytime)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setLanguage('python');
                    }}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      language === 'python'
                        ? 'border-emerald-500 bg-emerald-50/80 ring-2 ring-emerald-500/20'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-slate-900">Python</span>
                      <Code2 className="w-4 h-4 text-emerald-600" />
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      Clean, readable syntax powered by real Pyodide WebAssembly in your browser.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setLanguage('cpp');
                    }}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      language === 'cpp'
                        ? 'border-violet-500 bg-violet-50/80 ring-2 ring-violet-500/20'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-slate-900">C++</span>
                      <Code2 className="w-4 h-4 text-violet-600" />
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      High-speed typed systems & STL compiled live via WebAssembly Clang++.
                    </p>
                  </button>
                </div>
              </div>

              {/* 3. Experience Level */}
              <div>
                <span className="block font-display text-sm font-bold text-slate-800 mb-2">
                  3. What is your programming experience?
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: 'beginner', label: 'Complete Beginner', sub: 'Brand new to coding' },
                      { id: 'some', label: 'Know a Little', sub: 'Seen variables & loops' },
                      { id: 'intermediate', label: 'Intermediate', sub: 'Ready for OOP & DSA' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setExperience(opt.id)}
                      className={`px-3.5 py-3 rounded-xl border text-left transition-all ${
                        experience === opt.id
                          ? 'border-teal-500 bg-teal-50/80 ring-2 ring-teal-500/20'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="font-semibold text-sm text-slate-900">{opt.label}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Choose Starter Creature */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-slate-200/90 space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                4. Choose Your Starter Companion
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                You’ll collect all 12 creatures as you explore the three realms.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {STARTERS.map((creature) => {
                const active = creature.id === starterId;
                return (
                  <button
                    key={creature.id}
                    type="button"
                    onClick={() => {
                      soundFx.playSelectCreature();
                      setStarterId(creature.id);
                    }}
                    className={`p-3 rounded-xl border flex flex-col items-center text-center transition-all ${
                      active
                        ? 'border-amber-500 bg-amber-50/70 ring-2 ring-amber-400/30 shadow-sm'
                        : 'border-slate-200 bg-[#FAF8F3] hover:border-slate-300'
                    }`}
                  >
                    <CreatureSprite
                      creatureId={creature.id}
                      element={creature.element}
                      size={76}
                    />
                    <span className="font-display font-bold text-sm text-slate-900 mt-1">
                      {creature.name}
                    </span>
                    <span className="text-[11px] text-slate-500">{creature.element}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Starter Spotlight */}
            <div className="p-4 rounded-xl bg-[#FAF8F3] border border-slate-200 flex items-center gap-4">
              <CreatureSprite
                creatureId={selectedStarter.id}
                element={selectedStarter.element}
                size={96}
                className="shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>{selectedStarter.element} Element</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">HP {selectedStarter.baseHp}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">ATK {selectedStarter.baseAttack}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {selectedStarter.name}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {selectedStarter.lore}
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-base shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Enter Whispering Glade
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};
