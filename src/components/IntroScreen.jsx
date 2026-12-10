import React from 'react';
import { FloatingSymbols } from './shared/FloatingSymbols.jsx';

export function IntroScreen({ onBegin }) {
  return (
    <div className="w-full h-full flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      {/* Main Intro Content Card */}
      <div className="relative w-full max-w-4xl flex flex-col items-center text-center fade-in-up z-20 my-auto justify-between overflow-hidden py-1">
        {/* Curriculum Pill Badge */}
        <div className="bg-[#1c0d38] border-2 border-amber-400/50 text-amber-300 text-xs sm:text-sm font-900 px-5 py-1 rounded-full shadow-lg mb-2.5 tracking-wide shrink-0">
          ✨ Grade 8 · Algebra & Graphs
        </div>

        {/* Title */}
        <h1 className="font-display font-900 text-3xl sm:text-4xl md:text-5xl text-white text-center leading-tight tracking-tight mb-2 shrink-0">
          Tables of Values
          <span className="text-[#facc15] font-900 block drop-shadow-[0_0_24px_rgba(250,204,21,0.65)]">
            & Linear Graphs
          </span>
        </h1>

        {/* Mascot Avatar & Speech Pill */}
        <div className="flex items-center gap-3 mb-3 shrink-0">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#facc15] p-0.5 shadow-[0_0_20px_rgba(250,204,21,0.7)] flex items-center justify-center text-xl sm:text-2xl shrink-0">
            📊
          </div>
          <div className="bg-white rounded-full px-6 py-1.5 text-[#0c031d] font-display font-900 text-sm sm:text-base md:text-lg shadow-lg">
            Ready to fill the table? 🎉
          </div>
        </div>

        {/* Subtitle text */}
        <p className="text-slate-100 text-sm sm:text-base md:text-lg max-w-2xl text-center leading-relaxed mb-3.5 font-bold drop-shadow-sm shrink-0">
          Join Priya, Jun Hao, and Tally at Linear Labs! Move fluently between a rule, a table of values, and a straight-line graph, and master gradients, intercepts, and real-world service rates!
        </p>

        {/* 5-Phase Learning Journey Card */}
        <div className="w-full max-w-3xl bg-[#14082c]/95 border-2 border-purple-400/40 rounded-2xl p-3 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center mb-3.5 shrink-0">
          <p className="text-[#facc15] text-xs sm:text-sm font-display font-900 tracking-wider text-center mb-2.5 uppercase">
            YOUR 5-PHASE LEARNING JOURNEY
          </p>

          {/* Flow Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 w-full">
            {/* Wonder */}
            <div className="flex items-center gap-1.5">
              <div className="w-8 h-8 rounded-full border border-purple-400 bg-purple-950 text-purple-200 flex items-center justify-center text-sm font-bold shadow">
                🔍
              </div>
              <span className="text-xs sm:text-sm font-display font-extrabold text-white">Wonder</span>
            </div>
            <span className="text-amber-400 font-black text-sm">→</span>

            {/* Story */}
            <div className="flex items-center gap-1.5">
              <div className="w-8 h-8 rounded-full border border-amber-400 bg-amber-950 text-amber-200 flex items-center justify-center text-sm font-bold shadow">
                📖
              </div>
              <span className="text-xs sm:text-sm font-display font-extrabold text-white">Story (4 Slides)</span>
            </div>
            <span className="text-amber-400 font-black text-sm">→</span>

            {/* Simulate */}
            <div className="flex items-center gap-1.5">
              <div className="w-8 h-8 rounded-full border border-teal-400 bg-teal-950 text-teal-200 flex items-center justify-center text-sm font-bold shadow">
                🧪
              </div>
              <span className="text-xs sm:text-sm font-display font-extrabold text-white">Simulate (3 Sections)</span>
            </div>
            <span className="text-amber-400 font-black text-sm">→</span>

            {/* Practice */}
            <div className="flex items-center gap-1.5">
              <div className="w-8 h-8 rounded-full border border-emerald-400 bg-emerald-950 text-emerald-200 flex items-center justify-center text-sm font-bold shadow">
                🎮
              </div>
              <span className="text-xs sm:text-sm font-display font-extrabold text-white">Practice</span>
            </div>
            <span className="text-amber-400 font-black text-sm">→</span>

            {/* Reflect */}
            <div className="flex items-center gap-1.5">
              <div className="w-8 h-8 rounded-full border border-indigo-400 bg-indigo-950 text-indigo-200 flex items-center justify-center text-sm font-bold shadow">
                📝
              </div>
              <span className="text-xs sm:text-sm font-display font-extrabold text-white">Reflect</span>
            </div>
          </div>
        </div>

        {/* Begin Button */}
        <button
          onClick={onBegin}
          className="btn-gold text-base sm:text-lg font-black py-3 px-12 mb-3.5 shadow-[0_0_30px_rgba(250,204,21,0.85)] hover:scale-105 transition cursor-pointer shrink-0"
        >
          🚀 Enter Linear Labs!
        </button>

        {/* 3 Bottom Feature Cards */}
        <div className="grid grid-cols-3 gap-3 w-full max-w-3xl shrink-0">
          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-2xl p-2.5 flex flex-col items-center justify-center text-center shadow-lg">
            <span className="text-2xl mb-0.5">📊</span>
            <span className="font-display font-extrabold text-white text-sm sm:text-base">Linear Rules</span>
            <span className="text-amber-300 font-mono text-xs font-bold leading-tight">y = ax + b</span>
          </div>

          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-2xl p-2.5 flex flex-col items-center justify-center text-center shadow-lg">
            <span className="text-2xl mb-0.5">🧪</span>
            <span className="font-display font-extrabold text-white text-sm sm:text-base">3 Simulations</span>
            <span className="text-cyan-300 text-xs font-bold leading-tight">Sections A, B, C</span>
          </div>

          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-2xl p-2.5 flex flex-col items-center justify-center text-center shadow-lg">
            <span className="text-2xl mb-0.5">🏆</span>
            <span className="font-display font-extrabold text-white text-sm sm:text-base">10 Worlds & Bosses</span>
            <span className="text-emerald-300 text-xs font-bold leading-tight">Distinct challenges</span>
          </div>
        </div>
      </div>
    </div>
  );
}
