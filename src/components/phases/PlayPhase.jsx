import React, { useState, useEffect, useRef } from 'react';
import { FloatingSymbols } from '../shared/FloatingSymbols.jsx';
import { KingdomMap } from '../gamification/KingdomMap.jsx';
import { QuestionRenderer } from '../quiz/QuestionRenderer.jsx';
import { BossBattleModal } from '../quiz/BossBattleModal.jsx';
import { FeedbackOverlay } from '../shared/FeedbackOverlay.jsx';
import { BadgesModal } from '../gamification/BadgesModal.jsx';
import { generateQuestion, DISTRICTS } from '../../data/questionBank.js';
import { createRNG } from '../../utils/rng.js';
import { calcStars, calcXP } from '../../utils/scoring.js';
import { playClickSound, narrate, stopNarration } from '../../utils/audio.js';
import {
  playQuestionNarration,
  playCorrectNarration,
  playWrongNarration,
  playHint1Narration,
  playHint2Narration,
  districtCompleteNarration,
  bossStartNarration,
  bossWinNarration
} from '../../utils/narration.js';

const MODES = [
  { id: 'guided', name: 'Guided Practice', icon: '🧭', questions: 5, hints: true, timed: false, lives: null },
  { id: 'independent', name: 'Independent Practice', icon: '📝', questions: 10, hints: false, timed: false, lives: null },
  { id: 'timed', name: 'Timed Challenge', icon: '⏱️', questions: 8, hints: false, timed: true, lives: null },
  { id: 'boss', name: 'Boss Battle', icon: '👑', questions: 5, hints: false, timed: false, lives: 3 }
];

