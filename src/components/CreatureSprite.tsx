import React from 'react';
import { motion } from 'motion/react';
import type { ElementType } from '../types/game';

interface CreatureSpriteProps {
  creatureId: string;
  element: ElementType;
  stage?: 1 | 2 | 3;
  facing?: 'right' | 'left';
  animState?: 'idle' | 'attack' | 'hit' | 'shield' | 'victory';
  size?: number;
  className?: string;
}

const ELEMENT_PALETTE: Record<
  ElementType,
  { body: string; accent: string; belly: string; eye: string; glow: string }
> = {
  Fire: {
    body: '#FB923C',
    accent: '#EA580C',
    belly: '#FFEDD5',
    eye: '#431407',
    glow: 'rgba(251, 146, 60, 0.35)',
  },
  Water: {
    body: '#38BDF8',
    accent: '#0284C7',
    belly: '#E0F2FE',
    eye: '#082F49',
    glow: 'rgba(56, 189, 248, 0.35)',
  },
  Nature: {
    body: '#34D399',
    accent: '#059669',
    belly: '#ECFDF5',
    eye: '#064E3B',
    glow: 'rgba(52, 211, 153, 0.35)',
  },
  Lightning: {
    body: '#FACC15',
    accent: '#D97706',
    belly: '#FEF9C3',
    eye: '#422006',
    glow: 'rgba(250, 204, 21, 0.38)',
  },
  Earth: {
    body: '#A8A29E',
    accent: '#57534E',
    belly: '#F5F5F4',
    eye: '#1C1917',
    glow: 'rgba(168, 162, 158, 0.35)',
  },
  Ice: {
    body: '#67E8F9',
    accent: '#0891B2',
    belly: '#ECFEFF',
    eye: '#164E63',
    glow: 'rgba(103, 232, 249, 0.38)',
  },
  Shadow: {
    body: '#8B5CF6',
    accent: '#5B21B6',
    belly: '#EDE9FE',
    eye: '#FDE047',
    glow: 'rgba(139, 92, 246, 0.35)',
  },
  Light: {
    body: '#FDE68A',
    accent: '#D97706',
    belly: '#FFFBEB',
    eye: '#78350F',
    glow: 'rgba(253, 230, 138, 0.45)',
  },
};

