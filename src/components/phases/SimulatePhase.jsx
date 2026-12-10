import React, { useState, useEffect } from 'react';
import { FloatingSymbols } from '../shared/FloatingSymbols.jsx';
import { narrate, stopNarration } from '../../utils/audio.js';
import { simStationIntro } from '../../utils/narration.js';
import { TableToLineLab } from '../simulations/TableToLineLab.jsx';
import { HitTheTargetLine } from '../simulations/HitTheTargetLine.jsx';
import { FareBuilder } from '../simulations/FareBuilder.jsx';

const SECTIONS = [
  {
    id: 0,
    letter: 'A',
    icon: '📊',
    name: 'Section A: Rate Machine & Live Graph',
    shortName: 'Section A: Rate Lab',
    sub: 'Change rate a and base fee b, watch fare dots move live',
    Comp: TableToLineLab
  },
  {
    id: 1,
    letter: 'B',
    icon: '🎯',
    name: 'Section B: Fleet Rate Matcher',
    shortName: 'Section B: Rate Matcher',
    sub: 'Tune service contracts to hit client target stops',
    Comp: HitTheTargetLine
  },
  {
    id: 2,
    letter: 'C',
    icon: '🧾',
    name: 'Section C: Real-World Service Planner',
    shortName: 'Section C: Planner',
    sub: 'Multi-step delivery & reservoir drainage briefs',
    Comp: FareBuilder
  }
];

export function SimulatePhase({
  muted = false,
  onNext,
  simCompleted = [false, false, false],
  onCompleteStation
}) {
  const [sectionIdx, setSectionIdx] = useState(0);

  const currentSection = SECTIONS[sectionIdx];
  const CurrentComp = currentSection.Comp;

  const allSectionsComplete = simCompleted.slice(0, 3).every(Boolean);

  useEffect(() => {
    if (!muted) {
      narrate(simStationIntro(sectionIdx), true);
    }
    return () => stopNarration();
  }, [sectionIdx, muted]);

  const handleSectionFinished = (idx) => {
    if (onCompleteStation) {
      onCompleteStation(idx !== undefined ? idx : sectionIdx);
    }
    // Automatically advance to the next section if available
    if (sectionIdx < SECTIONS.length - 1) {
      setSectionIdx(sectionIdx + 1);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative select-none z-10 overflow-hidden">
      <FloatingSymbols />

      {/* Main Simulation Phase Card - Fixed Viewport Fit (No Scrolling) */}
      <div className="w-full max-w-6xl phase-card bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-hidden">
        {/* Cyan Accent Bar */}
        <div className="w-24 h-1.5 bg-cyan-400 rounded-full mb-1.5 shadow-[0_0_18px_rgba(56,189,248,0.85)] shrink-0" />

        {/* Card Header Title */}
        <div className="w-full flex items-center justify-between px-2 mb-2 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl sm:text-3xl">🧪</span>
            <h2 className="font-display font-900 text-lg sm:text-xl text-white">
              Linear Labs Simulation — 3 Real-World Sections
            </h2>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-xs sm:text-sm text-slate-200 font-bold hidden sm:inline">
              Progress: {simCompleted.filter(Boolean).length}/3 Sections
            </span>
            {allSectionsComplete && (
              <button
                onClick={onNext}
                className="btn-gold text-xs sm:text-sm px-5 py-2 font-black shadow-lg hover:scale-105 transition cursor-pointer"
              >
                Proceed to Practice Phase →
              </button>
            )}
          </div>
        </div>

        {/* Section Tabs (3 Sections: A, B, and C) */}
        <div className="w-full grid grid-cols-3 gap-2.5 mb-2 shrink-0">
          {SECTIONS.map((st, i) => {
            const isSelected = sectionIdx === i;
            const isDone = simCompleted[i];

            return (
              <button
                key={st.id}
                onClick={() => setSectionIdx(i)}
                className={`p-2.5 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_16px_rgba(56,189,248,0.35)]'
                    : 'border-purple-500/25 bg-[#13082b]/80 text-slate-300 hover:border-cyan-400/40'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center text-base font-bold shrink-0 ${
                      isSelected ? 'bg-cyan-500/30 text-cyan-300' : 'bg-white/10 text-white'
                    }`}
                  >
                    {st.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-extrabold text-sm sm:text-base truncate">
                      {st.shortName}
                    </div>
                    <div className="text-xs text-slate-300 font-medium truncate hidden md:block">
                      {st.sub}
                    </div>
                  </div>
                </div>

                <div className="shrink-0 ml-1.5">
                  {isDone ? (
                    <span className="w-6 h-6 rounded-full bg-emerald-500/30 text-emerald-300 border border-emerald-400 text-sm flex items-center justify-center font-black">
                      ✓
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">🔓</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Simulation Workspace Container (Fits in remaining card height without scrolling) */}
        <div className="w-full flex-1 min-h-0 bg-[#0d0722]/80 border border-purple-400/25 rounded-2xl overflow-hidden flex flex-col">
          <CurrentComp
            key={sectionIdx}
            onComplete={handleSectionFinished}
            _audioEnabled={!muted}
          />
        </div>
      </div>
    </div>
  );
}
