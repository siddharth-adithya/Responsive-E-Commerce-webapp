import React from 'react';

/**
 * Bespoke Calligraphy & Aesthetic Logo for "SIAD Mess"
 * Features:
 * 1. Culinary flourish steam + interlocking Calligraphic 'S' and 'M' monogram
 * 2. High-contrast Editorial Serif 'SIAD' (Cormorant Garamond)
 * 3. Expressive, hand-lettered cursive 'Mess' (Caveat)
 * 4. Micro-subhead 'ARTISANAL CAMPUS KITCHEN'
 */
export const SiadMessLogo = ({ className = '', onClick, compact = false, dark = false }) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 select-none group ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Calligraphic Seal / Emblem */}
      <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-amber-500 via-brand-500 to-orange-600 p-[2px] shadow-md shadow-brand-500/25 group-hover:scale-105 transition-transform duration-300 flex-shrink-0">
        <div className="w-full h-full bg-dark-900 rounded-[14px] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/20 to-amber-300/10 pointer-events-none"></div>

          {/* Bespoke Calligraphy Monogram */}
          <svg viewBox="0 0 48 48" className="w-8 h-8 text-amber-300" fill="none" stroke="currentColor">
            {/* Culinary Steam / Artisan Whisk Flourish */}
            <path d="M22 10C24 6 26 6 25 3" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
            <path d="M26 11C28 8 30 8 29 5" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" opacity="0.9" />

            {/* Flowing Calligraphic S ligature */}
            <path
              d="M29 16C27 13.5 22 13 18.5 15C14.5 17.5 15 22 20 23.5C26 25.5 27 29.5 23 33C19 36 13 34.5 12 31"
              stroke="url(#reactLogoGoldGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Modern entwined M letterform */}
            <path
              d="M24 33L27 20L32 28L36 19L38 33"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <defs>
              <linearGradient id="reactLogoGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="50%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Calligraphic & Editorial Typography */}
      {!compact && (
        <div className="flex flex-col justify-center">
          <div className="flex items-baseline gap-1.5 leading-none">
            <span
              className={`font-bold text-xl sm:text-2xl tracking-[0.16em] transition-colors uppercase ${
                dark ? 'text-white group-hover:text-amber-200' : 'text-slate-900 group-hover:text-dark-900'
              }`}
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              SIAD
            </span>
            <span
              className="font-bold text-2xl sm:text-3xl text-brand-500 group-hover:text-brand-400 transition-colors -rotate-2 transform inline-block"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              Mess
            </span>
          </div>
          <span
            className={`text-[9px] uppercase tracking-[0.24em] font-extrabold mt-0.5 ${
              dark ? 'text-slate-400' : 'text-slate-400'
            }`}
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Artisanal Campus Kitchen
          </span>
        </div>
      )}
    </div>
  );
};
