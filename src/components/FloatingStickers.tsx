import React from 'react';

interface StickerItem {
  id: string;
  label: string;
  positionClass: string;
  rotation: string;
  floatVariant: 'sticker-float-a' | 'sticker-float-b' | 'sticker-float-c';
  delay: string;
  renderSvg: () => React.ReactNode;
}

const SIDE_STICKERS: StickerItem[] = [
  // LEFT EDGE — Always visible floating alongside the game
  {
    id: 'atom',
    label: 'Ciencia: Átomo',
    positionClass: 'top-[13%] left-1.5 sm:left-3 xl:left-5',
    rotation: '-10deg',
    floatVariant: 'sticker-float-a',
    delay: '0s',
    renderSvg: () => (
      <svg viewBox="0 0 88 88" className="w-12 h-12 sm:w-16 sm:h-16 xl:w-16 xl:h-16" aria-hidden="true">
        <rect x="6" y="6" width="76" height="76" rx="24" fill="#6EE7B7" stroke="#FFFFFF" strokeWidth="4.5" />
        <ellipse cx="44" cy="44" rx="23" ry="9.5" fill="none" stroke="#065F46" strokeWidth="2.8" transform="rotate(32 44 44)" />
        <ellipse cx="44" cy="44" rx="23" ry="9.5" fill="none" stroke="#0F766E" strokeWidth="2.8" transform="rotate(-32 44 44)" />
        <ellipse cx="44" cy="44" rx="23" ry="9.5" fill="none" stroke="#0369A1" strokeWidth="2.8" transform="rotate(90 44 44)" />
        <circle cx="44" cy="44" r="6" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="62" cy="33" r="3.5" fill="#FACC15" />
        <circle cx="26" cy="54" r="3" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'chip',
    label: 'Tecnología: Microchip',
    positionClass: 'top-[36%] left-1.5 sm:left-3 xl:left-6 hidden sm:block',
    rotation: '9deg',
    floatVariant: 'sticker-float-b',
    delay: '0.5s',
    renderSvg: () => (
      <svg viewBox="0 0 88 88" className="w-14 h-14 sm:w-16 sm:h-16 xl:w-16 xl:h-16" aria-hidden="true">
        <rect x="6" y="6" width="76" height="76" rx="24" fill="#7DD3FC" stroke="#FFFFFF" strokeWidth="4.5" />
        <g stroke="#1E3A8A" strokeWidth="2.8" strokeLinecap="round">
          <line x1="34" y1="18" x2="34" y2="26" />
          <line x1="44" y1="18" x2="44" y2="26" />
          <line x1="54" y1="18" x2="54" y2="26" />
          <line x1="34" y1="62" x2="34" y2="70" />
          <line x1="44" y1="62" x2="44" y2="70" />
          <line x1="54" y1="62" x2="54" y2="70" />
          <line x1="18" y1="34" x2="26" y2="34" />
          <line x1="18" y1="44" x2="26" y2="44" />
          <line x1="18" y1="54" x2="26" y2="54" />
          <line x1="62" y1="34" x2="70" y2="34" />
          <line x1="62" y1="44" x2="70" y2="44" />
          <line x1="62" y1="54" x2="70" y2="54" />
        </g>
        <rect x="26" y="26" width="36" height="36" rx="7" fill="#E0F2FE" stroke="#1D4ED8" strokeWidth="2.6" />
        <rect x="35" y="35" width="18" height="18" rx="4" fill="#EC4899" />
        <circle cx="44" cy="44" r="3.5" fill="#FDE047" />
      </svg>
    ),
  },
  {
    id: 'geometry',
    label: 'Matemáticas: Geometría',
    positionClass: 'top-[59%] left-1.5 sm:left-3 xl:left-5 hidden sm:block',
    rotation: '-8deg',
    floatVariant: 'sticker-float-c',
    delay: '1.0s',
    renderSvg: () => (
      <svg viewBox="0 0 88 88" className="w-14 h-14 sm:w-16 sm:h-16 xl:w-16 xl:h-16" aria-hidden="true">
        <rect x="6" y="6" width="76" height="76" rx="24" fill="#FDBA74" stroke="#FFFFFF" strokeWidth="4.5" />
        <polygon points="22,63 22,23 63,63" fill="#FEF08A" stroke="#9A3412" strokeWidth="2.8" strokeLinejoin="round" />
        <polygon points="30,54 30,39 45,54" fill="#FFEDD5" stroke="#9A3412" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="29" y1="63" x2="29" y2="58" stroke="#9A3412" strokeWidth="2.4" />
        <line x1="38" y1="63" x2="38" y2="58" stroke="#9A3412" strokeWidth="2.4" />
        <line x1="47" y1="63" x2="47" y2="58" stroke="#9A3412" strokeWidth="2.4" />
        <circle cx="58" cy="27" r="4" fill="#EC4899" />
      </svg>
    ),
  },
  {
    id: 'dna',
    label: 'Ciencia: ADN',
    positionClass: 'top-[81%] left-1.5 sm:left-3 xl:left-6',
    rotation: '11deg',
    floatVariant: 'sticker-float-a',
    delay: '0.3s',
    renderSvg: () => (
      <svg viewBox="0 0 88 88" className="w-12 h-12 sm:w-16 sm:h-16 xl:w-16 xl:h-16" aria-hidden="true">
        <rect x="6" y="6" width="76" height="76" rx="24" fill="#F9A8D4" stroke="#FFFFFF" strokeWidth="4.5" />
        <path d="M29 22c15 7 15 15 30 22M59 22c-15 7-15 15-30 22M29 44c15 7 15 15 30 22M59 44c-15 7-15 15-30 22" fill="none" stroke="#831843" strokeWidth="3" strokeLinecap="round" />
        <line x1="34" y1="27" x2="54" y2="27" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
        <line x1="34" y1="38" x2="54" y2="38" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        <line x1="34" y1="49" x2="54" y2="49" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
        <line x1="34" y1="60" x2="54" y2="60" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },

  // RIGHT EDGE — Always visible floating alongside the game
  {
    id: 'pi',
    label: 'Matemáticas: Pi',
    positionClass: 'top-[14%] right-1.5 sm:right-3 xl:right-5',
    rotation: '12deg',
    floatVariant: 'sticker-float-b',
    delay: '0.2s',
    renderSvg: () => (
      <svg viewBox="0 0 88 88" className="w-12 h-12 sm:w-16 sm:h-16 xl:w-16 xl:h-16" aria-hidden="true">
        <rect x="6" y="6" width="76" height="76" rx="24" fill="#FDE047" stroke="#FFFFFF" strokeWidth="4.5" />
        <circle cx="44" cy="43" r="25" fill="#FEF9C3" />
        <text x="44" y="53" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontWeight="700" fontSize="38" fill="#78350F">
          π
        </text>
        <text x="44" y="67" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="9.5" fill="#B45309">
          3.1416
        </text>
        <circle cx="65" cy="22" r="3.5" fill="#EC4899" />
      </svg>
    ),
  },
  {
    id: 'magnifier',
    label: 'Investigación: Lupa',
    positionClass: 'top-[37%] right-1.5 sm:right-3 xl:right-6 hidden sm:block',
    rotation: '-10deg',
    floatVariant: 'sticker-float-c',
    delay: '0.7s',
    renderSvg: () => (
      <svg viewBox="0 0 88 88" className="w-14 h-14 sm:w-16 sm:h-16 xl:w-16 xl:h-16" aria-hidden="true">
        <rect x="6" y="6" width="76" height="76" rx="24" fill="#C4B5FD" stroke="#FFFFFF" strokeWidth="4.5" />
        <circle cx="39" cy="38" r="15" fill="#FDE68A" stroke="#4C1D95" strokeWidth="3" />
        <line x1="50" y1="49" x2="64" y2="63" stroke="#4C1D95" strokeWidth="5" strokeLinecap="round" />
        <path d="M33 34c2.5-3 6-4 9-3" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="62" cy="24" r="3.5" fill="#34D399" />
      </svg>
    ),
  },
  {
    id: 'rocket',
    label: 'Tecnología: Cohete',
    positionClass: 'top-[60%] right-1.5 sm:right-3 xl:right-5 hidden sm:block',
    rotation: '10deg',
    floatVariant: 'sticker-float-a',
    delay: '1.2s',
    renderSvg: () => (
      <svg viewBox="0 0 88 88" className="w-14 h-14 sm:w-16 sm:h-16 xl:w-16 xl:h-16" aria-hidden="true">
        <rect x="6" y="6" width="76" height="76" rx="24" fill="#93C5FD" stroke="#FFFFFF" strokeWidth="4.5" />
        <path d="M44 18c10 9 13 22 11 34H33c-2-12 1-25 11-34z" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M33 44l-9 9 9 3M55 44l9 9-9 3" fill="#FB7185" stroke="#1E3A8A" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="44" cy="36" r="5" fill="#38BDF8" />
        <path d="M39 54l5 12 5-12" fill="#FACC15" />
      </svg>
    ),
  },
  {
    id: 'sigma',
    label: 'Matemáticas: Sumatoria y Flask',
    positionClass: 'top-[82%] right-1.5 sm:right-3 xl:right-6',
    rotation: '-9deg',
    floatVariant: 'sticker-float-b',
    delay: '0.4s',
    renderSvg: () => (
      <svg viewBox="0 0 88 88" className="w-12 h-12 sm:w-16 sm:h-16 xl:w-16 xl:h-16" aria-hidden="true">
        <rect x="6" y="6" width="76" height="76" rx="24" fill="#FDA4AF" stroke="#FFFFFF" strokeWidth="4.5" />
        <rect x="14" y="14" width="60" height="60" rx="17" fill="#FFF1F2" />
        <text x="23" y="51" fontFamily="Fraunces, Georgia, serif" fontWeight="700" fontSize="30" fill="#BE123C">
          ∑
        </text>
        <text x="46" y="49" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="15" fill="#7C3AED">
          f(x)
        </text>
        <text x="44" y="66" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="9.5" fill="#0F766E">
          E = mc²
        </text>
      </svg>
    ),
  },
];

export const FloatingStickers: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none"
    >
      {SIDE_STICKERS.map((sticker) => (
        <div
          key={sticker.id}
          title={sticker.label}
          className={`absolute ${sticker.positionClass} ${sticker.floatVariant} drop-shadow-[0_10px_18px_rgba(76,29,149,0.18)]`}
          style={
            {
              '--sticker-rot': sticker.rotation,
              animationDelay: sticker.delay,
            } as React.CSSProperties
          }
        >
          {sticker.renderSvg()}
        </div>
      ))}
    </div>
  );
};
