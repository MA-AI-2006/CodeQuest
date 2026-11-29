import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export type BuddyFocusTarget = 'none' | 'username' | 'email' | 'password' | 'confirm';
export type BuddyMood = 'idle' | 'curious' | 'shy' | 'peeking' | 'celebrate' | 'oops';

interface CodeBuddyMascotProps {
  focusTarget: BuddyFocusTarget;
  isPasswordVisible: boolean;
  isCelebrating: boolean;
  hasError: boolean;
  mode: 'signin' | 'signup' | 'forgot';
  /** Desktop looks right toward the form; mobile peeks down over the portal edge */
  placement?: 'side' | 'top';
  className?: string;
}

export const CodeBuddyMascot: React.FC<CodeBuddyMascotProps> = ({
  focusTarget,
  isPasswordVisible,
  isCelebrating,
  hasError,
  mode,
  placement = 'side',
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Natural periodic blinking
  useEffect(() => {
    if (prefersReducedMotion) return;
    let blinkTimeout: number | null = null;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = window.setTimeout(() => setIsBlinking(false), 150);
    }, 3400);

    return () => {
      window.clearInterval(interval);
      if (blinkTimeout) window.clearTimeout(blinkTimeout);
    };
  }, [prefersReducedMotion]);

  const isPasswordField = focusTarget === 'password' || focusTarget === 'confirm';

  const mood: BuddyMood = isCelebrating
    ? 'celebrate'
    : isPasswordField
      ? isPasswordVisible
        ? 'peeking'
        : 'shy'
      : hasError
        ? 'oops'
        : focusTarget !== 'none'
          ? 'curious'
          : 'idle';

  // Compute pupil gaze offset toward the active input field
  const pupilOffset = (() => {
    if (mood === 'shy') return { x: 0, y: 0 };
    if (mood === 'peeking') return placement === 'side' ? { x: 3.5, y: 1 } : { x: 0, y: 3 };
    if (mood === 'celebrate') return { x: 0, y: -1.5 };

    if (placement === 'top') {
      switch (focusTarget) {
        case 'username':
          return { x: -1.5, y: 3.5 };
        case 'email':
          return { x: 0, y: 4 };
        default:
          return isHovered ? { x: 0, y: -1 } : { x: 0, y: 2 };
      }
    }

    // Side placement: form sits to the right of Code Buddy
    switch (focusTarget) {
      case 'username':
        return { x: 4.5, y: -1.5 };
      case 'email':
        return { x: 5, y: 1.5 };
      case 'password':
      case 'confirm':
        return { x: 4.5, y: 3 };
      default:
        return isHovered ? { x: 2, y: -1 } : { x: 3, y: 0.5 };
    }
  })();

  const bodyTilt =
    mood === 'celebrate'
      ? 0
      : mood === 'oops'
        ? -6
        : focusTarget === 'username'
          ? 4
          : focusTarget === 'email'
            ? 5
            : 0;

  const speechLine = (() => {
    if (mood === 'celebrate') return 'Hooray! Portal open!';
    if (mood === 'shy') return 'No peeking at your secret rune!';
    if (mood === 'peeking') return 'Ooh—just one tiny peek?';
    if (mood === 'oops') return 'Hmm, let us check that spell!';
    if (focusTarget === 'username') return 'What a heroic trainer name!';
    if (focusTarget === 'email') return 'Ready to link your quest tome!';
    if (mode === 'signup') return 'New adventurer? Welcome!';
    if (mode === 'forgot') return 'We will recover your key!';
    if (isHovered) return 'Hiya! Ready to code?';
    return null;
  })();

  return (
    <div
      className={`relative select-none flex flex-col items-center ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Cute contextual whisper ribbon above Code Buddy */}
      {speechLine && (
        <motion.div
          key={speechLine}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.18 }}
          className="mb-1.5 px-3 py-1 rounded-xl bg-[#FFFDF7]/95 border border-[#DFC793] shadow-sm text-[11px] sm:text-xs font-semibold text-[#3C2F54] whitespace-nowrap"
        >
          {speechLine}
        </motion.div>
      )}

      {/* Floating Mascot SVG */}
      <motion.div
        animate={
          prefersReducedMotion
            ? {}
            : mood === 'celebrate'
              ? { y: [0, -14, 0, -10, 0], rotate: [0, -5, 5, -3, 0], scale: [1, 1.07, 1] }
              : { y: [0, -7, 0], rotate: bodyTilt }
        }
        transition={
          mood === 'celebrate'
            ? { duration: 0.85, ease: 'easeOut' }
            : {
                y: { duration: 3.1, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 0.25, ease: 'easeOut' },
              }
        }
        className="relative"
      >
        {/* Soft magical glow behind Code Buddy */}
        <div
          aria-hidden="true"
          className={`absolute inset-2 rounded-full blur-xl transition-colors duration-300 ${
            mood === 'celebrate'
              ? 'bg-amber-300/60'
              : mood === 'shy'
                ? 'bg-rose-200/50'
                : 'bg-emerald-200/50'
          }`}
        />

        <svg
          viewBox="0 0 200 215"
          className="relative w-36 h-40 sm:w-44 sm:h-48 lg:w-52 lg:h-56 drop-shadow-[0_12px_18px_rgba(45,35,70,0.22)]"
          role="img"
          aria-label="Code Buddy, your friendly magical robot-creature guide"
        >
          <defs>
            {/* Pearly Mint-Cream Head & Body Gradient */}
            <linearGradient id="cbBodyGrad" x1="20%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#F4FFF9" />
              <stop offset="48%" stopColor="#B8F0DB" />
              <stop offset="100%" stopColor="#8FDCC7" />
            </linearGradient>

            {/* Lavender Cap / Ear Fin Gradient */}
            <linearGradient id="cbLavenderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DDD2FE" />
              <stop offset="100%" stopColor="#B29BF5" />
            </linearGradient>

            {/* Soft Peach Cheek & Accent Gradient */}
            <linearGradient id="cbGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#E9AF4B" />
            </linearGradient>

            {/* Visor Screen Gradient */}
            <linearGradient id="cbVisorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3B2E58" />
              <stop offset="100%" stopColor="#241B3B" />
            </linearGradient>

            {/* Crystal Star Glow */}
            <radialGradient id="cbCrystalGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF7CC" />
              <stop offset="55%" stopColor="#FCD34D" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Celebratory Starburst Sparkles */}
          {mood === 'celebrate' && (
            <g>
              <path
                d="M28 52 L32 42 L36 52 L46 56 L36 60 L32 70 L28 60 L18 56 Z"
                fill="#FCD34D"
              />
              <path
                d="M168 46 L171 38 L174 46 L182 49 L174 52 L171 60 L168 52 L160 49 Z"
                fill="#F9A8D4"
              />
              <circle cx="48" cy="24" r="4" fill="#6EE7B7" />
              <circle cx="152" cy="24" r="4.5" fill="#C4B5FD" />
            </g>
          )}

          {/* Little Fairy Leaf-Wings Behind Back */}
          <motion.g
            animate={
              prefersReducedMotion
                ? {}
                : { rotate: mood === 'celebrate' ? [-8, 10, -8] : [-3, 3, -3] }
            }
            transition={{ duration: mood === 'celebrate' ? 0.35 : 2.2, repeat: Infinity }}
            style={{ originX: '100px', originY: '132px' }}
          >
            <path
              d="M52 126 C26 112, 18 134, 34 148 C43 155, 55 148, 58 140 Z"
              fill="#DFD4FF"
              stroke="#9D84E8"
              strokeWidth="2.5"
              opacity="0.92"
            />
            <path
              d="M148 126 C174 112, 182 134, 166 148 C157 155, 145 148, 142 140 Z"
              fill="#DFD4FF"
              stroke="#9D84E8"
              strokeWidth="2.5"
              opacity="0.92"
            />
          </motion.g>

          {/* Cute Stubby Feet */}
          <ellipse
            cx="78"
            cy="189"
            rx="16"
            ry="10"
            fill="url(#cbLavenderGrad)"
            stroke="#5D4B8A"
            strokeWidth="2.5"
          />
          <ellipse
            cx="122"
            cy="189"
            rx="16"
            ry="10"
            fill="url(#cbLavenderGrad)"
            stroke="#5D4B8A"
            strokeWidth="2.5"
          />
          <ellipse cx="76" cy="186" rx="7" ry="3.5" fill="#F5F3FF" opacity="0.7" />
          <ellipse cx="120" cy="186" rx="7" ry="3.5" fill="#F5F3FF" opacity="0.7" />

          {/* Rounded Chibi Torso */}
          <rect
            x="56"
            y="120"
            width="88"
            height="68"
            rx="34"
            fill="url(#cbBodyGrad)"
            stroke="#467E6E"
            strokeWidth="2.8"
          />

          {/* Cream Belly Plate + Magical Golden Rune Heart */}
          <rect
            x="71"
            y="134"
            width="58"
            height="42"
            rx="21"
            fill="#FFFDF7"
            stroke="#C7E8DC"
            strokeWidth="2"
          />
          {/* Tiny Code Crest < > / Gem */}
          <circle cx="100" cy="155" r="11" fill="#FEF3C7" stroke="#E2B154" strokeWidth="2" />
          <path
            d="M95 151 L91 155 L95 159 M105 151 L109 155 L105 159 M101.5 150 L98.5 160"
            stroke="#9A6716"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Magical Antenna Stem & Floating Star Crystal */}
          <path
            d="M100 44 C100 34, 102 28, 100 21"
            stroke="#5D4B8A"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="100" cy="17" r="16" fill="url(#cbCrystalGlow)" />
          <path
            d="M100 5 L108 17 L100 29 L92 17 Z"
            fill="url(#cbGoldGrad)"
            stroke="#9A6716"
            strokeWidth="2"
          />
          <circle cx="98" cy="14" r="2.2" fill="#FFFFFF" opacity="0.9" />

          {/* Side Lavender Ear-Pods (Creature Ears / Headphone Gems) */}
          <path
            d="M42 84 C29 70, 26 94, 34 106 C38 112, 46 112, 48 104 Z"
            fill="url(#cbLavenderGrad)"
            stroke="#5D4B8A"
            strokeWidth="2.6"
          />
          <path
            d="M158 84 C171 70, 174 94, 166 106 C162 112, 154 112, 152 104 Z"
            fill="url(#cbLavenderGrad)"
            stroke="#5D4B8A"
            strokeWidth="2.6"
          />
          <circle cx="38" cy="95" r="4.5" fill="#FDE68A" />
          <circle cx="162" cy="95" r="4.5" fill="#FDE68A" />

          {/* Rounded Cute Head */}
          <rect
            x="40"
            y="42"
            width="120"
            height="92"
            rx="44"
            fill="url(#cbBodyGrad)"
            stroke="#467E6E"
            strokeWidth="2.8"
          />
          {/* Top Highlight Gloss */}
          <ellipse cx="86" cy="52" rx="28" ry="6" fill="#FFFFFF" opacity="0.65" />

          {/* Golden Collar Rim */}
          <path
            d="M66 128 Q100 137 134 128"
            stroke="url(#cbGoldGrad)"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Expressive Face Screen / Visor */}
          <rect
            x="53"
            y="57"
            width="94"
            height="62"
            rx="28"
            fill="url(#cbVisorGrad)"
            stroke="#6C5B95"
            strokeWidth="2.4"
          />

          {/* Soft Rosy Peach Cheeks */}
          <ellipse cx="66" cy="98" rx="8" ry="5" fill="#FDA4AF" opacity="0.65" />
          <ellipse cx="134" cy="98" rx="8" ry="5" fill="#FDA4AF" opacity="0.65" />

          {/* Eyes Layer */}
          {mood === 'celebrate' ? (
            // Happy ^ ^ crescent eyes!
            <g>
              <path
                d="M70 86 Q79 74 88 86"
                stroke="#FDE68A"
                strokeWidth="4.2"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M112 86 Q121 74 130 86"
                stroke="#FDE68A"
                strokeWidth="4.2"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ) : isBlinking ? (
            // Gentle blink lines
            <g>
              <path
                d="M69 84 Q79 88 89 84"
                stroke="#C4B5FD"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M111 84 Q121 88 131 84"
                stroke="#C4B5FD"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ) : (
            // Expressive glowing iris eyes with tracking pupils
            <g>
              {/* Left Eye */}
              <circle cx="79" cy="83" r="12.5" fill="#FFFDF9" />
              <motion.g
                animate={{ x: pupilOffset.x, y: pupilOffset.y }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
              >
                <circle cx="79" cy="83" r="7.5" fill="#3B2563" />
                <circle cx="79" cy="83" r="4" fill="#6D4AFF" opacity="0.55" />
                <circle cx="76" cy="79.5" r="2.8" fill="#FFFFFF" />
                <circle cx="82.5" cy="86" r="1.4" fill="#FFFFFF" opacity="0.85" />
              </motion.g>

              {/* Right Eye */}
              <circle cx="121" cy="83" r="12.5" fill="#FFFDF9" />
              <motion.g
                animate={{ x: pupilOffset.x, y: pupilOffset.y }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
              >
                <circle cx="121" cy="83" r="7.5" fill="#3B2563" />
                <circle cx="121" cy="83" r="4" fill="#6D4AFF" opacity="0.55" />
                <circle cx="118" cy="79.5" r="2.8" fill="#FFFFFF" />
                <circle cx="124.5" cy="86" r="1.4" fill="#FFFFFF" opacity="0.85" />
              </motion.g>
            </g>
          )}

          {/* Expressive Mouth */}
          {mood === 'oops' ? (
            <path
              d="M93 103 Q100 98 107 103"
              stroke="#FCD34D"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          ) : mood === 'celebrate' ? (
            <path
              d="M91 98 Q100 110 109 98 Z"
              fill="#FDA4AF"
              stroke="#FFFDF9"
              strokeWidth="2"
            />
          ) : (
            <path
              d="M92 99 Q100 107 108 99"
              stroke="#FFFDF9"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          )}

          {/* Left Arm — waves / raises to cover left eye on password focus */}
          <motion.g
            animate={
              mood === 'shy' || mood === 'peeking'
                ? { x: 26, y: -48, rotate: 24 }
                : mood === 'celebrate'
                  ? { x: -6, y: -26, rotate: 42 }
                  : { x: 0, y: 0, rotate: 0 }
            }
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: '54px', originY: '138px' }}
          >
            <path
              d="M55 135 C38 138, 34 156, 46 162 C54 166, 61 156, 59 146 Z"
              fill="url(#cbBodyGrad)"
              stroke="#467E6E"
              strokeWidth="2.5"
            />
            <circle cx="48" cy="157" r="6" fill="#DDD2FE" stroke="#5D4B8A" strokeWidth="2" />
          </motion.g>

          {/* Right Arm — friendly wave when idle/hovered, covers right eye on shy, lowers slightly when peeking! */}
          <motion.g
            animate={
              mood === 'shy'
                ? { x: -26, y: -48, rotate: -24 }
                : mood === 'peeking'
                  ? { x: -20, y: -24, rotate: -14 }
                  : mood === 'celebrate'
                    ? { x: 6, y: -26, rotate: -42 }
                    : prefersReducedMotion
                      ? { x: 0, y: 0, rotate: 0 }
                      : {
                          x: 0,
                          y: isHovered ? -14 : [-2, -7, -2],
                          rotate: isHovered ? [-26, -42, -26] : [-8, -18, -8],
                        }
            }
            transition={
              mood === 'shy' || mood === 'peeking' || mood === 'celebrate'
                ? { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
                : { duration: isHovered ? 0.65 : 2.6, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ originX: '146px', originY: '138px' }}
          >
            <path
              d="M145 135 C162 138, 166 156, 154 162 C146 166, 139 156, 141 146 Z"
              fill="url(#cbBodyGrad)"
              stroke="#467E6E"
              strokeWidth="2.5"
            />
            <circle cx="152" cy="157" r="6" fill="#DDD2FE" stroke="#5D4B8A" strokeWidth="2" />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
};
