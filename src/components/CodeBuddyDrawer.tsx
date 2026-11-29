import React, { useState } from 'react';
import { Lightbulb, Send, Sparkles, AlertCircle, Eye, X, Loader2 } from 'lucide-react';
import type { ExperienceLevel, ProgrammingLanguage } from '../types/game';

interface CodeBuddyDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  language: ProgrammingLanguage;
  experienceLevel: ExperienceLevel;
  worldTitle: string;
  lessonTitle: string;
  challengeTitle: string;
  challengeObjective: string;
  playerCode: string;
  executionOutput: string;
  executionError: string;
}

interface BuddyMessage {
  role: 'buddy' | 'player';
  text: string;
  modeLabel?: string;
}

export const CodeBuddyDrawer: React.FC<CodeBuddyDrawerProps> = ({
  isOpen,
  onClose,
  language,
  experienceLevel,
  worldTitle,
  lessonTitle,
  challengeTitle,
  challengeObjective,
  playerCode,
  executionOutput,
  executionError,
}) => {
  const [messages, setMessages] = useState<BuddyMessage[]>([
    {
      role: 'buddy',
      modeLabel: 'Companion Ready',
      text: "Hoot! I'm Code Buddy. Stuck on a bug or want a gentle clue? Pick a hint level below or ask me anything!",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hintsUsed, setHintsUsed] = useState<string[]>([]);

  if (!isOpen) return null;

  async function requestBuddy(
    hintLevel: '1' | '2' | '3' | 'solution' | 'explain_error' | 'chat',
    customQuestion?: string
  ) {
    setLoading(true);
    setErrorMsg(null);

    const modeLabels: Record<typeof hintLevel, string> = {
      '1': 'Hint 1 · Small Clue',
      '2': 'Hint 2 · Concept',
      '3': 'Hint 3 · Logic Steps',
      solution: 'Complete Solution',
      explain_error: 'Error Helper',
      chat: 'Code Buddy Reply',
    };

    if (customQuestion) {
      setMessages((prev) => [...prev, { role: 'player', text: customQuestion }]);
    }

    try {
      const res = await fetch('/api/code-buddy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          experienceLevel,
          worldTitle,
          lessonTitle,
          challengeTitle,
          challengeObjective,
          playerCode,
          executionOutput,
          executionError,
          hintLevel,
          previousHints: hintsUsed,
          userMessage: customQuestion || '',
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        setErrorMsg(
          data.error || 'Code Buddy is resting right now. Check your Gemini API key configuration.'
        );
      } else {
        setMessages((prev) => [
          ...prev,
          { role: 'buddy', text: data.reply!, modeLabel: modeLabels[hintLevel] },
        ]);
        if (hintLevel === '1' || hintLevel === '2' || hintLevel === '3') {
          setHintsUsed((prev) => [...prev, data.reply!]);
        }
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to reach Code Buddy server.');
    } finally {
      setLoading(false);
    }
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    setInput('');
    requestBuddy('chat', trimmed);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[#FFFDF8] border-l border-amber-200/80 shadow-2xl flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-amber-100 bg-gradient-to-r from-amber-50/90 via-orange-50/70 to-teal-50/70">
        <div className="flex items-center gap-3">
          <img
            src="/src/assets/images/code_buddy_portrait_1795968037337.jpg"
            alt="Code Buddy clockwork owl companion"
            referrerPolicy="no-referrer"
            className="w-11 h-11 rounded-xl object-cover border border-amber-200 shadow-sm"
          />
          <div>
            <h3 className="font-display font-bold text-slate-900 text-base leading-tight">
              Code Buddy
            </h3>
            <p className="text-xs text-slate-600">
              {language === 'python' ? 'Python' : 'C++'} Tutor · {lessonTitle}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-amber-100/60 transition-colors"
          aria-label="Close Code Buddy"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Progressive Hint Buttons */}
      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70">
        <p className="text-xs font-medium text-slate-500 mb-2">Progressive Hint Ladder</p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={() => requestBuddy('1')}
            className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-colors disabled:opacity-50"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            Hint 1 (Clue)
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => requestBuddy('2')}
            className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-cyan-50 text-cyan-800 border border-cyan-200 hover:bg-cyan-100 transition-colors disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Hint 2 (Concept)
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => requestBuddy('3')}
            className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-violet-50 text-violet-800 border border-violet-200 hover:bg-violet-100 transition-colors disabled:opacity-50"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            Hint 3 (Logic)
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => requestBuddy('solution')}
            className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 transition-colors disabled:opacity-50"
          >
            <Eye className="w-3.5 h-3.5" />
            Show Solution
          </button>
        </div>

        {executionError && (
          <button
            type="button"
            disabled={loading}
            onClick={() => requestBuddy('explain_error')}
            className="mt-2 w-full flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100 transition-colors disabled:opacity-50"
          >
            <AlertCircle className="w-3.5 h-3.5" />
            Explain My Error Simply
          </button>
        )}
      </div>

      {/* Chat Log */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${msg.role === 'player' ? 'items-end' : 'items-start'}`}
          >
            {msg.modeLabel && (
              <span className="text-[11px] font-medium text-slate-500 mb-1 px-1">
                {msg.modeLabel}
              </span>
            )}
            <div
              className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'player'
                  ? 'bg-slate-800 text-white'
                  : 'bg-white border border-amber-200/80 text-slate-800 shadow-xs'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-slate-500 px-2 py-1">
            <Loader2 className="w-4 h-4 animate-spin text-teal-600" />
            <span>Code Buddy is thinking...</span>
          </div>
        )}

        {errorMsg && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800">
            {errorMsg}
          </div>
        )}
      </div>

      {/* Question Form */}
      <form onSubmit={handleSend} className="p-3 border-t border-slate-200 bg-white flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Code Buddy a question..."
          className="flex-1 px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-4 py-2 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors disabled:opacity-50 inline-flex items-center gap-1.5"
        >
          <Send className="w-4 h-4" />
          Ask
        </button>
      </form>
    </div>
  );
};