export function PlayPhase({
  muted = false,
  xp = 0,
  streak = 0,
  bestStreak = 0,
  badges = [],
  worldResults = Array(10).fill(null),
  onUpdateScore,
  onGoReflect
}) {
  const [selectedMode, setSelectedMode] = useState('independent');
  const [activeWorld, setActiveWorld] = useState(null); // null = map view, number = quiz view
  const [questions, setQuestions] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(60);
  const [correctInSession, setCorrectInSession] = useState(0);
  const [showBossIntro, setShowBossIntro] = useState(false);
  const [pendingBossWorld, setPendingBossWorld] = useState(null);
  const [showBadgesModal, setShowBadgesModal] = useState(false);

  const timerRef = useRef(null);
  const rngRef = useRef(createRNG(Date.now()));

  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);
  const allWorldsCompleted = worldResults.every((r) => r != null && r > 0);

  // Timer for Timed Challenge Mode
  useEffect(() => {
    if (activeWorld !== null && selectedMode === 'timed' && timeLeft > 0 && !feedback) {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => (t > 0 ? t - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [activeWorld, selectedMode, feedback, timeLeft > 0]);

  useEffect(() => {
    if (activeWorld !== null && selectedMode === 'timed' && timeLeft === 0) {
      finishQuizSession(correctInSession);
    }
  }, [activeWorld, selectedMode, timeLeft]);

  const startWorldSession = (worldIdx, modeId = selectedMode) => {
    const modeConfig = MODES.find((m) => m.id === modeId) || MODES[1];
    const count = modeConfig.questions;

    // Use a per-session seen set to guarantee all questions in this session are distinct
    const seenSet = new Set();
    const list = [];
    for (let i = 0; i < count; i++) {
      list.push(generateQuestion(worldIdx, i, rngRef.current, seenSet));
    }

    setQuestions(list);
    setQIdx(0);
    setSelectedOption(null);
    setFeedback(null);
    setHintLevel(0);
    setCorrectInSession(0);
    setTimeLeft(60);
    setLives(modeConfig.lives || 3);

    if (modeId === 'boss') {
      setPendingBossWorld(worldIdx);
      setShowBossIntro(true);
      if (!muted && DISTRICTS[worldIdx]?.boss?.name) {
        narrate(bossStartNarration(DISTRICTS[worldIdx].boss.name), true);
      }
    } else {
      setActiveWorld(worldIdx);
    }
  };

  const handleOptionSelect = (option) => {
    playClickSound();
    if (selectedOption !== null || feedback !== null) return;
    setSelectedOption(option);

    const q = questions[qIdx];
    const isCorrect = option === q.correctAnswer;

    if (isCorrect) {
      const nextCorrect = correctInSession + 1;
      setCorrectInSession(nextCorrect);
      const earnedXP = calcXP({ attempts: 1, hintsUsed: hintLevel, streak: streak + 1 });

      if (!muted) narrate(playCorrectNarration(nextCorrect), true);

      onUpdateScore({
        xpDelta: earnedXP,
        isCorrect: true
      });

      setFeedback({
        status: 'correct',
        title: 'Spot on! 🎯',
        explanation: q.explanation,
        xpGained: earnedXP
      });
    } else {
      let remainingLives = lives;
      if (selectedMode === 'boss') {
        remainingLives = lives - 1;
        setLives(remainingLives);
      }

      if (!muted) narrate(playWrongNarration(qIdx), true);

      onUpdateScore({
        xpDelta: 0,
        isCorrect: false
      });

      setFeedback({
        status: 'wrong',
        title: remainingLives <= 0 && selectedMode === 'boss' ? 'Out of Lives!' : 'Not Quite! 🔍',
        explanation: q.explanation,
        xpGained: 0
      });
    }
  };

  const handleNextStep = () => {
    setFeedback(null);
    setSelectedOption(null);
    setHintLevel(0);

    // If boss mode and out of lives -> exit session
    if (selectedMode === 'boss' && lives <= 0) {
      setActiveWorld(null);
      return;
    }

    if (qIdx < questions.length - 1) {
      setQIdx((i) => i + 1);
    } else {
      finishQuizSession(correctInSession);
    }
  };

  const finishQuizSession = (correctCount) => {
    const starsEarned = calcStars(correctCount);
    const district = DISTRICTS[activeWorld];

    // If boss won
    if (selectedMode === 'boss' && lives > 0) {
      if (!muted) narrate(bossWinNarration(district.boss.name), true);
    } else if (starsEarned >= 1) {
      if (!muted) narrate(districtCompleteNarration(district.name), true);
    }

    onUpdateScore({
      worldIdx: activeWorld,
      stars: starsEarned,
      bossWon: selectedMode === 'boss' && lives > 0
    });

    setActiveWorld(null);
  };

  const currentQ = questions[qIdx];
  const modeObj = MODES.find((m) => m.id === selectedMode);

  // Narrate the active practice question when shown
  useEffect(() => {
    if (activeWorld !== null && currentQ && !feedback && !muted) {
      narrate(playQuestionNarration(currentQ), true);
      return () => stopNarration();
    }
  }, [activeWorld, qIdx, currentQ, feedback, muted]);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      {/* Main Glass Card Frame */}
      <div className="w-full max-w-6xl phase-card bg-[#160b36]/95 border-2 border-emerald-400/40 rounded-3xl p-3 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col items-center text-center fade-in-up z-20 my-auto overflow-hidden">
        {/* Phase Band */}
        <div className="w-24 h-1.5 bg-emerald-400 rounded-full mb-2 shadow-[0_0_18px_rgba(74,222,128,0.85)] shrink-0" />

        {/* ----------------- VIEW 1: WORLD SELECTION & MODES ----------------- */}
        {activeWorld === null && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-y-auto">
            {/* Header & Stats Bar */}
            <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-2 shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl">🎮</span>
                <div className="text-left">
                  <h2 className="font-display font-extrabold text-white text-base sm:text-lg">
                    Practice Worlds
                  </h2>
                  <span className="text-xs font-semibold text-emerald-300">
                    10 Rate Lab Worlds · Need 1★ in World n to unlock World n+1
                  </span>
                </div>
              </div>

              {/* Stats badges */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setShowBadgesModal(true)}
                  className="bg-[#14082c]/90 border border-purple-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-md cursor-pointer hover:border-amber-400 transition"
                >
                  <span className="text-sm">🎖️</span>
                  <span className="font-display font-bold text-white text-xs">
                    {badges.length} Badges
                  </span>
                </button>

                <div className="bg-[#14082c]/90 border border-emerald-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-md">
                  <span className="text-amber-400 text-sm">⭐</span>
                  <span className="font-display font-bold text-white text-xs">
                    {totalStars} / 30
                  </span>
                </div>

                {allWorldsCompleted && (
                  <button
                    onClick={onGoReflect}
                    className="btn-gold text-xs px-4 py-1.5 font-extrabold shadow-lg hover:scale-105 transition cursor-pointer"
                  >
                    Go to Debrief & Reflect →
                  </button>
                )}
              </div>
            </div>

            {/* Mode Selector Strip */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3 shrink-0">
              {MODES.map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => {
                    playClickSound();
                    setSelectedMode(mode.id);
                  }}
                  className={`p-2 rounded-2xl border-2 flex items-center gap-2 text-left transition cursor-pointer ${
                    selectedMode === mode.id
                      ? 'border-emerald-400 bg-emerald-950/80 text-white shadow-[0_0_15px_rgba(74,222,128,0.35)]'
                      : 'border-white/10 bg-black/40 text-slate-300 hover:border-emerald-400/40'
                  }`}
                >
                  <span className="text-xl shrink-0">{mode.icon}</span>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-xs leading-tight truncate">
                      {mode.name}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {mode.questions} Qs {mode.timed && '· 60s'} {mode.lives && '· 3 Lives'}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Kingdom Map Grid (10 Worlds) */}
            <div className="w-full flex-1 min-h-0 overflow-y-auto">
              <KingdomMap
                worlds={DISTRICTS}
                results={worldResults}
                onSelectDistrict={(idx) => startWorldSession(idx, selectedMode)}
              />
            </div>
          </div>
        )}

        {/* ----------------- VIEW 2: QUIZ / ACTIVE SESSION ----------------- */}
        {activeWorld !== null && currentQ && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-y-auto relative">
            {/* Top Session Progress Bar */}
            <div className="w-full flex flex-wrap items-center justify-between gap-2 bg-[#120726]/80 border border-purple-400/20 rounded-2xl px-3 py-1.5 mb-2 shrink-0">
              {/* World Name & Question Counter */}
              <div className="flex items-center gap-2">
                <span className="text-lg">{DISTRICTS[activeWorld]?.icon}</span>
                <span className="font-display font-bold text-xs text-white">
                  {DISTRICTS[activeWorld]?.name}
                </span>
                <span className="text-[11px] text-emerald-300 font-bold ml-1">
                  Q {qIdx + 1} of {questions.length}
                </span>
              </div>

              {/* Stats: Streak, XP, Lives, Timer */}
              <div className="flex items-center gap-3">
                {streak > 1 && (
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-300">
                    <span>🔥</span>
                    <span>{streak} Streak</span>
                  </div>
                )}

                <div className="flex items-center gap-1 text-xs font-bold text-yellow-400">
                  <span>⚡</span>
                  <span>{xp} XP</span>
                </div>

                {selectedMode === 'boss' && (
                  <div className="flex items-center gap-1 text-xs font-bold text-rose-400">
                    <span>Lives:</span>
                    {Array.from({ length: 3 }).map((_, i) => (
                      <span key={i} className={i < lives ? 'opacity-100' : 'opacity-20'}>
                        ❤️
                      </span>
                    ))}
                  </div>
                )}

                {selectedMode === 'timed' && (
                  <div
                    className={`flex items-center gap-1 text-xs font-mono font-bold ${
                      timeLeft < 15 ? 'text-rose-400 animate-pulse' : 'text-cyan-300'
                    }`}
                  >
                    <span>⏱️</span>
                    <span>{timeLeft}s</span>
                  </div>
                )}

                <button
                  onClick={() => setActiveWorld(null)}
                  className="text-xs text-slate-400 hover:text-white px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 transition cursor-pointer"
                >
                  Exit ✕
                </button>
              </div>
            </div>

            {/* Question Renderer Component */}
            <QuestionRenderer
              question={currentQ}
              selectedOption={selectedOption}
              onSelectOption={handleOptionSelect}
              showHints={modeObj?.hints}
              hintLevel={hintLevel}
              onUseHint={() => {
                if (hintLevel < 2) {
                  const nextH = hintLevel + 1;
                  setHintLevel(nextH);
                  if (!muted) {
                    narrate(nextH === 1 ? playHint1Narration(currentQ.hint1) : playHint2Narration(currentQ.hint2), true);
                  }
                }
              }}
              disabled={feedback !== null}
              feedback={feedback}
            />

            {/* Feedback Overlay */}
            {feedback && (
              <FeedbackOverlay
                {...feedback}
                feedback={feedback}
                onNext={handleNextStep}
                isLastQuestion={qIdx === questions.length - 1}
              />
            )}
          </div>
        )}
      </div>

      {/* Boss Intro Modal */}
      {showBossIntro && (
        <BossBattleModal
          boss={DISTRICTS[pendingBossWorld]?.boss}
          lives={lives}
          onStart={() => {
            const targetWorld = pendingBossWorld;
            setShowBossIntro(false);
            setPendingBossWorld(null);
            setActiveWorld(targetWorld);
          }}
          onClose={() => {
            setShowBossIntro(false);
            setPendingBossWorld(null);
          }}
        />
      )}

      {/* Badges Modal */}
      {showBadgesModal && (
        <BadgesModal
          unlockedBadges={badges}
          onClose={() => setShowBadgesModal(false)}
        />
      )}
    </div>
  );
}
