import React, { useEffect } from 'react';
import { FloatingSymbols } from '../shared/FloatingSymbols.jsx';
import { TableGraphVisual } from '../shared/TableGraphVisual.jsx';
import { narrate, stopNarration } from '../../utils/audio.js';
import { wonderNarration } from '../../utils/narration.js';

export function WonderPhase({ muted = false, onNext }) {
  useEffect(() => {
    if (!muted) narrate(wonderNarration(), true);
    return () => stopNarration();
  }, [muted]);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="w-full max-w-2xl phase-card bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center text-center fade-in-up z-20 my-auto overflow-y-auto sm:overflow-hidden">
        {/* Glowing Phase Band */}
        <div className="w-20 h-1.5 bg-purple-400 rounded-full mb-2 shadow-[0_0_18px_rgba(192,132,252,0.85)] shrink-0" />

        <div className="flex items-center gap-2 mb-1 shrink-0">
          <span className="text-xl sm:text-2xl">🔍</span>
          <span className="text-purple-300 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase">
            Phase 1: Wonder & Curiosity
          </span>
        </div>

        <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-amber-300 mb-2 max-w-xl shrink-0 drop-shadow-md">
          The Mystery Fare
        </h2>

        {/* Feature Visual Box */}
        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-3 sm:p-4 mb-2.5 flex flex-col items-center shadow-xl shrink-0">
          <div className="w-full max-w-md mb-2">
            <TableGraphVisual
              type="table"
              data={{
                xs: [1, 2, 3, 4, 9],
                ys: [6, 8, 10, 12, '?'],
                blanks: [4],
                alt: 'Ride app fare table with 9 km blank'
              }}
              compact={true}
            />
          </div>

          <div className="text-amber-300 text-base sm:text-lg md:text-xl font-mono font-black mb-1.5">
            1 km → $6 &nbsp;|&nbsp; 2 km → $8 &nbsp;|&nbsp; 3 km → $10 &nbsp;|&nbsp; 9 km → $?
          </div>

          <p className="text-slate-100 text-xs sm:text-sm md:text-base max-w-xl leading-relaxed font-bold">
            On their first day at Linear Labs, Priya and Jun Hao receive a ride app's price sheet with missing rows. A customer needs the fare for 9 km! With no meter running, how can a few numbers in a table tell us all the others?
          </p>
        </div>

        {/* Mascot Thinking Bubble */}
        <div className="flex items-center gap-3 bg-[#14082c]/90 border border-purple-500/40 rounded-full px-4 py-2 mb-3.5 max-w-xl shrink-0 shadow-lg">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-sm sm:text-base shrink-0 shadow">
            🦉
          </div>
          <p className="text-amber-200 text-xs sm:text-sm font-extrabold text-left">
            "What if a few numbers in a table could tell you every other number?"
          </p>
        </div>

        <button
          onClick={onNext}
          className="btn-gold text-xs sm:text-sm md:text-base font-black py-2.5 sm:py-3 px-8 rounded-full flex items-center gap-2 cursor-pointer shadow-[0_0_25px_rgba(250,204,21,0.6)] hover:scale-105 transition shrink-0 mb-1"
        >
          <span>Open the Client Briefs</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
