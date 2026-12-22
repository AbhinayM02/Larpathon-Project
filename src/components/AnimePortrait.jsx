import React from 'react';
import { CHARACTERS } from '../story/characters';

export function AnimePortrait({ characterId, expression = 'neutral', size = 104 }) {
  const char = CHARACTERS[characterId];
  if (!char || !char.appearance) return null;
  const a = char.appearance;

  const isHappy = expression === 'happy' || expression === 'laugh';
  const isWorried = expression === 'worried' || expression === 'sad';
  const isShocked = expression === 'shocked';
  const isDetermined = expression === 'determined';

  return (
    <div
      className="relative shrink-0 rounded-2xl overflow-hidden border-2 shadow-lg"
      style={{
        width: size,
        height: size,
        borderColor: `${char.accent}99`,
        background: `radial-gradient(circle at 30% 20%, ${char.accent}33, #171d33 85%)`,
      }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Back hair for long hair */}
        {a.hairStyle === 'long' && (
          <rect x="22" y="20" width="56" height="62" rx="18" fill={a.hair} stroke="#111827" strokeWidth="2" />
        )}

        {/* Shoulders / Jacket */}
        <path
          d="M16 102 C18 76, 34 72, 50 72 C66 72, 82 76, 84 102 Z"
          fill={a.jacket}
          stroke="#111827"
          strokeWidth="2.5"
        />
        <path d="M40 72 L50 92 L60 72 Z" fill={a.shirt} />

        {/* Headphones for Rohan */}
        {a.headphones && (
          <>
            <path d="M32 76 Q50 86 68 76" fill="none" stroke="#1e293b" strokeWidth="4" />
            <circle cx="34" cy="77" r="5" fill="#10b981" />
            <circle cx="66" cy="77" r="5" fill="#10b981" />
          </>
        )}

        {/* Neck */}
        <rect x="44" y="64" width="12" height="14" rx="4" fill={a.skinShadow} />

        {/* Ears */}
        <circle cx="27" cy="48" r="5.5" fill={a.skin} stroke="#111827" strokeWidth="1.5" />
        <circle cx="73" cy="48" r="5.5" fill={a.skin} stroke="#111827" strokeWidth="1.5" />

        {/* Face */}
        <rect
          x="28"
          y="24"
          width="44"
          height="45"
          rx="20"
          fill={a.skin}
          stroke="#111827"
          strokeWidth="2"
        />

        {/* Soft blush */}
        <ellipse cx="37" cy="54" rx="5" ry="2.5" fill="#f87171" opacity={isHappy ? 0.36 : 0.18} />
        <ellipse cx="63" cy="54" rx="5" ry="2.5" fill="#f87171" opacity={isHappy ? 0.36 : 0.18} />

        {/* Eyebrows */}
        {isDetermined ? (
          <>
            <line x1="34" y1="36" x2="45" y2="39" stroke={a.hair} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="66" y1="36" x2="55" y2="39" stroke={a.hair} strokeWidth="2.5" strokeLinecap="round" />
          </>
        ) : isWorried ? (
          <>
            <line x1="34" y1="39" x2="45" y2="36" stroke={a.hair} strokeWidth="2.4" strokeLinecap="round" />
            <line x1="66" y1="39" x2="55" y2="36" stroke={a.hair} strokeWidth="2.4" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M34 38 Q40 35 45 37" fill="none" stroke={a.hair} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M55 37 Q60 35 66 38" fill="none" stroke={a.hair} strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}

        {/* Eyes */}
        {expression === 'laugh' ? (
          <>
            <path d="M34 46 Q40 40 45 46" fill="none" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M55 46 Q60 40 66 46" fill="none" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="40" cy="46" rx={isShocked ? 5.2 : 4.8} ry={isShocked ? 6.5 : 5.6} fill="#ffffff" />
            <ellipse cx="60" cy="46" rx={isShocked ? 5.2 : 4.8} ry={isShocked ? 6.5 : 5.6} fill="#ffffff" />
            <ellipse cx="40" cy="46.5" rx={isShocked ? 2.6 : 3.4} ry={isShocked ? 3.6 : 4.6} fill={a.eyeColor} />
            <ellipse cx="60" cy="46.5" rx={isShocked ? 2.6 : 3.4} ry={isShocked ? 3.6 : 4.6} fill={a.eyeColor} />
            <circle cx="38.5" cy="44.2" r="1.5" fill="#ffffff" />
            <circle cx="58.5" cy="44.2" r="1.5" fill="#ffffff" />
            <line x1="34.5" y1="41" x2="45.5" y2="41" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="54.5" y1="41" x2="65.5" y2="41" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}

        {/* Glasses */}
        {a.hasGlasses && (
          <g stroke="#1e293b" strokeWidth="2" fill="none">
            <rect x="33" y="40" width="14" height="12" rx="3" />
            <rect x="53" y="40" width="14" height="12" rx="3" />
            <line x1="47" y1="46" x2="53" y2="46" />
          </g>
        )}

        {/* Mustache */}
        {a.hasMustache && <rect x="42" y="53.5" width="16" height="4" rx="2" fill={a.hair} />}

        {/* Mouth */}
        {expression === 'laugh' ? (
          <path d="M43 58 Q50 67 57 58 Z" fill="#991b1b" stroke="#450a0a" strokeWidth="1.2" />
        ) : isHappy ? (
          <path d="M44 58 Q50 64 56 58" fill="none" stroke="#5c3a2e" strokeWidth="2.2" strokeLinecap="round" />
        ) : isShocked ? (
          <ellipse cx="50" cy="60" rx="4" ry="4.5" fill="#7f1d1d" />
        ) : isWorried ? (
          <path d="M44 61 Q50 56 56 61" fill="none" stroke="#5c3a2e" strokeWidth="2" strokeLinecap="round" />
        ) : (
          <path d="M45 59 Q50 62 55 59" fill="none" stroke="#5c3a2e" strokeWidth="2" strokeLinecap="round" />
        )}

        {/* Stylized Hair Bangs */}
        <path
          d={
            a.hairStyle === 'spiky'
              ? 'M24 38 L22 22 L34 15 L44 8 L52 17 L64 7 L71 19 L79 26 L75 40 L68 29 L60 36 L52 27 L44 37 L35 28 Z'
              : a.hairStyle === 'fluffy'
                ? 'M22 40 Q20 14 40 12 Q52 6 66 13 Q80 18 78 40 Q70 28 60 35 Q50 25 40 35 Q30 27 22 40 Z'
                : a.hairStyle === 'long'
                  ? 'M22 48 L22 28 Q26 10 50 10 Q74 10 78 28 L78 48 L70 28 L60 35 L50 25 L40 35 L30 28 Z'
                  : 'M24 38 Q24 12 50 12 Q76 12 76 38 L66 28 L55 34 L44 26 L33 34 Z'
          }
          fill={a.hair}
          stroke="#111827"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Hair highlight sheen */}
        <path d="M35 22 Q50 17 65 22" fill="none" stroke={a.hairHighlight} strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
      </svg>
    </div>
  );
}
