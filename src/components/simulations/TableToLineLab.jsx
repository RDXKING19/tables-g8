import React, { useState } from 'react';
import { Stepper, ValueTable, GraphBoard, GoldBtn, Chip } from './kit.jsx';
import { fmtRule, fmtNum } from '../../utils/tableMath.js';

export function TableToLineLab({ onComplete }) {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [activeXs, setActiveXs] = useState([0, 1, 2, 3]);
  const [testedCombos, setTestedCombos] = useState(new Set(['2,3']));
  const [hasNegativeA, setHasNegativeA] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [quizStatus, setQuizStatus] = useState(null);
  const [completed, setCompleted] = useState(false);

  // Available x inputs to toggle
  const availableXs = [0, 1, 2, 3, 4, 5];

  const handleRateChange = (newA) => {
    setA(newA);
    const key = `${newA},${b}`;
    const nextCombos = new Set(testedCombos);
    nextCombos.add(key);
    setTestedCombos(nextCombos);
    if (newA < 0) setHasNegativeA(true);
  };

  const handleBaseChange = (newB) => {
    setB(newB);
    const key = `${a},${newB}`;
    const nextCombos = new Set(testedCombos);
    nextCombos.add(key);
    setTestedCombos(nextCombos);
  };

  const toggleX = (xVal) => {
    if (activeXs.includes(xVal)) {
      if (activeXs.length > 2) {
        setActiveXs(activeXs.filter((x) => x !== xVal));
      }
    } else {
      setActiveXs([...activeXs, xVal].sort((p, q) => p - q));
    }
  };

  // Compute points and table
  const sortedXs = [...activeXs].sort((p, q) => p - q);
  const ys = sortedXs.map((x) => a * x + b);
  const points = sortedXs.map((x, i) => ({
    x,
    y: ys[i],
    state: 'ok',
    label: `(${fmtNum(x)},${fmtNum(ys[i])})`
  }));

  const minYVal = Math.min(...ys, 0);
  const maxYVal = Math.max(...ys, 10);
  const graphWindow = {
    xMin: 0,
    xMax: 6,
    yMin: Math.min(-2, Math.floor(minYVal / 2) * 2 - 2),
    yMax: Math.max(16, Math.ceil(maxYVal / 2) * 2 + 2)
  };

  const canAttemptQuiz = testedCombos.size >= 3 && hasNegativeA;

  const handleCheckQuiz = (idx) => {
    setQuizAnswer(idx);
    if (idx === 0) {
      setQuizStatus('correct');
      setCompleted(true);
    } else {
      setQuizStatus('wrong');
    }
  };

  const isRealWorldTaxi = a >= 0;

  return (
    <div className="w-full h-full flex flex-col justify-between p-2 sm:p-3 text-slate-100 select-none overflow-hidden">
      {/* Header Info Banner */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-purple-950/80 border border-purple-400/40 shrink-0 shadow-md">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl">🚖</span>
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-amber-300 font-display">
              Section A: Rate Machine & Live Graph Lab
            </h3>
            <p className="text-xs text-slate-300 font-semibold">
              {isRealWorldTaxi
                ? 'City Express Taxi: Base Pickup Fee + Per-Km Rate'
                : 'Smart Pass Drain: Starting Balance − Cost Per Trip'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3.5 py-1 rounded-full bg-cyan-950/90 border border-cyan-400/70 font-mono text-cyan-200 text-sm sm:text-base font-black shadow">
            {fmtRule(a, b)}
          </div>
          <div className="text-xs px-2.5 py-1 rounded bg-white/10 text-slate-200 font-bold">
            Tested: {testedCombos.size}/3
          </div>
        </div>
      </div>

      {/* Main 2-Column Responsive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-4 my-1 flex-1 min-h-0 items-center">
        {/* Left Column: Interactive Steppers, Distances, Table */}
        <div className="lg:col-span-6 flex flex-col justify-center gap-2.5">
          {/* Steppers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Stepper
              value={a}
              min={-3}
              max={4}
              step={1}
              onChange={handleRateChange}
              label="Rate (a)"
              format={(v) => (v >= 0 ? `+$${v}/km` : `-$${Math.abs(v)}/km`)}
            />
            <Stepper
              value={b}
              min={0}
              max={8}
              step={1}
              onChange={handleBaseChange}
              label="Base Fee (b)"
              format={(v) => `$${v}`}
            />
          </div>

          {/* Input selector */}
          <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/50 border border-white/15">
            <span className="text-xs sm:text-sm text-slate-200 font-bold">Pick trip distances x:</span>
            <div className="flex items-center gap-2">
              {availableXs.map((x) => (
                <button
                  key={x}
                  onClick={() => toggleX(x)}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-xs sm:text-sm font-mono font-black transition cursor-pointer ${
                    activeXs.includes(x)
                      ? 'bg-cyan-500 text-slate-950 shadow-[0_0_10px_rgba(56,189,248,0.7)]'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20'
                  }`}
                >
                  {x}
                </button>
              ))}
            </div>
          </div>

          {/* Live Synchronized Value Table */}
          <div>
            <div className="flex items-center justify-between mb-1 px-1">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Live Fare Chart
              </span>
              <span className="text-xs sm:text-sm font-mono text-cyan-300">
                Each +1 km step changes fare by <span className="font-extrabold text-amber-300">{a >= 0 ? `+$${a}` : `-$${Math.abs(a)}`}</span>
              </span>
            </div>
            <ValueTable
              xs={sortedXs}
              ys={ys}
              compact={true}
              xLabel="Dist (km)"
              yLabel="Fare ($)"
              className="w-full"
            />
          </div>

          {/* Live interpretation callout */}
          <div className="px-3.5 py-2 rounded-xl bg-slate-900/70 border border-amber-400/40 text-xs sm:text-sm text-slate-200">
            <span className="text-amber-300 font-extrabold">Key Insight: </span>
            At 0 km, fare is starting fee <span className="text-white font-mono font-black">${b}</span> (y-intercept). Each km adds <span className="text-white font-mono font-black">${a}</span> (gradient).
          </div>
        </div>

        {/* Right Column: Interactive Linked SVG Graph Board */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center">
          <GraphBoard
            window={graphWindow}
            points={points}
            line={{ a, b, color: '#38bdf8' }}
            showSlopeTriangle={true}
            className="w-full"
          />
        </div>
      </div>

      {/* Completion Gate & Confirmation */}
      <div className="shrink-0 pt-1 border-t border-white/10">
        {!canAttemptQuiz ? (
          <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-purple-950/80 border border-purple-400/30 text-xs">
            <span className="text-slate-300">
              💡 <span className="text-amber-300 font-bold">Goal:</span> Test at least 3 combinations including a negative rate (e.g. Rate = −2) to unlock certification.
            </span>
            <span className="text-[11px] text-cyan-300 font-mono">
              {!hasNegativeA ? 'Need negative rate' : 'Ready!'}
            </span>
          </div>
        ) : !completed ? (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-purple-900/50 border border-cyan-400/40">
            <div className="text-xs text-slate-200">
              <span className="font-extrabold text-cyan-300">Confirmation: </span>
              Why do all the plotted points fall on one straight line?
            </div>
            <div className="flex items-center gap-1.5">
              {[
                { text: 'Fare changes by steady amount per km', correct: true },
                { text: 'x and y are always equal', correct: false },
                { text: 'Taxi travels horizontally', correct: false }
              ].map((opt, i) => (
                <Chip
                  key={i}
                  tone={quizAnswer === i ? (opt.correct ? 'emerald' : 'rose') : 'purple'}
                  selected={quizAnswer === i}
                  onClick={() => handleCheckQuiz(i)}
                  className="text-[11px] py-1 px-2.5"
                >
                  {opt.text}
                </Chip>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-emerald-950/90 border border-emerald-400 text-xs">
            <div className="flex items-center gap-2 text-emerald-200 font-bold">
              <span>✅</span>
              <span>Section A Mastered! Gradient is the rate of change and y-intercept is the base amount.</span>
            </div>
            <GoldBtn onClick={() => onComplete(0)} className="py-1 px-4 text-xs">
              Complete Section A ✓
            </GoldBtn>
          </div>
        )}
      </div>
    </div>
  );
}
