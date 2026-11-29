import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Mail,
  Sparkles,
  User as UserIcon,
} from 'lucide-react';
import {
  formatFirebaseAuthError,
  resetPassword,
  signInWithEmail,
  signInWithGoogle,
  signUpWithEmail,
} from '../firebase/firebase';
import { soundFx } from '../services/sound';
import { AudioControls } from './AudioControls';
import { CodeBuddyMascot, type BuddyFocusTarget } from './CodeBuddyMascot';

interface AuthGateProps {
  onContinueAsGuest: () => void;
  hasLocalGuestSave: boolean;
}

type AuthMode = 'signin' | 'signup' | 'forgot';

const REMEMBERED_EMAIL_KEY = 'codequest_remembered_email_v1';

const FIREFLIES = [
  { left: '6%', top: '28%', delay: 0.2, duration: 5.2, size: 7, color: 'bg-amber-200' },
  { left: '14%', top: '62%', delay: 1.1, duration: 4.8, size: 6, color: 'bg-emerald-200' },
  { left: '22%', top: '42%', delay: 2.0, duration: 5.8, size: 8, color: 'bg-amber-100' },
  { left: '31%', top: '76%', delay: 0.5, duration: 4.5, size: 6, color: 'bg-violet-200' },
  { left: '41%', top: '22%', delay: 1.6, duration: 6.1, size: 7, color: 'bg-amber-200' },
  { left: '53%', top: '84%', delay: 0.8, duration: 5.0, size: 6, color: 'bg-emerald-200' },
  { left: '68%', top: '16%', delay: 2.3, duration: 5.6, size: 7, color: 'bg-rose-200' },
  { left: '78%', top: '82%', delay: 1.3, duration: 4.7, size: 6, color: 'bg-amber-200' },
  { left: '89%', top: '26%', delay: 0.4, duration: 5.4, size: 8, color: 'bg-emerald-200' },
  { left: '94%', top: '64%', delay: 1.9, duration: 4.9, size: 6, color: 'bg-amber-100' },
];

const CornerFiligree: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 44 44"
    aria-hidden="true"
    className={`w-8 h-8 pointer-events-none select-none ${className}`}
  >
    <path
      d="M4 38 C4 18, 12 8, 36 6"
      fill="none"
      stroke="#CFA55B"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M10 30 C10 18, 16 12, 28 11"
      fill="none"
      stroke="#7CC6AC"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.85"
    />
    <circle cx="9" cy="10" r="3" fill="#E8BE6E" />
    <circle cx="17" cy="8" r="1.8" fill="#B59DF4" />
  </svg>
);

