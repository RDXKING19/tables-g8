import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { FloatingSymbols } from '../shared/FloatingSymbols.jsx';
import { TableGraphVisual } from '../shared/TableGraphVisual.jsx';
import { narrate, stopNarration, playClickSound } from '../../utils/audio.js';
import { reflectNarration, reflectCompleteNarration } from '../../utils/narration.js';
import { WORLDS } from '../../config/worlds.config.js';

const RECAP_QUESTIONS = [
  {
    id: 1,
    q: "A table has values: when x = 0, y = 5; when x = 1, y = 8; when x = 2, y = 11. What is the y-intercept?",
    options: ["5", "3", "8", "14"],
    correct: "5",
    explanation: "The y-intercept is the value of y when x = 0. In this table, when x = 0, y = 5.",
    tableData: { xs: [0, 1, 2, 3], ys: [5, 8, 11, 14] }
  },
  {
    id: 2,
    q: "A table shows: x = 0, 1, 2, 3 and y = 9, 6, 3, 0. What is the gradient of this linear relationship?",
    options: ["−3", "3", "9", "−9"],
    correct: "−3",
    explanation: "Gradient = change in y ÷ change in x = (6 − 9) ÷ (1 − 0) = −3. Because y decreases by 3 each step, the gradient is negative.",
    tableData: { xs: [0, 1, 2, 3], ys: [9, 6, 3, 0] }
  },
  {
    id: 3,
    q: "Priya evaluates y = −2x + 1 for x = −3. Jun Hao says she is wrong and that y = −5. Who is right?",
    options: [
      "Priya is right: −2 × (−3) = 6, so y = 6 + 1 = 7",
      "Jun Hao is right: −2 × 3 = −6, so y = −6 + 1 = −5",
      "Both are wrong: y = 5",
      "Both are wrong: y = −7"
    ],
    correct: "Priya is right: −2 × (−3) = 6, so y = 6 + 1 = 7",
    explanation: "Negative × negative is positive: −2 × (−3) = +6. Then 6 + 1 = 7. Priya is correct!",
    ruleData: { rule: "y = −2x + 1", text: "Evaluate for x = −3" }
  }
];