export const CreatureSprite: React.FC<CreatureSpriteProps> = ({
  creatureId,
  element,
  stage = 1,
  facing = 'right',
  animState = 'idle',
  size = 148,
  className = '',
}) => {
  const pal = ELEMENT_PALETTE[element];
  const flipX = facing === 'left' ? -1 : 1;

  const animateProps =
    animState === 'attack'
      ? { x: [0, facing === 'right' ? 42 : -42, 0], scale: [1, 1.09, 1] }
      : animState === 'hit'
        ? { x: [0, -10, 10, -7, 7, 0], opacity: [1, 0.55, 1] }
        : animState === 'victory'
          ? { y: [0, -14, 0, -8, 0], scale: [1, 1.06, 1] }
          : { y: [0, -5, 0] };

  const transitionProps =
    animState === 'idle'
      ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' as const }
      : { duration: 0.45, ease: 'easeOut' as const };

  return (
    <motion.div
      animate={animateProps}
      transition={transitionProps}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Evolution Aura for Stage 2 & 3 */}
      {stage >= 2 && (
        <div
          className="absolute inset-2 rounded-full blur-md pointer-events-none"
          style={{
            background: pal.glow,
            opacity: stage === 3 ? 0.9 : 0.5,
          }}
        />
      )}

      {/* Shield Dome Overlay */}
      {animState === 'shield' && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1.06, opacity: 1 }}
          className="absolute inset-0 rounded-full border-4 border-cyan-300/90 bg-cyan-200/25 shadow-[0_0_24px_rgba(34,211,238,0.5)] pointer-events-none"
        />
      )}

      <svg
        viewBox="0 0 140 140"
        width={size}
        height={size}
        style={{ transform: `scaleX(${flipX})` }}
        aria-label={creatureId}
      >
        <defs>
          <radialGradient id={`grad-${creatureId}-${element}`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
            <stop offset="100%" stopColor={pal.accent} stopOpacity="0.25" />
          </radialGradient>
        </defs>

        {/* Ground Shadow */}
        <ellipse cx="70" cy="124" rx="38" ry="8" fill="rgba(15, 23, 42, 0.22)" />

        {/* Creature Silhouette Variations */}
        {creatureId === 'pyrokit' || creatureId === 'umbrafox' ? (
          <g>
            {/* Flame / Shadow Tail */}
            <path
              d="M36 96 C12 88, 12 52, 34 46 C28 64, 42 70, 48 82 Z"
              fill={pal.accent}
              stroke="#1E293B"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path d="M26 76 C18 70, 20 56, 30 54 C28 65, 34 72, 36 78 Z" fill={pal.belly} />
            {/* Body */}
            <ellipse cx="72" cy="88" rx="30" ry="26" fill={pal.body} stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="78" cy="92" rx="18" ry="18" fill={pal.belly} />
            {/* Ears */}
            <polygon points="50,52 44,24 66,42" fill={pal.body} stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="84,42 102,22 98,54" fill={pal.body} stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="52,46 48,30 61,42" fill={pal.accent} />
            <polygon points="87,43 97,29 95,48" fill={pal.accent} />
            {/* Head */}
            <ellipse cx="75" cy="58" rx="26" ry="22" fill={pal.body} stroke="#1E293B" strokeWidth="3" />
            {/* Paws */}
            <ellipse cx="58" cy="113" rx="9" ry="6" fill={pal.accent} stroke="#1E293B" strokeWidth="2.5" />
            <ellipse cx="88" cy="113" rx="9" ry="6" fill={pal.accent} stroke="#1E293B" strokeWidth="2.5" />
          </g>
        ) : creatureId === 'bubblix' || creatureId === 'gearfin' ? (
          <g>
            {/* Fin Tail */}
            <path
              d="M38 88 C16 74, 14 106, 38 98 Z"
              fill={pal.accent}
              stroke="#1E293B"
              strokeWidth="2.8"
            />
            {/* Bubble / Gear Collar */}
            <circle cx="52" cy="76" r="10" fill={pal.belly} stroke="#1E293B" strokeWidth="2.5" />
            <circle cx="94" cy="76" r="10" fill={pal.belly} stroke="#1E293B" strokeWidth="2.5" />
            {/* Round Aquatic Body */}
            <ellipse cx="73" cy="80" rx="31" ry="33" fill={pal.body} stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="78" cy="88" rx="20" ry="20" fill={pal.belly} />
            {/* Crest Fin */}
            <path d="M66 47 C68 25, 86 25, 84 48 Z" fill={pal.accent} stroke="#1E293B" strokeWidth="2.8" />
            {/* Flippers */}
            <ellipse cx="56" cy="112" rx="10" ry="6" fill={pal.accent} stroke="#1E293B" strokeWidth="2.5" />
            <ellipse cx="90" cy="112" rx="10" ry="6" fill={pal.accent} stroke="#1E293B" strokeWidth="2.5" />
          </g>
        ) : creatureId === 'sproutling' || creatureId === 'bramblewyrm' ? (
          <g>
            {/* Leaf Crown */}
            <path d="M72 44 C56 20, 38 28, 52 48 Z" fill={pal.accent} stroke="#1E293B" strokeWidth="2.8" />
            <path d="M72 44 C88 18, 108 28, 92 48 Z" fill="#10B981" stroke="#1E293B" strokeWidth="2.8" />
            {/* Plump Sprout Body */}
            <ellipse cx="72" cy="82" rx="33" ry="31" fill={pal.body} stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="76" cy="90" rx="21" ry="18" fill={pal.belly} />
            {/* Vine Arms */}
            <path d="M40 82 C28 74, 28 92, 42 94" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            <path d="M104 82 C116 74, 116 92, 102 94" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="56" cy="113" rx="10" ry="6" fill={pal.accent} stroke="#1E293B" strokeWidth="2.5" />
            <ellipse cx="88" cy="113" rx="10" ry="6" fill={pal.accent} stroke="#1E293B" strokeWidth="2.5" />
          </g>
        ) : creatureId === 'voltling' || creatureId === 'solawing' || creatureId === 'aetheris' ? (
          <g>
            {/* Wings */}
            <path d="M44 74 C14 52, 16 92, 44 88 Z" fill={pal.accent} stroke="#1E293B" strokeWidth="2.8" />
            <path d="M98 74 C128 52, 126 92, 98 88 Z" fill={pal.accent} stroke="#1E293B" strokeWidth="2.8" />
            {/* Lightning / Halo Crest */}
            <polygon points="70,18 62,38 74,38 66,52 84,32 72,32" fill="#FEF08A" stroke="#1E293B" strokeWidth="2.2" />
            {/* Body */}
            <ellipse cx="71" cy="78" rx="28" ry="29" fill={pal.body} stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="75" cy="86" rx="18" ry="17" fill={pal.belly} />
            <ellipse cx="58" cy="109" rx="8" ry="5" fill={pal.accent} stroke="#1E293B" strokeWidth="2.5" />
            <ellipse cx="84" cy="109" rx="8" ry="5" fill={pal.accent} stroke="#1E293B" strokeWidth="2.5" />
          </g>
        ) : (
          <g>
            {/* Crystal / Granite Spires for Pebblor, Frostpuff, Crystalis */}
            <polygon points="48,54 38,28 60,46" fill={pal.accent} stroke="#1E293B" strokeWidth="2.6" />
            <polygon points="70,46 72,18 84,46" fill={pal.belly} stroke="#1E293B" strokeWidth="2.6" />
            <polygon points="90,52 106,30 98,58" fill={pal.accent} stroke="#1E293B" strokeWidth="2.6" />
            <ellipse cx="72" cy="82" rx="34" ry="30" fill={pal.body} stroke="#1E293B" strokeWidth="3" />
            <ellipse cx="76" cy="90" rx="22" ry="17" fill={pal.belly} />
            <ellipse cx="54" cy="113" rx="11" ry="6" fill={pal.accent} stroke="#1E293B" strokeWidth="2.5" />
            <ellipse cx="90" cy="113" rx="11" ry="6" fill={pal.accent} stroke="#1E293B" strokeWidth="2.5" />
          </g>
        )}

        {/* Evolution Crown (Stage 2+) */}
        {stage >= 2 && (
          <polygon
            points="60,34 65,20 73,30 81,20 86,34"
            fill="#FBBF24"
            stroke="#1E293B"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        )}

        {/* Expressive Eyes & Cheeks */}
        <circle cx="65" cy="62" r="5.5" fill={pal.eye} />
        <circle cx="87" cy="62" r="5.5" fill={pal.eye} />
        <circle cx="66.8" cy="60.2" r="2" fill="#FFFFFF" />
        <circle cx="88.8" cy="60.2" r="2" fill="#FFFFFF" />
        {/* Blush */}
        <ellipse cx="57" cy="69" rx="4.5" ry="2.5" fill="#FB7185" opacity="0.55" />
        <ellipse cx="95" cy="69" rx="4.5" ry="2.5" fill="#FB7185" opacity="0.55" />
        {/* Smile / Battle Grin */}
        {animState === 'hit' ? (
          <circle cx="76" cy="72" r="3.5" fill="#1E293B" />
        ) : (
          <path
            d="M70 70 Q76 76 82 70"
            fill="none"
            stroke="#1E293B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        )}
      </svg>
    </motion.div>
  );
};
