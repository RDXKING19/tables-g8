import React from 'react';
import { TableGraphVisual } from '../shared/TableGraphVisual.jsx';
import { playClickSound } from '../../utils/audio.js';

export function QuestionRenderer({
  question,
  selectedOption = null,
  onSelectOption,
  showHints = false,
  hintLevel = 0,
  onUseHint,
  disabled = false,
  feedback = null
}) {
  if (!question) return null;

  return (
    <div className="w-full flex flex-col items-center gap-2 sm:gap-2.5 max-w-3xl sm:max-w-4xl my-auto">
      {/* Concept Tag Pill */}
      <div className="inline-flex items-center gap-2 bg-[#2a1752] border border-purple-400/40 px-3.5 py-0.5 rounded-full text-purple-200 text-xs sm:text-sm font-bold uppercase tracking-wider shrink-0">
        <span>📊</span>
        <span>{question.category ? question.category.replace(/-/g, ' ') : 'Table Investigation'}</span>
      </div>

      {/* Main Question Text */}
      <h3 className="font-display font-900 text-lg sm:text-xl md:text-2xl text-white text-center leading-snug max-w-3xl shrink-0 px-2">
        {question.questionText}
      </h3>

      {/* Visual Diagram - High Contrast & Clean Table / Graph */}
      <div className="w-full max-w-xl sm:max-w-2xl min-h-[10rem] max-h-[36dvh] bg-[#120726]/90 border-2 border-purple-400/35 rounded-2xl p-2 sm:p-3 flex items-center justify-center shadow-2xl relative overflow-hidden shrink-0">
        <TableGraphVisual
          type={question.visual}
          data={question.visualData}
          compact={false}
          className="w-full h-full"
        />
      </div>

      {/* Hint Banner (if active in Guided Mode) */}
      {hintLevel > 0 && (
        <div className="w-full max-w-2xl bg-amber-950/80 border-2 border-amber-400/70 rounded-xl p-2.5 sm:p-3 text-left fade-in-up shrink-0 shadow-lg">
          <div className="flex items-center gap-2 text-amber-300 font-black text-xs sm:text-sm uppercase mb-0.5">
            <span>💡</span>
            <span>Tally's Clue #{hintLevel}</span>
          </div>
          <p className="text-sm sm:text-base text-slate-100 font-extrabold leading-snug">
            {hintLevel === 1 ? question.hint1 : question.hint2}
          </p>
        </div>
      )}

      {/* 4 Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 w-full max-w-2xl sm:max-w-3xl shrink-0">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOption === opt;
          const isCorrect = opt === question.correctAnswer;
          const isWrong = isSelected && !isCorrect;

          let btnClass = 'border-white/20 bg-[#170b33]/90 text-slate-100 hover:border-amber-400/60 hover:bg-[#201042]';
          let badgeContent = String.fromCharCode(65 + idx);
          let badgeClass = 'bg-white/10 text-amber-300 border-white/10';

          if (feedback) {
            if (isCorrect) {
              btnClass = 'border-emerald-400 bg-emerald-950/90 text-white shadow-[0_0_20px_rgba(52,211,153,0.5)] scale-[1.01]';
              badgeContent = '✓';
              badgeClass = 'bg-emerald-500 text-slate-950 font-black border-emerald-400 shadow-sm';
            } else if (isWrong) {
              btnClass = 'border-rose-400 bg-rose-950/90 text-rose-100 shadow-[0_0_20px_rgba(244,63,94,0.5)] scale-[1.01]';
              badgeContent = '✗';
              badgeClass = 'bg-rose-500 text-white font-black border-rose-400 shadow-sm';
            } else {
              btnClass = 'border-white/10 bg-[#140a2e]/60 text-slate-400 opacity-40';
              badgeClass = 'bg-white/5 text-slate-500 border-white/5';
            }
          } else if (isSelected) {
            btnClass = 'border-amber-400 bg-[#351b68] text-white shadow-[0_0_20px_rgba(250,204,21,0.6)] scale-[1.01]';
          }

          return (
            <button
              key={idx}
              disabled={disabled}
              onClick={() => {
                playClickSound();
                onSelectOption(opt);
              }}
              className={`py-2.5 sm:py-3 px-4 sm:px-5 rounded-2xl border-2 font-display font-900 text-base sm:text-lg flex items-center justify-between text-left transition-all duration-150 cursor-pointer shadow-md ${btnClass} disabled:cursor-not-allowed`}
            >
              <span className="flex-1 font-extrabold">{opt}</span>
              <span className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-black ml-2.5 shrink-0 border ${badgeClass}`}>
                {badgeContent}
              </span>
            </button>
          );
        })}
      </div>

      {/* Hint Trigger Button (for Guided mode) */}
      {showHints && hintLevel < 2 && (
        <button
          onClick={onUseHint}
          disabled={disabled}
          className="text-xs sm:text-sm text-amber-300 hover:text-amber-200 font-extrabold flex items-center gap-1.5 underline cursor-pointer mt-1 shrink-0"
        >
          <span>💡 Need a clue? ({2 - hintLevel} remaining)</span>
        </button>
      )}
    </div>
  );
}