export const AuthGate: React.FC<AuthGateProps> = ({
  onContinueAsGuest,
  hasLocalGuestSave,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const [mode, setMode] = useState<AuthMode>('signin');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState(() => {
    try {
      return window.localStorage.getItem(REMEMBERED_EMAIL_KEY) || '';
    } catch {
      return '';
    }
  });
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [focusTarget, setFocusTarget] = useState<BuddyFocusTarget>('none');
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  // Ensure soft fantasy welcome theme is queued (auto-starts smoothly on first player interaction)
  useEffect(() => {
    soundFx.setMusicTrack('menu');
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const nx = (e.clientX / window.innerWidth - 0.5) * -14;
    const ny = (e.clientY / window.innerHeight - 0.5) * -10;
    setParallax({ x: nx, y: ny });
  };

  const switchMode = (next: AuthMode) => {
    soundFx.playClick();
    setMode(next);
    setErrorMsg(null);
    setInfoMsg(null);
    setFocusTarget('none');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      soundFx.playError();
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (mode === 'forgot') {
      setLoading(true);
      try {
        await resetPassword(trimmedEmail);
        soundFx.playCodeSuccess();
        setInfoMsg(
          `Password reset link sent to ${trimmedEmail}. Check your inbox (and spam folder), then return to sign in.`
        );
      } catch (err) {
        soundFx.playError();
        setErrorMsg(formatFirebaseAuthError(err));
      } finally {
        setLoading(false);
      }
      return;
    }

    if (password.length < 6) {
      soundFx.playError();
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    if (mode === 'signup') {
      if (!username.trim()) {
        soundFx.playError();
        setErrorMsg('Please choose a Trainer Name for your adventure.');
        return;
      }
      if (password !== confirmPassword) {
        soundFx.playError();
        setErrorMsg('Passwords do not match. Please re-enter your confirmation password.');
        return;
      }
    }

    setLoading(true);
    try {
      if (mode === 'signup') {
        await signUpWithEmail(trimmedEmail, password, username.trim());
      } else {
        try {
          if (rememberMe) {
            window.localStorage.setItem(REMEMBERED_EMAIL_KEY, trimmedEmail);
          } else {
            window.localStorage.removeItem(REMEMBERED_EMAIL_KEY);
          }
        } catch {
          // Ignore storage restrictions cleanly
        }
        await signInWithEmail(trimmedEmail, password, rememberMe);
      }
      setCelebrating(true);
      soundFx.playUnlockOrEvolve();
    } catch (err) {
      soundFx.playError();
      setErrorMsg(formatFirebaseAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    soundFx.playClick();
    setErrorMsg(null);
    setInfoMsg(null);
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      setCelebrating(true);
      soundFx.playUnlockOrEvolve();
    } catch (err) {
      soundFx.playError();
      setErrorMsg(formatFirebaseAuthError(err));
    } finally {
      setGoogleLoading(false);
    }
  };

  const activePasswordVisible =
    (focusTarget === 'password' && showPassword) ||
    (focusTarget === 'confirm' && showConfirm);

  return (
    <div
      onPointerMove={handlePointerMove}
      className="min-h-screen w-full relative overflow-x-hidden bg-gradient-to-b from-[#D7ECFF] via-[#EFE6FA] to-[#E3F5ED] text-[#261D3A] flex flex-col"
    >
      {/* Full-Screen Illustrated Fantasy Environment Layers */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Desktop Panoramic Illustrated Realm with Subtle Parallax */}
        <div
          className="hidden md:block absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: prefersReducedMotion
              ? 'scale(1.02)'
              : `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.045)`,
          }}
        >
          <img
            src="/src/assets/images/auth_enchanted_realm_1795974538413.jpg"
            alt="Enchanted CodeQuest fantasy forest, floating castle islands, glowing mushrooms, and crystal stream"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Mobile Recomposition Illustrated Realm */}
        <div className="md:hidden absolute inset-0">
          <img
            src="/src/assets/images/auth_enchanted_realm_mobile_1795974539113.jpg"
            alt="CodeQuest enchanted sky castle and forest critters"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Soft Atmospheric Lighting Veil for Contrast Balance */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF9EE]/45 via-transparent to-[#24193A]/20" />
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[56%] bg-gradient-to-l from-[#FDF7EB]/35 via-[#FDF7EB]/12 to-transparent" />

        {/* Slowly Drifting Dreamy Clouds (Compositor-only transforms) */}
        {!prefersReducedMotion && (
          <>
            <motion.svg
              viewBox="0 0 260 80"
              initial={{ x: '-10%' }}
              animate={{ x: ['0%', '6%', '0%'] }}
              transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute top-14 left-[10%] w-64 opacity-45"
            >
              <path
                d="M36 64 H212 C232 64 244 52 242 38 C240 24 224 18 208 24 C198 8 172 4 152 16 C138 6 112 8 100 22 C84 14 62 18 54 32 C34 32 22 44 26 56 C28 61 32 64 36 64 Z"
                fill="#FFFDF8"
              />
            </motion.svg>

            <motion.svg
              viewBox="0 0 220 70"
              initial={{ x: '4%' }}
              animate={{ x: ['4%', '-5%', '4%'] }}
              transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden lg:block absolute top-24 left-[44%] w-52 opacity-35"
            >
              <path
                d="M28 56 H184 C200 56 210 46 208 34 C206 22 190 16 176 22 C166 8 144 6 128 16 C116 8 94 10 84 22 C70 16 52 20 44 32 C28 32 18 42 22 51 C24 54 26 56 28 56 Z"
                fill="#F7EFFF"
              />
            </motion.svg>
          </>
        )}

        {/* Gentle Glowing Forest Flora Shimmer */}
        {!prefersReducedMotion && (
          <>
            <motion.div
              animate={{ opacity: [0.22, 0.48, 0.22], scale: [1, 1.08, 1] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-6 left-[8%] w-44 h-28 rounded-full bg-emerald-200/50 blur-2xl"
            />
            <motion.div
              animate={{ opacity: [0.2, 0.45, 0.2], scale: [1, 1.1, 1] }}
              transition={{ duration: 5.4, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-8 right-[10%] w-48 h-28 rounded-full bg-violet-200/55 blur-2xl"
            />
          </>
        )}

        {/* Floating Fireflies & Golden Sparkles */}
        {FIREFLIES.map((fly, idx) => (
          <motion.div
            key={idx}
            initial={prefersReducedMotion ? false : { opacity: 0.3, y: 0 }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.6 }
                : {
                    opacity: [0.25, 0.95, 0.35, 0.85, 0.25],
                    y: [-10, 8, -14, 4, -10],
                    x: [0, 6, -4, 5, 0],
                  }
            }
            transition={{
              duration: fly.duration,
              delay: fly.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: fly.left,
              top: fly.top,
              width: fly.size,
              height: fly.size,
            }}
            className={`absolute rounded-full ${fly.color} shadow-[0_0_12px_rgba(253,224,71,0.85)]`}
          />
        ))}
      </div>

      {/* Top Bar: Audio Controls */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-3 sm:pt-4 flex items-center justify-end">
        <div className="bg-[#FFFBF2]/88 backdrop-blur-md border border-[#DFC793]/80 rounded-2xl p-1 shadow-sm">
          <AudioControls compact={false} />
        </div>
      </div>

      {/* Prominent Upper Logo & Tagline Crest */}
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 text-center px-4 pt-1 pb-3 sm:pb-5"
      >
        <div className="inline-flex flex-col items-center">
          {/* Ornate Fantasy Title Crest */}
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 36 24" className="w-7 h-5 sm:w-9 sm:h-6 text-[#C8943A]" aria-hidden="true">
              <path
                d="M34 12 C22 12, 16 4, 4 12 C16 20, 22 12, 34 12 Z"
                fill="#FCE7B2"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <circle cx="14" cy="12" r="2.2" fill="currentColor" />
            </svg>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#251C3A] drop-shadow-[0_2px_14px_rgba(255,252,244,0.98)]">
              CodeQuest
            </h1>
            <svg viewBox="0 0 36 24" className="w-7 h-5 sm:w-9 sm:h-6 text-[#C8943A]" aria-hidden="true">
              <path
                d="M2 12 C14 12, 20 4, 32 12 C20 20, 14 12, 2 12 Z"
                fill="#FCE7B2"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <circle cx="22" cy="12" r="2.2" fill="currentColor" />
            </svg>
          </div>

          <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#35294D] drop-shadow-[0_1px_10px_rgba(255,252,244,0.98)]">
            Your code. Your creatures. Your adventure.
          </p>
        </div>
      </motion.header>

      {/* Main Illustrated Stage: Open Scenery Left + Code Buddy Peeking Beside Enchanted Portal Right */}
      <main className="relative z-20 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pb-8 pt-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
          {/* Open Fantasy Vista Column (Desktop keeps floating castle, waterfall & forest critters visible!) */}
          <div className="hidden lg:flex lg:col-span-5 flex-col justify-end min-h-[380px] pr-4">
            {hasLocalGuestSave && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="max-w-sm p-4 rounded-2xl bg-[#FFFBF2]/90 backdrop-blur-md border border-[#D8B979] shadow-lg text-xs text-[#3C2F54] leading-relaxed"
              >
                <div className="font-display font-bold text-[#251C3A] text-sm flex items-center gap-1.5 mb-1">
                  <Compass className="w-4 h-4 text-[#23946D]" />
                  Local Adventure Found
                </div>
                Sign in or create an account to automatically carry your existing creatures, coins,
                and Field Guide mastery into your cloud save.
              </motion.div>
            )}
          </div>

          {/* Code Buddy + Ornate Enchanted Portal Auth Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col md:flex-row items-center md:items-end justify-center lg:justify-end"
          >
            {/* Mobile / Tablet Code Buddy peeking cleanly over the portal top */}
            <div className="md:hidden -mb-5 z-30">
              <CodeBuddyMascot
                focusTarget={focusTarget}
                isPasswordVisible={activePasswordVisible}
                isCelebrating={celebrating || Boolean(infoMsg)}
                hasError={Boolean(errorMsg)}
                mode={mode}
                placement="top"
              />
            </div>

            {/* Desktop Code Buddy resting beside & peeking into the Enchanted Portal */}
            <div className="hidden md:flex md:-mr-6 lg:-mr-7 md:mb-10 z-30 shrink-0">
              <CodeBuddyMascot
                focusTarget={focusTarget}
                isPasswordVisible={activePasswordVisible}
                isCelebrating={celebrating || Boolean(infoMsg)}
                hasError={Boolean(errorMsg)}
                mode={mode}
                placement="side"
              />
            </div>

            {/* Ornate Enchanted Storybook Portal Panel */}
            <section
              aria-label="Adventurer Sign In Portal"
              className="relative w-full max-w-[465px] rounded-[28px] bg-[#FFFDF7]/93 backdrop-blur-md border-2 border-[#D7B572] shadow-[0_22px_55px_rgba(48,34,78,0.24),0_0_0_5px_rgba(255,255,255,0.48)] p-6 sm:p-7 pt-8 sm:pt-8"
            >
              {/* Decorative Fantasy Scrollwork Corners */}
              <CornerFiligree className="absolute top-2.5 left-2.5" />
              <CornerFiligree className="absolute top-2.5 right-2.5 -scale-x-100" />
              <CornerFiligree className="absolute bottom-2.5 left-2.5 -scale-y-100" />
              <CornerFiligree className="absolute bottom-2.5 right-2.5 scale-x-[-1] scale-y-[-1]" />

              {/* Top Portal Arched Crest Ornament */}
              <div
                aria-hidden="true"
                className="hidden md:flex absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1 rounded-t-2xl rounded-b-lg bg-gradient-to-b from-[#FFFDF7] to-[#F7E9C8] border border-[#D7B572] shadow-xs items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C68B2C]" />
                <span className="font-display text-[11px] font-bold tracking-wide text-[#5C441D] whitespace-nowrap">
                  Adventurer’s Gate
                </span>
              </div>

              <div className="relative z-10 space-y-4">
                {/* Mobile Guest Save Notice */}
                {hasLocalGuestSave && (
                  <div className="lg:hidden p-3 rounded-xl bg-[#EEFBF5] border border-[#9CD9BF] text-xs text-[#19533E] leading-relaxed">
                    <strong>Local Guest Save Ready:</strong> Sign in or register to sync your
                    existing creatures and coins to the cloud.
                  </div>
                )}

                {/* Sign In / Sign Up Bookmark Switcher */}
                {mode !== 'forgot' ? (
                  <div className="space-y-3">
                    <div
                      role="tablist"
                      aria-label="Authentication mode"
                      className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-[#F3EAD7] border border-[#E2CFA8]"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'signin'}
                        onClick={() => switchMode('signin')}
                        className={`min-h-[42px] py-2 px-3 rounded-xl text-sm font-display font-bold transition-all whitespace-nowrap ${
                          mode === 'signin'
                            ? 'bg-gradient-to-b from-white to-[#FFF8EA] text-[#251C3A] shadow-xs border border-[#DFC793]'
                            : 'text-[#6A5C7A] hover:text-[#251C3A]'
                        }`}
                      >
                        Sign In
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'signup'}
                        onClick={() => switchMode('signup')}
                        className={`min-h-[42px] py-2 px-3 rounded-xl text-sm font-display font-bold transition-all whitespace-nowrap ${
                          mode === 'signup'
                            ? 'bg-gradient-to-b from-white to-[#FFF8EA] text-[#251C3A] shadow-xs border border-[#DFC793]'
                            : 'text-[#6A5C7A] hover:text-[#251C3A]'
                        }`}
                      >
                        Create Account
                      </button>
                    </div>

                    <div className="text-center sm:text-left">
                      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#251C3A] leading-tight">
                        {mode === 'signin' ? 'Welcome back, Adventurer!' : 'Begin Your Chronicle'}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#5C4F73] mt-0.5">
                        {mode === 'signin'
                          ? 'Open your spellbook to sync creatures, decks, and realms.'
                          : 'Create your trainer account to save your adventure anywhere.'}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-xl font-extrabold text-[#251C3A]">
                        Restore Your Passkey
                      </h2>
                      <p className="text-xs text-[#5C4F73] mt-0.5">
                        Enter your email and we will send a reset scroll.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => switchMode('signin')}
                      className="text-xs font-bold text-[#1F7F5D] hover:underline whitespace-nowrap pt-1"
                    >
                      Back to Sign In
                    </button>
                  </div>
                )}

                {/* Error & Success Feedback */}
                <AnimatePresence mode="wait">
                  {errorMsg && (
                    <motion.div
                      key="auth-error"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="alert"
                      className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-start gap-2 leading-relaxed"
                    >
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </motion.div>
                  )}

                  {infoMsg && (
                    <motion.div
                      key="auth-info"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="status"
                      className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 flex items-start gap-2 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{infoMsg}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Form Fields with Animated Mode Transitions */}
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <AnimatePresence initial={false}>
                    {mode === 'signup' && (
                      <motion.div
                        key="signup-username"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                      >
                        <label
                          htmlFor="auth-username"
                          className="block text-xs font-bold text-[#3C2F54] mb-1"
                        >
                          Trainer Name
                        </label>
                        <div className="relative">
                          <UserIcon className="w-4 h-4 text-[#8777A1] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            id="auth-username"
                            type="text"
                            maxLength={32}
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            onFocus={() => setFocusTarget('username')}
                            onBlur={() => setFocusTarget('none')}
                            placeholder="e.g., Aria"
                            className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl border border-[#D8C7A5] bg-[#FAF5EA] text-sm text-[#241C36] placeholder:text-[#9A8CAE] focus:outline-none focus:border-[#2E9D75] focus:ring-3 focus:ring-[#2E9D75]/20 transition-colors"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div>
                    <label
                      htmlFor="auth-email"
                      className="block text-xs font-bold text-[#3C2F54] mb-1"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#8777A1] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="auth-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onFocus={() => setFocusTarget('email')}
                        onBlur={() => setFocusTarget('none')}
                        placeholder="adventurer@example.com"
                        className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl border border-[#D8C7A5] bg-[#FAF5EA] text-sm text-[#241C36] placeholder:text-[#9A8CAE] focus:outline-none focus:border-[#2E9D75] focus:ring-3 focus:ring-[#2E9D75]/20 transition-colors"
                      />
                    </div>
                  </div>

                  {mode !== 'forgot' && (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label
                          htmlFor="auth-password"
                          className="block text-xs font-bold text-[#3C2F54]"
                        >
                          Password
                        </label>
                        {mode === 'signin' && (
                          <button
                            type="button"
                            onClick={() => switchMode('forgot')}
                            className="text-xs font-bold text-[#1F7F5D] hover:underline focus-visible:outline-none focus-visible:underline"
                          >
                            Forgot password?
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <KeyRound className="w-4 h-4 text-[#8777A1] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="auth-password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          onFocus={() => setFocusTarget('password')}
                          onBlur={() => setFocusTarget('none')}
                          placeholder="At least 6 characters"
                          className="w-full min-h-[44px] pl-10 pr-11 py-2.5 rounded-xl border border-[#D8C7A5] bg-[#FAF5EA] text-sm text-[#241C36] placeholder:text-[#9A8CAE] focus:outline-none focus:border-[#2E9D75] focus:ring-3 focus:ring-[#2E9D75]/20 transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            soundFx.playClick();
                            setShowPassword((s) => !s);
                          }}
                          onMouseDown={(e) => e.preventDefault()}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center text-[#786891] hover:text-[#251C3A] hover:bg-[#EFE4CE]/70 transition-colors"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {mode === 'signin' && (
                    <div className="flex items-center justify-between pt-0.5">
                      <label className="inline-flex items-center gap-2 cursor-pointer select-none text-xs font-medium text-[#4D3F66]">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={rememberMe}
                          onClick={() => {
                            soundFx.playClick();
                            setRememberMe((prev) => !prev);
                          }}
                          className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                            rememberMe
                              ? 'bg-[#269971] border-[#1D7959] text-white'
                              : 'bg-[#FAF5EA] border-[#CEBA93] text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </button>
                        <span>Remember me on this device</span>
                      </label>
                    </div>
                  )}

                  <AnimatePresence initial={false}>
                    {mode === 'signup' && (
                      <motion.div
                        key="signup-confirm"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                      >
                        <label
                          htmlFor="auth-confirm"
                          className="block text-xs font-bold text-[#3C2F54] mb-1"
                        >
                          Confirm Password
                        </label>
                        <div className="relative">
                          <KeyRound className="w-4 h-4 text-[#8777A1] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            id="auth-confirm"
                            type={showConfirm ? 'text' : 'password'}
                            autoComplete="new-password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            onFocus={() => setFocusTarget('confirm')}
                            onBlur={() => setFocusTarget('none')}
                            placeholder="Re-enter your password"
                            className="w-full min-h-[44px] pl-10 pr-11 py-2.5 rounded-xl border border-[#D8C7A5] bg-[#FAF5EA] text-sm text-[#241C36] placeholder:text-[#9A8CAE] focus:outline-none focus:border-[#2E9D75] focus:ring-3 focus:ring-[#2E9D75]/20 transition-colors"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              soundFx.playClick();
                              setShowConfirm((s) => !s);
                            }}
                            onMouseDown={(e) => e.preventDefault()}
                            aria-label={
                              showConfirm ? 'Hide confirm password' : 'Show confirm password'
                            }
                            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center text-[#786891] hover:text-[#251C3A] hover:bg-[#EFE4CE]/70 transition-colors"
                          >
                            {showConfirm ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Primary Sculpted Fantasy Game Action Button */}
                  <button
                    type="submit"
                    disabled={loading || googleLoading}
                    className="w-full min-h-[48px] py-3 px-5 rounded-2xl bg-gradient-to-b from-[#34B88A] to-[#228F69] text-white font-display font-bold text-sm sm:text-base border border-[#1B7555] shadow-[0_4px_0_#176348,0_10px_22px_rgba(34,143,105,0.28)] hover:brightness-105 active:translate-y-[2px] active:shadow-[0_2px_0_#176348] transition-all flex items-center justify-center gap-2 disabled:opacity-60 whitespace-nowrap"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                    {mode === 'signin'
                      ? 'Enter the Realm'
                      : mode === 'signup'
                        ? 'Create Trainer Account'
                        : 'Send Password Reset Email'}
                  </button>
                </form>

                {mode !== 'forgot' && (
                  <>
                    <div className="relative flex items-center py-0.5">
                      <div className="flex-grow border-t border-[#E4D3B2]" />
                      <span className="shrink mx-3 text-[11px] font-semibold text-[#7A6C8E]">
                        or continue with
                      </span>
                      <div className="flex-grow border-t border-[#E4D3B2]" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Sculpted Google Sign-In Button with Authentic Google G */}
                      <button
                        type="button"
                        disabled={loading || googleLoading}
                        onClick={handleGoogleSignIn}
                        className="min-h-[44px] py-2.5 px-4 rounded-xl bg-gradient-to-b from-white to-[#F7F0E2] border border-[#D4C098] shadow-[0_3px_0_#C7B082] text-[#261D3A] text-xs sm:text-sm font-semibold hover:brightness-[1.02] active:translate-y-[1.5px] active:shadow-[0_1.5px_0_#C7B082] transition-all flex items-center justify-center gap-2 disabled:opacity-60 whitespace-nowrap"
                      >
                        {googleLoading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fill="#4285F4"
                              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                            />
                            <path
                              fill="#34A853"
                              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                            />
                            <path
                              fill="#EA4335"
                              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                            />
                          </svg>
                        )}
                        <span>Google</span>
                      </button>

                      {/* Sculpted Guest Adventure Button */}
                      <button
                        type="button"
                        disabled={loading || googleLoading}
                        onClick={() => {
                          soundFx.playClick();
                          onContinueAsGuest();
                        }}
                        className="min-h-[44px] py-2.5 px-4 rounded-xl bg-gradient-to-b from-[#FFF5EA] to-[#FBE4CD] border border-[#E2B58A] shadow-[0_3px_0_#CE9968] text-[#5B3519] text-xs sm:text-sm font-semibold hover:brightness-[1.02] active:translate-y-[1.5px] active:shadow-[0_1.5px_0_#CE9968] transition-all flex items-center justify-center gap-1.5 disabled:opacity-60 whitespace-nowrap"
                      >
                        <Compass className="w-4 h-4 shrink-0 text-[#B86A2E]" />
                        <span>{hasLocalGuestSave ? 'Resume Guest' : 'Play as Guest'}</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </section>
          </motion.div>
        </div>
      </main>
    </div>
  );
};
