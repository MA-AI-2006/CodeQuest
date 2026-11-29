import React, { useEffect, useState } from 'react';
import Editor from '@monaco-editor/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Cpu,
  Lightbulb,
  Loader2,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { codeExecutor } from '../services/codeExecutor';
import { soundFx } from '../services/sound';
import type {
  BattleChallenge,
  CodeExecutionResult,
  ProgrammingLanguage,
} from '../types/game';

interface FieldGuideViewProps {
  challenge: BattleChallenge;
  language: ProgrammingLanguage;
  isLessonCompleted: boolean;
  onSwitchLanguage: (lang: ProgrammingLanguage) => void;
  onCompleteLesson: (challengeId: string) => void;
  onContinueToBattle: () => void;
  onBackToMap: () => void;
}

type GuideSection = 'intro' | 'deep_dive' | 'syntax' | 'examples' | 'practice';

export const FieldGuideView: React.FC<FieldGuideViewProps> = ({
  challenge,
  language,
  isLessonCompleted,
  onSwitchLanguage,
  onCompleteLesson,
  onContinueToBattle,
  onBackToMap,
}) => {
  const spec = language === 'python' ? challenge.python : challenge.cpp;
  const otherSpec = language === 'python' ? challenge.cpp : challenge.python;
  const guide = spec.fieldGuide;
  const practice = guide.practice;

  const [activeSection, setActiveSection] = useState<GuideSection>('intro');
  const [exampleTierIdx, setExampleTierIdx] = useState<number>(0);

  // Concept preview animation
  const [demoStep, setDemoStep] = useState(0);
  const [demoRunning, setDemoRunning] = useState(true);

  // Section E Interactive Practice states
  const [predictPick, setPredictPick] = useState<number | null>(null);
  const [blankInput, setBlankInput] = useState('');
  const [blankStatus, setBlankStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [errorPick, setErrorPick] = useState<number | null>(null);
  const [knowledgePick, setKnowledgePick] = useState<number | null>(null);

  // Mini coding exercise state
  const [miniCode, setMiniCode] = useState(practice.miniCoding.starterCode);
  const [miniRunning, setMiniRunning] = useState(false);
  const [miniExec, setMiniExec] = useState<CodeExecutionResult | null>(null);
  const [miniPassed, setMiniPassed] = useState(false);
  const [miniFeedback, setMiniFeedback] = useState<string | null>(null);

  // Reset per-challenge or per-language state cleanly
  useEffect(() => {
    setActiveSection('intro');
    setExampleTierIdx(0);
    setPredictPick(null);
    setBlankInput('');
    setBlankStatus('idle');
    setErrorPick(null);
    setKnowledgePick(null);
    setMiniCode(practice.miniCoding.starterCode);
    setMiniExec(null);
    setMiniPassed(false);
    setMiniFeedback(null);
  }, [challenge.id, language, practice.miniCoding.starterCode]);

  useEffect(() => {
    if (!demoRunning) return;
    const interval = window.setInterval(() => {
      setDemoStep((prev) => (prev + 1) % 4);
    }, 850);
    return () => window.clearInterval(interval);
  }, [demoRunning]);

  const predictCorrect = predictPick === practice.predictOutput.correctIndex;
  const blankCorrect = blankStatus === 'correct';
  const errorCorrect = errorPick === practice.findError.correctIndex;
  const knowledgeCorrect = knowledgePick === practice.knowledgeCheck.correctIndex;

  const solvedCount = [
    predictCorrect,
    blankCorrect,
    errorCorrect,
    miniPassed,
    knowledgeCorrect,
  ].filter(Boolean).length;

  // Battle Preparation Gate: require Knowledge Check + at least 1 other exercise, OR already mastered previously
  const readyForBattle = isLessonCompleted || (knowledgeCorrect && solvedCount >= 2);

  useEffect(() => {
    if (!isLessonCompleted && knowledgeCorrect && solvedCount >= 2) {
      onCompleteLesson(challenge.id);
    }
  }, [isLessonCompleted, knowledgeCorrect, solvedCount, challenge.id, onCompleteLesson]);

  const handleCheckBlank = () => {
    const normalized = blankInput.trim();
    const ok = practice.fillBlank.acceptedAnswers.some(
      (ans) => ans.trim().toLowerCase() === normalized.toLowerCase()
    );
    if (ok) {
      soundFx.playCodeSuccess();
      setBlankStatus('correct');
    } else {
      soundFx.playError();
      setBlankStatus('wrong');
    }
  };

  const handleRunMiniCode = async () => {
    if (miniRunning) return;
    setMiniRunning(true);
    setMiniFeedback(null);
    const res = await codeExecutor.execute(
      language,
      miniCode,
      practice.miniCoding.harnessCode
    );
    setMiniExec(res);
    setMiniRunning(false);

    if (!res.ok) {
      soundFx.playError();
      setMiniPassed(false);
      setMiniFeedback(res.error || 'Code execution failed. Check syntax and try again.');
      return;
    }

    if (practice.miniCoding.harnessCode && !res.harnessStdout.includes('__CQ_HARNESS__:PASS')) {
      soundFx.playError();
      setMiniPassed(false);
      const failMsg = res.harnessStdout
        .split('\n')
        .find((l) => l.startsWith('__CQ_HARNESS__:FAIL:'))
        ?.replace('__CQ_HARNESS__:FAIL:', '')
        .trim();
      setMiniFeedback(failMsg || 'Check did not pass yet—read the prompt closely!');
      return;
    }

    const out = res.stdout.trim();
    const missing = practice.miniCoding.expectedStdoutIncludes.find(
      (tok) => !out.toLowerCase().includes(tok.toLowerCase())
    );
    if (missing) {
      soundFx.playError();
      setMiniPassed(false);
      setMiniFeedback(`Your code ran, but expected output containing "${missing}".`);
      return;
    }

    soundFx.playCodeSuccess();
    setMiniPassed(true);
    setMiniFeedback('Awesome! Your mini program produced the exact expected output.');
  };

  const currentExample = guide.workedExamples[exampleTierIdx] ?? guide.workedExamples[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
      {/* Top Breadcrumb + Language Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            soundFx.playClick();
            onBackToMap();
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Map
        </button>

        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
          <span>
            Region {challenge.regionOrder} · {challenge.regionName}
          </span>
          <span aria-hidden="true">·</span>
          <span className={isLessonCompleted ? 'font-bold text-emerald-700' : 'font-semibold text-amber-700'}>
            {isLessonCompleted ? 'Lesson Mastered' : 'New Concept Study'}
          </span>
          <div className="flex items-center gap-1 p-0.5 bg-white border border-slate-200 rounded-lg">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onSwitchLanguage('python');
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                language === 'python'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Python
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onSwitchLanguage('cpp');
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                language === 'cpp'
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              C++
            </button>
          </div>
        </div>
      </div>

      {/* Lesson Hero Header + Section Stepper */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-teal-700">
              {guide.conceptTag} · {language === 'python' ? 'Python Track' : 'C++ Track'}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              {guide.conceptTitle}
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
              {guide.summary}
            </p>
          </div>

          <div className="shrink-0 p-3.5 rounded-xl bg-[#FAF8F3] border border-amber-200/80 flex items-center gap-3 max-w-xs">
            <img
              src="/src/assets/images/code_buddy_portrait_1795968037337.jpg"
              alt="Code Buddy"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-xl object-cover border border-amber-200 shrink-0"
            />
            <div className="text-xs text-slate-700 leading-snug">
              <strong className="text-slate-900 block">Battle Prep</strong>
              Upcoming: {challenge.enemyName}. Complete Sections A–E before entering combat!
            </div>
          </div>
        </div>

        {/* Section A-E Navigation Bar */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
          {(
            [
              { id: 'intro', label: 'A. Introduction' },
              { id: 'deep_dive', label: 'B. Detailed Explanation' },
              { id: 'syntax', label: 'C. Python & C++ Syntax' },
              { id: 'examples', label: 'D. Worked Examples (3)' },
              { id: 'practice', label: `E. Interactive Practice (${solvedCount}/5)` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundFx.playClick();
                setActiveSection(tab.id);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-display font-bold transition-colors ${
                activeSection === tab.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-[#FAF8F3] text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Columns: Active Lesson Section */}
        <div className="lg:col-span-8 space-y-5">
          {/* SECTION A: INTRODUCTION */}
          {activeSection === 'intro' && (
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-5">
              <div className="flex items-center gap-2 text-teal-800">
                <BookOpen className="w-5 h-5" />
                <h2 className="font-display text-xl font-bold">A. Introduction</h2>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="p-4 rounded-xl bg-[#FAF8F3] border border-slate-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    What Is This Concept?
                  </h3>
                  <p className="text-sm sm:text-base text-slate-800 mt-1.5 leading-relaxed">
                    {guide.introduction.whatIsIt}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      Why Programmers Use It
                    </h3>
                    <p className="text-sm text-emerald-950/90 mt-1.5 leading-relaxed">
                      {guide.introduction.whyUseIt}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-cyan-50/70 border border-cyan-200">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-800">
                      When &amp; Where It’s Useful
                    </h3>
                    <p className="text-sm text-cyan-950/90 mt-1.5 leading-relaxed">
                      {guide.introduction.whenUseful}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-amber-50/85 border border-amber-200">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 mb-1">
                    <Lightbulb className="w-4 h-4 text-amber-600" />
                    Real-Life Analogy
                  </div>
                  <p className="text-sm text-amber-950 leading-relaxed">
                    {guide.introduction.analogy}
                  </p>
                </div>
              </div>

              {/* Interactive Concept Visualizer */}
              <div className="p-4 rounded-xl bg-[#FAF8F3] border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">
                    Live Concept Preview
                  </span>
                  <button
                    type="button"
                    onClick={() => setDemoRunning((r) => !r)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                  >
                    {demoRunning ? (
                      <>
                        <RotateCcw className="w-3 h-3" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3" /> Play
                      </>
                    )}
                  </button>
                </div>

                {guide.demoType === 'loop' ? (
                  <div className="grid grid-cols-4 gap-2">
                    {[0, 1, 2, 3].map((step) => (
                      <motion.div
                        key={step}
                        animate={{
                          scale: demoStep === step ? 1.04 : 1,
                          opacity: demoStep >= step ? 1 : 0.45,
                        }}
                        className={`p-3 rounded-xl border text-center ${
                          demoStep === step
                            ? 'bg-emerald-600 text-white border-emerald-700'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        <div className="text-[11px] font-mono">i = {step}</div>
                        <div className="text-xs font-bold mt-0.5">Attack!</div>
                      </motion.div>
                    ))}
                  </div>
                ) : guide.demoType === 'condition' ? (
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div
                      className={`p-3 rounded-xl border transition-all ${
                        demoStep % 2 === 0
                          ? 'bg-orange-500 text-white border-orange-600'
                          : 'bg-white text-slate-500 border-slate-200'
                      }`}
                    >
                      <div className="text-xs font-mono">enemy == "Fire"</div>
                      <div className="font-bold text-sm mt-1">Water Shield!</div>
                    </div>
                    <div
                      className={`p-3 rounded-xl border transition-all ${
                        demoStep % 2 === 1
                          ? 'bg-slate-700 text-white border-slate-800'
                          : 'bg-white text-slate-500 border-slate-200'
                      }`}
                    >
                      <div className="text-xs font-mono">else</div>
                      <div className="font-bold text-sm mt-1">Stone Shield</div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200 gap-3">
                    <code className="font-mono text-xs sm:text-sm text-slate-800 truncate">
                      {guide.syntaxTitle}
                    </code>
                    <motion.div
                      animate={{ scale: [1, 1.06, 1] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                      className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-mono text-xs font-bold shrink-0"
                    >
                      Step {demoStep + 1}
                    </motion.div>
                  </div>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setActiveSection('deep_dive');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-display font-bold inline-flex items-center gap-1.5"
                >
                  Next: Detailed Explanation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* SECTION B: DETAILED EXPLANATION */}
          {activeSection === 'deep_dive' && (
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-5">
              <div className="flex items-center gap-2 text-violet-800">
                <Cpu className="w-5 h-5" />
                <h2 className="font-display text-xl font-bold">
                  B. Step-by-Step Detailed Explanation
                </h2>
              </div>

              {/* Step-by-step breakdown */}
              <div className="space-y-2.5">
                {guide.detailedExplanation.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#FAF8F3] border border-slate-200 text-sm text-slate-800 leading-relaxed"
                  >
                    {step}
                  </div>
                ))}
              </div>

              {/* Key Terminology */}
              <div className="space-y-2.5">
                <h3 className="font-display font-bold text-sm text-slate-900">
                  Essential Vocabulary
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {guide.detailedExplanation.keyTerms.map((item) => (
                    <div
                      key={item.term}
                      className="p-3.5 rounded-xl bg-violet-50/60 border border-violet-200/80"
                    >
                      <div className="font-display font-bold text-sm text-violet-950">
                        {item.term}
                      </div>
                      <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                        {item.definition}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Under the hood */}
              <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-1.5">
                <div className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
                  How It Works Internally
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {guide.detailedExplanation.underTheHood}
                </p>
              </div>

              {/* Common misunderstandings */}
              <div className="p-4 rounded-xl bg-rose-50/80 border border-rose-200 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  Common Beginner Pitfalls to Watch Out For
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-rose-950/90 list-disc list-inside">
                  {guide.detailedExplanation.commonMistakes.map((mistake, idx) => (
                    <li key={idx}>{mistake}</li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setActiveSection('intro')}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Back: Introduction
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setActiveSection('syntax');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-display font-bold inline-flex items-center gap-1.5"
                >
                  Next: Syntax Guide
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* SECTION C: SYNTAX & PYTHON VS C++ COMPARISON */}
          {activeSection === 'syntax' && (
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-5">
              <div className="flex items-center gap-2 text-emerald-800">
                <Code2 className="w-5 h-5" />
                <h2 className="font-display text-xl font-bold">
                  C. Syntax ({language === 'python' ? 'Python' : 'C++'}) &amp; Language Comparison
                </h2>
              </div>

              {/* Active language syntax pattern */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700">
                  Core {language === 'python' ? 'Python' : 'C++'} Syntax Pattern
                </div>
                <pre className="p-4 rounded-xl bg-slate-900 text-emerald-200 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
                  {guide.syntaxGuide.syntaxPattern}
                </pre>
              </div>

              {/* Symbol & Keyword Breakdown */}
              <div className="space-y-2">
                <h3 className="font-display font-bold text-sm text-slate-900">
                  Every Symbol &amp; Keyword Explained
                </h3>
                <div className="space-y-2">
                  {guide.syntaxGuide.symbolBreakdown.map((sym, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 p-3 rounded-xl bg-[#FAF8F3] border border-slate-200 text-xs sm:text-sm"
                    >
                      <code className="font-mono font-bold text-violet-700 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shrink-0">
                        {sym.symbol}
                      </code>
                      <span className="text-slate-700">{sym.meaning}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Side-by-side Python vs C++ Comparison */}
              <div className="space-y-2.5">
                <h3 className="font-display font-bold text-sm text-slate-900">
                  Side-by-Side: Python vs C++
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2">
                    <div className="text-xs font-bold text-emerald-900">
                      {language === 'python' ? 'Python (Active)' : 'Python'}
                    </div>
                    <pre className="p-3 rounded-lg bg-slate-900 text-emerald-200 font-mono text-xs overflow-x-auto">
                      {challenge.python.fieldGuide.syntaxTitle}
                    </pre>
                  </div>
                  <div className="p-3.5 rounded-xl bg-violet-50/60 border border-violet-200 space-y-2">
                    <div className="text-xs font-bold text-violet-900">
                      {language === 'cpp' ? 'C++ (Active)' : 'C++'}
                    </div>
                    <pre className="p-3 rounded-lg bg-slate-900 text-violet-200 font-mono text-xs overflow-x-auto">
                      {challenge.cpp.fieldGuide.syntaxTitle}
                    </pre>
                  </div>
                </div>
                <ul className="space-y-1 text-xs sm:text-sm text-slate-700 list-disc list-inside bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  {guide.syntaxGuide.pythonVsCppDiff.map((diff, idx) => (
                    <li key={idx}>{diff}</li>
                  ))}
                  {otherSpec.fieldGuide.conceptTitle && (
                    <li>
                      Other track topic: <strong>{otherSpec.fieldGuide.conceptTitle}</strong>
                    </li>
                  )}
                </ul>
              </div>

              {/* Common Syntax Errors */}
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
                <div className="text-xs font-bold text-amber-900">Common Syntax Errors</div>
                <ul className="space-y-1 text-xs sm:text-sm text-amber-950 list-disc list-inside">
                  {guide.syntaxGuide.commonSyntaxErrors.map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setActiveSection('deep_dive')}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Back: Explanation
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setActiveSection('examples');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-display font-bold inline-flex items-center gap-1.5"
                >
                  Next: Worked Examples
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* SECTION D: WORKED EXAMPLES (3 TIERS) */}
          {activeSection === 'examples' && currentExample && (
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-cyan-800">
                  <Sparkles className="w-5 h-5" />
                  <h2 className="font-display text-xl font-bold">
                    D. Worked Examples ({guide.workedExamples.length})
                  </h2>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {guide.workedExamples.map((ex, idx) => (
                    <button
                      key={ex.title}
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setExampleTierIdx(idx);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        exampleTierIdx === idx
                          ? 'bg-cyan-600 text-white'
                          : 'bg-[#FAF8F3] text-slate-700 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {idx + 1}. {ex.tier}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF8F3] border border-slate-200 space-y-4">
                <div>
                  <div className="text-xs font-bold text-cyan-700">{currentExample.tier} Example</div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                    {currentExample.title}
                  </h3>
                </div>

                <pre className="p-4 rounded-xl bg-slate-900 text-emerald-200 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
                  {currentExample.code}
                </pre>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-700">Line-by-Line Walkthrough</div>
                  {currentExample.lineByLine.map((line, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 p-2.5 rounded-lg bg-white border border-slate-200 text-xs"
                    >
                      <code className="font-mono font-semibold text-violet-700 shrink-0">
                        {line.code}
                      </code>
                      <span className="text-slate-700">{line.explanation}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs space-y-1">
                    <div className="text-[11px] font-sans font-bold text-slate-400">
                      Expected Output
                    </div>
                    <pre className="whitespace-pre-wrap">{currentExample.expectedOutput}</pre>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 space-y-1">
                    <div className="font-bold text-slate-900">How This Output Is Produced</div>
                    <p className="leading-relaxed">{currentExample.howOutputIsProduced}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setActiveSection('syntax')}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Back: Syntax
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setActiveSection('practice');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-display font-bold inline-flex items-center gap-1.5"
                >
                  Next: Interactive Practice
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* SECTION E: INTERACTIVE PRACTICE (ALL 5 MODES) */}
          {activeSection === 'practice' && (
            <div className="space-y-5">
              {/* 1. Predict the Output */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-teal-700">1. Predict the Output</span>
                  {predictCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" /> Solved
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {practice.predictOutput.prompt}
                </p>
                <pre className="p-3.5 rounded-xl bg-slate-900 text-emerald-200 font-mono text-xs overflow-x-auto">
                  {practice.predictOutput.code}
                </pre>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {practice.predictOutput.options.map((opt, idx) => {
                    const picked = predictPick === idx;
                    const right = idx === practice.predictOutput.correctIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setPredictPick(idx);
                          if (right) soundFx.playCodeSuccess();
                          else soundFx.playError();
                        }}
                        className={`p-3 rounded-xl border text-left font-mono text-xs transition-all whitespace-pre-wrap ${
                          picked
                            ? right
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                              : 'bg-rose-50 border-rose-400 text-rose-900'
                            : 'bg-[#FAF8F3] border-slate-200 text-slate-800 hover:border-slate-300'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {predictPick !== null && (
                  <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    {practice.predictOutput.explanation}
                  </p>
                )}
              </div>

              {/* 2. Fill in the Blank */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-violet-700">2. Fill in the Blank</span>
                  {blankCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" /> Solved
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {practice.fillBlank.prompt}
                </p>
                <div className="p-3.5 rounded-xl bg-slate-900 text-emerald-200 font-mono text-xs sm:text-sm flex flex-wrap items-center gap-1.5">
                  <span className="whitespace-pre-wrap">{practice.fillBlank.templateBefore}</span>
                  <input
                    type="text"
                    value={blankInput}
                    onChange={(e) => {
                      setBlankInput(e.target.value);
                      setBlankStatus('idle');
                    }}
                    placeholder="?"
                    className="px-2.5 py-1 rounded-md bg-slate-800 border border-amber-400/70 text-amber-200 font-mono text-xs w-32 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <span className="whitespace-pre-wrap">{practice.fillBlank.templateAfter}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCheckBlank}
                    className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold"
                  >
                    Check Answer
                  </button>
                  <span className="text-xs text-slate-500">Hint: {practice.fillBlank.hint}</span>
                </div>
                {blankStatus !== 'idle' && (
                  <p
                    className={`text-xs p-3 rounded-xl border ${
                      blankCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}
                  >
                    {blankCorrect
                      ? `Correct! ${practice.fillBlank.explanation}`
                      : `Not quite yet—hint: ${practice.fillBlank.hint}`}
                  </p>
                )}
              </div>

              {/* 3. Find the Error */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-700">3. Find the Error</span>
                  {errorCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" /> Solved
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {practice.findError.prompt}
                </p>
                <pre className="p-3.5 rounded-xl bg-slate-900 text-rose-200 font-mono text-xs overflow-x-auto">
                  {practice.findError.buggyCode}
                </pre>
                <div className="space-y-2">
                  {practice.findError.options.map((opt, idx) => {
                    const picked = errorPick === idx;
                    const right = idx === practice.findError.correctIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setErrorPick(idx);
                          if (right) soundFx.playCodeSuccess();
                          else soundFx.playError();
                        }}
                        className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all ${
                          picked
                            ? right
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold'
                              : 'bg-rose-50 border-rose-400 text-rose-900'
                            : 'bg-[#FAF8F3] border-slate-200 text-slate-800 hover:border-slate-300'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {errorPick !== null && (
                  <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    {practice.findError.explanation}
                  </p>
                )}
              </div>

              {/* 4. Mini Coding Exercise (Real Browser Sandbox!) */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-700">
                    4. Live Mini Coding Exercise ({language === 'python' ? 'Python' : 'C++'})
                  </span>
                  {miniPassed && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" /> Passed
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {practice.miniCoding.prompt}
                </p>

                <div className="h-[190px] rounded-xl overflow-hidden border border-slate-200">
                  <Editor
                    height="100%"
                    language={language === 'python' ? 'python' : 'cpp'}
                    value={miniCode}
                    onChange={(val) => setMiniCode(val ?? '')}
                    theme="vs-light"
                    options={{
                      minimap: { enabled: false },
                      fontSize: 13,
                      fontFamily: 'JetBrains Mono, monospace',
                      scrollBeyondLastLine: false,
                      automaticLayout: true,
                      tabSize: 4,
                    }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={miniRunning}
                      onClick={handleRunMiniCode}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-60"
                    >
                      {miniRunning ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Play className="w-3.5 h-3.5" />
                      )}
                      {miniRunning ? 'Running...' : 'Run & Verify Code'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMiniCode(practice.miniCoding.starterCode);
                        setMiniExec(null);
                        setMiniFeedback(null);
                        setMiniPassed(false);
                      }}
                      className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Reset
                    </button>
                  </div>
                  <span className="text-xs text-slate-500">
                    Hint: {practice.miniCoding.hint}
                  </span>
                </div>

                {(miniExec || miniFeedback) && (
                  <div className="p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs space-y-1.5">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                      <Terminal className="w-3.5 h-3.5" />
                      Console Output
                    </div>
                    {miniExec?.stdout && (
                      <pre className="text-emerald-300 whitespace-pre-wrap">{miniExec.stdout}</pre>
                    )}
                    {miniExec?.error && (
                      <pre className="text-rose-300 whitespace-pre-wrap">{miniExec.error}</pre>
                    )}
                    {miniFeedback && (
                      <p
                        className={`font-sans text-xs pt-1 ${
                          miniPassed ? 'text-emerald-300' : 'text-amber-300'
                        }`}
                      >
                        {miniFeedback}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right 4 Columns: Knowledge Check + Battle Readiness Gate */}
        <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
          {/* 5. Multiple-Choice Knowledge Check */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-700">
                  Battle Readiness Check
                </span>
                {knowledgeCorrect && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                )}
              </div>
              <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 mt-1">
                {practice.knowledgeCheck.question}
              </h3>
            </div>

            <div className="space-y-2">
              {practice.knowledgeCheck.options.map((opt, idx) => {
                const picked = knowledgePick === idx;
                const right = idx === practice.knowledgeCheck.correctIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setKnowledgePick(idx);
                      if (right) soundFx.playCodeSuccess();
                      else soundFx.playError();
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-2 ${
                      picked
                        ? right
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold'
                          : 'bg-rose-50 border-rose-400 text-rose-900'
                        : 'bg-[#FAF8F3] border-slate-200 text-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <span>{opt}</span>
                    {picked && right && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {knowledgePick !== null && (
              <div
                className={`p-3 rounded-xl text-xs leading-relaxed ${
                  knowledgeCorrect
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    : 'bg-amber-50 text-amber-900 border border-amber-200'
                }`}
              >
                {knowledgeCorrect
                  ? `Great job! ${practice.knowledgeCheck.explanation}`
                  : `Try again! Hint: ${practice.knowledgeCheck.explanation}`}
              </div>
            )}
          </div>

          {/* Section F & G: Lesson Completion & Battle Gate */}
          <div className="p-5 rounded-2xl bg-white border border-amber-200/90 space-y-3.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700">Practice Progress</span>
              <span className="font-mono font-bold text-emerald-700">
                {solvedCount} / 5 Solved
              </span>
            </div>

            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${Math.min(100, (solvedCount / 5) * 100)}%` }}
              />
            </div>

            {!readyForBattle ? (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-amber-700" />
                  Complete Lesson Prep Before Battle
                </div>
                <p>
                  Answer the <strong>Battle Readiness Check</strong> above and solve at least{' '}
                  <strong>1 more activity in Section E</strong> to unlock the arena!
                </p>
                {activeSection !== 'practice' && (
                  <button
                    type="button"
                    onClick={() => setActiveSection('practice')}
                    className="mt-1 font-bold text-emerald-700 underline"
                  >
                    Jump to Section E Practice
                  </button>
                )}
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                <strong>Ready for Battle!</strong> You understand{' '}
                <em>{guide.conceptTitle}</em>. Let’s take on {challenge.enemyName}!
              </div>
            )}

            <button
              type="button"
              disabled={!readyForBattle}
              onClick={() => {
                soundFx.playClick();
                onCompleteLesson(challenge.id);
                onContinueToBattle();
              }}
              className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-sm sm:text-base shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {isLessonCompleted ? 'Lesson Mastered · Enter Battle' : 'Complete Lesson & Enter Battle'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