export function ReflectPhase({
  xp = 0,
  stars = 0,
  bestStreak = 0,
  badges = [],
  worldResults = Array(10).fill(null),
  muted = false,
  onComplete
}) {
  const [recapIdx, setRecapIdx] = useState(0);
  const [recapAnswers, setRecapAnswers] = useState({});
  const [recapCompleted, setRecapCompleted] = useState(false);
  const [reflectionText, setReflectionText] = useState('');
  const [recapFeedback, setRecapFeedback] = useState(null);

  const minLength = 10;
  const currentRecapQ = RECAP_QUESTIONS[recapIdx];

  useEffect(() => {
    if (!muted) narrate(reflectNarration(), true);
    return () => stopNarration();
  }, [muted]);

  const handleRecapSelect = (opt) => {
    playClickSound();
    const isCorrect = opt === currentRecapQ.correct;
    setRecapAnswers((prev) => ({ ...prev, [currentRecapQ.id]: opt }));

    if (isCorrect) {
      setRecapFeedback({ status: 'correct', text: currentRecapQ.explanation });
    } else {
      setRecapFeedback({ status: 'wrong', text: `Review the rule: ${currentRecapQ.explanation}` });
    }
  };

  const handleNextRecap = () => {
    setRecapFeedback(null);
    if (recapIdx < RECAP_QUESTIONS.length - 1) {
      setRecapIdx((i) => i + 1);
    } else {
      setRecapCompleted(true);
    }
  };

  const handleSubmit = () => {
    if (!muted) narrate(reflectCompleteNarration(), true);
    try {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    } catch (e) {
      // Ignore
    }
    onComplete();
  };

  const charCount = reflectionText.trim().length;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="w-full max-w-4xl phase-card bg-[#160b36]/95 border-2 border-indigo-400/40 rounded-3xl p-3 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col items-center text-center fade-in-up z-20 my-auto overflow-y-auto">
        {/* Phase Band */}
        <div className="w-24 h-1.5 bg-indigo-400 rounded-full mb-2 shadow-[0_0_18px_rgba(129,140,248,0.85)] shrink-0" />

        <div className="flex items-center gap-2 mb-1 shrink-0">
          <span className="text-2xl">🎓</span>
          <span className="text-indigo-300 font-display font-bold text-xs uppercase tracking-wider">
            Phase 5: Debrief & Reflection
          </span>
        </div>

        <h2 className="font-display font-extrabold text-lg sm:text-xl md:text-2xl text-white mb-2 shrink-0">
          Lab Debrief & Scorecard
        </h2>

        {/* ---------------- PART 1: 3-QUESTION RECAP CHECK ---------------- */}
        {!recapCompleted && (
          <div className="w-full max-w-2xl bg-black/40 border-2 border-purple-400/35 rounded-2xl p-4 sm:p-5 mb-3 flex flex-col items-center shrink-0 shadow-xl">
            <div className="w-full flex items-center justify-between text-xs sm:text-sm text-indigo-300 font-extrabold mb-2.5">
              <span>Concept Check {recapIdx + 1} of 3</span>
              <span>Targets: Gradient vs. y-intercept</span>
            </div>

            {currentRecapQ.tableData && (
              <div className="w-full max-w-xs mb-2.5">
                <TableGraphVisual type="table" data={currentRecapQ.tableData} compact={true} />
              </div>
            )}

            {currentRecapQ.ruleData && (
              <div className="w-full max-w-xs mb-2.5">
                <TableGraphVisual type="rule-card" data={currentRecapQ.ruleData} compact={true} />
              </div>
            )}

            <p className="text-white text-sm sm:text-base md:text-lg font-bold mb-3.5 leading-snug">
              {currentRecapQ.q}
            </p>

            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full mb-3">
              {currentRecapQ.options.map((opt, i) => {
                const isSelected = recapAnswers[currentRecapQ.id] === opt;
                const isAnswered = recapAnswers[currentRecapQ.id] !== undefined;
                const isRight = opt === currentRecapQ.correct;

                return (
                  <button
                    key={i}
                    onClick={() => handleRecapSelect(opt)}
                    disabled={isAnswered}
                    className={`py-2.5 px-4 rounded-xl border-2 font-display text-sm sm:text-base font-bold text-left transition cursor-pointer shadow-sm ${
                      isSelected
                        ? isRight
                          ? 'border-emerald-400 bg-emerald-950/90 text-white shadow-[0_0_15px_rgba(52,211,153,0.5)]'
                          : 'border-rose-400 bg-rose-950/90 text-white'
                        : isAnswered && isRight
                        ? 'border-emerald-400 bg-emerald-950/60 text-white'
                        : 'border-white/15 bg-[#160a33] text-slate-100 hover:border-indigo-400/60'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {/* Feedback & Next */}
            {recapFeedback && (
              <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2 mt-1 text-xs sm:text-sm">
                <span className={recapFeedback.status === 'correct' ? 'text-emerald-300 font-extrabold text-left' : 'text-amber-300 font-bold text-left'}>
                  {recapFeedback.text}
                </span>
                <button
                  onClick={handleNextRecap}
                  className="px-5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-black text-xs sm:text-sm transition cursor-pointer shadow-md shrink-0"
                >
                  {recapIdx < RECAP_QUESTIONS.length - 1 ? 'Next Question →' : 'View Full Scorecard →'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* ---------------- PART 2: SCORECARD & REFLECTION PROMPT ---------------- */}
        {recapCompleted && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-y-auto">
            {/* 3 Metric Cards */}
            <div className="grid grid-cols-3 gap-2.5 w-full mb-3 shrink-0">
              <div className="bg-purple-950/70 border border-purple-400/40 rounded-2xl p-2.5 flex flex-col items-center shadow-md">
                <span className="text-2xl">⚡</span>
                <span className="text-lg sm:text-2xl font-display font-black text-yellow-400">{xp}</span>
                <span className="text-xs text-slate-300 uppercase font-black">Total XP</span>
              </div>
              <div className="bg-purple-950/70 border border-purple-400/40 rounded-2xl p-2.5 flex flex-col items-center shadow-md">
                <span className="text-2xl">⭐</span>
                <span className="text-lg sm:text-2xl font-display font-black text-amber-300">{stars} / 30</span>
                <span className="text-xs text-slate-300 uppercase font-black">Stars Earned</span>
              </div>
              <div className="bg-purple-950/70 border border-purple-400/40 rounded-2xl p-2.5 flex flex-col items-center shadow-md">
                <span className="text-2xl">🔥</span>
                <span className="text-lg sm:text-2xl font-display font-black text-rose-400">{bestStreak}</span>
                <span className="text-xs text-slate-300 uppercase font-black">Best Streak</span>
              </div>
            </div>

            {/* 10 World Result Badges Strip */}
            <div className="w-full bg-black/40 border border-white/10 rounded-2xl p-2.5 mb-3 shrink-0">
              <div className="text-xs font-extrabold text-slate-200 uppercase tracking-wider mb-2 text-left px-1">
                World Results
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                {WORLDS.map((w, idx) => (
                  <div
                    key={w.id}
                    className="flex flex-col items-center p-1.5 rounded-xl bg-purple-900/40 border border-white/15"
                  >
                    <span className="text-lg">{w.emoji}</span>
                    <span className="text-xs text-amber-300 font-black">
                      {'★'.repeat(worldResults[idx] || 0) || '—'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reflection Text Prompt */}
            <div className="w-full bg-[#180a36]/95 border-2 border-purple-400/35 rounded-2xl p-3.5 sm:p-4 mb-3 shrink-0 text-left shadow-lg">
              <label htmlFor="reflection" className="block text-xs sm:text-sm font-extrabold text-indigo-300 mb-1.5">
                Explain gradient and y-intercept to Tally:
              </label>
              <textarea
                id="reflection"
                rows="2"
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="Dear Tally, the gradient of a line tells us... because..."
                className="w-full bg-black/60 border border-white/25 rounded-xl p-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400"
              />
              <div className="flex items-center justify-between text-xs text-slate-300 mt-1 font-semibold">
                <span>{charCount < minLength ? `Write at least ${minLength - charCount} more characters` : '✓ Ready to submit!'}</span>
                <span>{charCount} chars</span>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={charCount < minLength}
              className="btn-gold text-xs sm:text-sm font-black py-3 px-10 rounded-full shadow-[0_0_25px_rgba(250,204,21,0.6)] hover:scale-105 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              Complete the Lab Brief! 🎖️
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function CelebrationScreen({ xp = 0, stars = 0, bestStreak = 0, onRestart }) {
  useEffect(() => {
    try {
      confetti({ particleCount: 200, spread: 120, origin: { y: 0.5 } });
    } catch (e) {
      // Ignore
    }
  }, []);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="w-full max-w-xl phase-card bg-[#160b36]/95 border-2 border-yellow-400/50 rounded-3xl p-5 sm:p-7 shadow-2xl backdrop-blur-md flex flex-col items-center text-center fade-in-up z-20 my-auto">
        <span className="text-6xl mb-2 animate-bounce">🏆</span>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-amber-300 mb-1">
          Grade 8 Tables & Linear Graphs Mastered!
        </h1>
        <p className="text-xs sm:text-sm text-slate-200 font-semibold mb-4 max-w-md">
          Outstanding work, Chief Linear Analyst! You have mastered rules, tables, and graphs, deciphered gradients and y-intercepts, and solved real-world pricing briefs.
        </p>

        <div className="grid grid-cols-3 gap-3 w-full mb-5">
          <div className="bg-purple-950/80 border border-yellow-400/30 rounded-2xl p-2.5">
            <span className="text-sm font-bold text-slate-400 block">Total XP</span>
            <span className="text-xl font-display font-black text-yellow-400">{xp}</span>
          </div>
          <div className="bg-purple-950/80 border border-yellow-400/30 rounded-2xl p-2.5">
            <span className="text-sm font-bold text-slate-400 block">Stars</span>
            <span className="text-xl font-display font-black text-amber-300">{stars}★</span>
          </div>
          <div className="bg-purple-950/80 border border-yellow-400/30 rounded-2xl p-2.5">
            <span className="text-sm font-bold text-slate-400 block">Best Streak</span>
            <span className="text-xl font-display font-black text-rose-400">{bestStreak}🔥</span>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="btn-gold text-xs sm:text-sm font-extrabold py-3 px-8 rounded-full shadow-[0_0_25px_rgba(250,204,21,0.6)] hover:scale-105 transition cursor-pointer"
        >
          Restart Journey 🔄
        </button>
      </div>
    </div>
  );
}
