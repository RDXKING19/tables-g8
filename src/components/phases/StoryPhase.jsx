import React, { useState, useEffect, useRef } from 'react';
import { FloatingSymbols } from '../shared/FloatingSymbols.jsx';
import { narrate, stopNarration } from '../../utils/audio.js';
import { storyNarration } from '../../utils/narration.js';
import { STORY_PANELS } from '../../data/storyContent.js';

export function StoryPhase({ muted = false, onDone, onSlideChange }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [imageError, setImageError] = useState(false);
  const slide = STORY_PANELS[slideIdx];

  const slideChangeRef = useRef(onSlideChange);
  slideChangeRef.current = onSlideChange;

  useEffect(() => {
    if (slideChangeRef.current) {
      slideChangeRef.current(slideIdx + 1, STORY_PANELS.length);
    }
    setImageError(false);
  }, [slideIdx]);

  useEffect(() => {
    if (!muted) {
      narrate(storyNarration(slideIdx), true);
    }
    return () => stopNarration();
  }, [slideIdx, muted]);

  const goNext = () => {
    if (slideIdx < STORY_PANELS.length - 1) {
      setSlideIdx((i) => i + 1);
    } else {
      onDone();
    }
  };

  const goPrev = () => {
    if (slideIdx > 0) setSlideIdx((i) => i - 1);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      {/* Main Story Glass Card — Aligned with Reference Story Layout */}
      <div className="w-full max-w-5xl phase-card bg-[#160b36]/95 border border-purple-400/35 rounded-3xl p-4 sm:p-5 md:p-6 shadow-2xl backdrop-blur-md flex flex-col gap-3 sm:gap-4 fade-in-up z-20 my-auto overflow-y-auto md:overflow-hidden">
        {/* Card Top Header: SLIDE X OF 4 • Subtitle + Progress Dots */}
        <div className="w-full flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center flex-wrap gap-1.5 min-w-0">
            <span className="font-display font-900 text-xs sm:text-sm uppercase tracking-wider text-amber-400">
              SLIDE {slide.panel} OF {STORY_PANELS.length}
            </span>
            <span className="text-slate-400 font-bold">•</span>
            <span className="text-xs sm:text-sm font-bold text-slate-200 truncate">
              {slide.subtitle}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {STORY_PANELS.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlideIdx(i)}
                className={`h-2.5 sm:h-3 rounded-full transition-all cursor-pointer ${
                  i === slideIdx ? 'bg-amber-400 w-7 sm:w-8 shadow-[0_0_10px_rgba(250,204,21,0.7)]' : 'bg-white/25 hover:bg-white/50 w-2.5 sm:w-3'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Main 2-Column Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-stretch flex-1 min-h-0">
          {/* Left Column: Square Story Artwork + Character Quote Box */}
          <div className="md:col-span-5 flex flex-col justify-between gap-3 min-h-0">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-purple-300/30 aspect-square max-h-[34dvh] sm:max-h-[38dvh] md:max-h-[42dvh] w-full mx-auto bg-black/40 flex items-center justify-center shrink-0">
              {!imageError && slide.image ? (
                <img
                  key={slide.image}
                  src={slide.image}
                  alt={slide.title}
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover rounded-2xl hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              ) : (
                <div
                  style={{ backgroundColor: slide.imageBg || '#1e143c' }}
                  className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
                >
                  <span className="text-6xl sm:text-7xl mb-2 drop-shadow-lg">{slide.imageEmoji || '📊'}</span>
                  <span className="font-display font-900 text-lg sm:text-xl text-amber-300">
                    {slide.title}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-300 mt-1">
                    Slide {slide.panel}
                  </span>
                </div>
              )}
            </div>

            {/* Character Speech Quote Box */}
            <div className="w-full bg-[#100728]/90 border border-purple-400/30 rounded-2xl px-3.5 py-2.5 flex items-center gap-3 shadow-lg shrink-0">
              <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/40 flex items-center justify-center text-2xl shrink-0 shadow">
                {slide.characterEmoji}
              </div>
              <div className="text-left min-w-0 flex-1">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300/90">
                  {slide.character}:
                </div>
                <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                  "{slide.bubble}"
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Title + Body Narrative + Golden Highlight Pill */}
          <div className="md:col-span-7 flex flex-col justify-between gap-3 sm:gap-4 min-h-0">
            <div className="flex-1 flex flex-col items-start justify-center text-left gap-2.5 sm:gap-3 py-1">
              <h2 className="font-display font-900 text-2xl sm:text-3xl md:text-4xl text-amber-400 leading-tight drop-shadow-md">
                {slide.title}
              </h2>
              <p className="text-slate-100 text-sm sm:text-base md:text-[17px] leading-relaxed font-semibold drop-shadow-sm">
                {slide.text}
              </p>
            </div>

            {/* Pull-Quote Sparkle Pill */}
            <div className="w-full bg-[#1e0e45]/90 border-2 border-amber-400/70 rounded-2xl px-4 py-2.5 sm:py-3 text-center text-amber-300 font-display font-900 text-xs sm:text-sm md:text-base flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(250,204,21,0.18)] shrink-0">
              <span className="shrink-0 text-base sm:text-lg text-amber-400">✦</span>
              <span className="leading-snug">{slide.highlight}</span>
              <span className="shrink-0 text-base sm:text-lg text-amber-400">✦</span>
            </div>
          </div>
        </div>

        {/* Card Bottom Footer Navigation Row */}
        <div className="w-full pt-2.5 border-t border-white/10 flex items-center justify-between gap-3 shrink-0">
          <button
            onClick={goPrev}
            disabled={slideIdx === 0}
            className="bg-white/10 hover:bg-white/20 border border-white/15 text-slate-100 font-display font-900 text-xs sm:text-sm px-5 sm:px-6 py-2 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-md hover:scale-105 shrink-0"
          >
            ← Back
          </button>

          <div className="text-xs sm:text-sm font-semibold text-slate-300 truncate text-center px-2">
            <span className="text-slate-400">{slide.character}:</span>{' '}
            <span className="text-white font-bold">{slide.title}</span>
          </div>

          <button
            onClick={goNext}
            className="btn-gold font-display font-900 text-xs sm:text-sm px-5 sm:px-7 py-2 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.55)] hover:scale-105 transition cursor-pointer flex items-center gap-1.5 shrink-0"
          >
            <span>
              {slideIdx === STORY_PANELS.length - 1 ? 'Enter the Rate Lab' : 'Next Slide'}
            </span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
