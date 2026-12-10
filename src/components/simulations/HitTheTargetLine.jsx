import React, { useState } from 'react';
import { Stepper, ValueTable, GraphBoard, GoldBtn } from './kit.jsx';
import { fmtRule, fmtNum } from '../../utils/tableMath.js';

const ROUNDS = [
  {
    title: 'Round 1: Green Courier Contract',
    scenario: 'Fixed travel rate: $2/km. Calibrate the starting pickup fee b to hit client stops.',
    fixedA: 2,
    fixedB: null,
    target: { a: 2, b: 4 },
    targetXs: [0, 2, 4],
    window: { xMin: 0, xMax: 6, yMin: 0, yMax: 16 },
    xLabel: 'Dist (km)',
    yLabel: 'Charge ($)'
  },
  {
    title: 'Round 2: Express Delivery Van',
    scenario: 'Fixed warehouse fee: $3. Tune the per-kilometre delivery rate a to match checkpoints.',
    fixedA: null,
    fixedB: 3,
    target: { a: 3, b: 3 },
    targetXs: [1, 2, 3],
    window: { xMin: 0, xMax: 5, yMin: 0, yMax: 16 },
    xLabel: 'Dist (km)',
    yLabel: 'Charge ($)'
  },
  {
    title: 'Round 3: Hydro-Reservoir Drainage Contract',
    scenario: 'Water storage drops over time! Adjust both drain rate a (< 0) and start volume b.',
    fixedA: null,
    fixedB: null,
    target: { a: -2, b: 12 },
    targetXs: [1, 3, 5],
    window: { xMin: 0, xMax: 6, yMin: 0, yMax: 15 },
    xLabel: 'Hours (t)',
    yLabel: 'Volume (kL)'
  }
];

export function HitTheTargetLine({ onComplete }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const currentRound = ROUNDS[roundIdx];

  const [a, setA] = useState(currentRound.fixedA !== null ? currentRound.fixedA : 1);
  const [b, setB] = useState(currentRound.fixedB !== null ? currentRound.fixedB : 1);
  const [allPassed, setAllPassed] = useState(false);

  // Check matching points
  const matchingCount = currentRound.targetXs.filter((x) => {
    const targetY = currentRound.target.a * x + currentRound.target.b;
    const userY = a * x + b;
    return targetY === userY;
  }).length;

  const isExactMatch = a === currentRound.target.a && b === currentRound.target.b;

  const handleNextRound = () => {
    if (roundIdx < ROUNDS.length - 1) {
      const nextIdx = roundIdx + 1;
      const nextR = ROUNDS[nextIdx];
      setRoundIdx(nextIdx);
      setA(nextR.fixedA !== null ? nextR.fixedA : 1);
      setB(nextR.fixedB !== null ? nextR.fixedB : (nextIdx === 2 ? 8 : 1));
    } else {
      setAllPassed(true);
    }
  };

  // Student points for table
  const userYs = currentRound.targetXs.map((x) => a * x + b);

  // Combine student active dots and target reticles for live visual feedback
  const points = [];
  currentRound.targetXs.forEach((x, i) => {
    const targetY = currentRound.target.a * x + currentRound.target.b;
    const userY = userYs[i];
    const isHit = targetY === userY;

    if (isHit) {
      // Checkpoint hit! Single glowing green checkmark point
      points.push({
        x,
        y: targetY,
        state: 'ok',
        label: `(${fmtNum(x)},${fmtNum(targetY)})`
      });
    } else {
      // Target reticle waiting on the client's dashed line
      points.push({
        x,
        y: targetY,
        state: 'target',
        label: `(${fmtNum(x)},${fmtNum(targetY)})`
      });
      // Active student point traveling on the blue line
      points.push({
        x,
        y: userY,
        state: 'student',
        label: `(${fmtNum(x)},${fmtNum(userY)})`
      });
    }
  });

  return (
    <div className="w-full h-full flex flex-col justify-between p-2 sm:p-3 text-slate-100 select-none overflow-hidden">
      {/* Header Info Banner */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-purple-950/80 border border-purple-400/40 shrink-0 shadow-md">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl">🎯</span>
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-amber-300 font-display">
              Section B: Fleet Rate Matcher
            </h3>
            <p className="text-xs text-slate-300 font-semibold">{currentRound.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3 py-1 rounded-full bg-white/10 font-mono text-cyan-200 text-xs sm:text-sm font-bold">
            Contract {roundIdx + 1} of {ROUNDS.length}
          </div>
          <div
            className={`px-3.5 py-1 rounded-full font-extrabold text-xs sm:text-sm shadow ${
              isExactMatch
                ? 'bg-emerald-500/30 border border-emerald-400 text-emerald-200'
                : matchingCount > 0
                ? 'bg-amber-500/20 border border-amber-400 text-amber-200'
                : 'bg-white/5 border border-white/20 text-slate-400'
            }`}
          >
            {matchingCount}/3 Checkpoints Hit
          </div>
        </div>
      </div>

      {/* Main 2-Column Responsive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-4 my-1 flex-1 min-h-0 items-center">
        {/* Left Column: Brief Context, Controls & Comparison Table */}
        <div className="lg:col-span-6 flex flex-col justify-center gap-2.5">
          <div className="px-3.5 py-2 rounded-xl bg-slate-900/70 border border-cyan-400/40 text-xs sm:text-sm text-slate-200">
            <span className="text-cyan-300 font-extrabold">Brief: </span>
            <span className="font-semibold">{currentRound.scenario}</span>
          </div>

          {/* Steppers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Stepper
              value={a}
              min={currentRound.fixedA !== null ? currentRound.fixedA : -4}
              max={currentRound.fixedA !== null ? currentRound.fixedA : 5}
              step={1}
              onChange={setA}
              label="Rate a"
              disabled={currentRound.fixedA !== null}
              format={(v) => (v >= 0 ? `+${v}` : `${v}`)}
            />
            <Stepper
              value={b}
              min={currentRound.fixedB !== null ? currentRound.fixedB : 0}
              max={currentRound.fixedB !== null ? currentRound.fixedB : 15}
              step={1}
              onChange={setB}
              label="Base b"
              disabled={currentRound.fixedB !== null}
              format={(v) => `${v}`}
            />
          </div>

          {/* Live Table Comparison */}
          <div>
            <div className="flex items-center justify-between mb-1 px-1">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Checkpoint Comparison
              </span>
              <span className="text-xs sm:text-sm font-mono text-cyan-300">
                Your Rule: <span className="text-amber-300 font-extrabold">{fmtRule(a, b)}</span>
              </span>
            </div>
            <ValueTable
              xs={currentRound.targetXs}
              ys={userYs}
              compact={true}
              xLabel={currentRound.xLabel}
              yLabel="Your y"
              className="w-full"
            />
          </div>

          {/* Status Message */}
          {isExactMatch ? (
            <div className="px-3.5 py-2 rounded-xl bg-emerald-950/90 border border-emerald-400/70 text-xs sm:text-sm text-emerald-200 flex items-center justify-between shadow-md">
              <span className="font-bold">🎯 Exact Match! Both gradient and intercept align perfectly.</span>
              {!allPassed && (
                <button
                  onClick={handleNextRound}
                  className="px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm transition cursor-pointer shadow"
                >
                  {roundIdx < ROUNDS.length - 1 ? 'Next Contract →' : 'Lock Section B ✓'}
                </button>
              )}
            </div>
          ) : (
            <div className="px-3.5 py-2 rounded-xl bg-purple-950/80 border border-purple-400/40 text-xs sm:text-sm text-slate-200 font-semibold">
              💡 {matchingCount === 0 ? 'Adjust the steppers until your blue line crosses the amber target rings.' : 'Getting warmer! Fine-tune the remaining parameter to hit all 3 stops.'}
            </div>
          )}
        </div>

        {/* Right Column: Interactive Graph with Target Rings and Student Line */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center">
          <GraphBoard
            window={currentRound.window}
            points={points}
            targetLine={{ a: currentRound.target.a, b: currentRound.target.b }}
            line={{ a, b, color: isExactMatch ? '#4ade80' : '#38bdf8' }}
            className="w-full"
          />
        </div>
      </div>

      {/* Completion Gate */}
      <div className="shrink-0 pt-1.5 border-t border-white/10">
        {allPassed ? (
          <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-emerald-950/95 border-2 border-emerald-400 text-xs sm:text-sm shadow-xl">
            <div className="flex items-center gap-2 text-emerald-200 font-extrabold">
              <span className="text-lg">✅</span>
              <span>All 3 Client Fleet Contracts Calibrated! Section B Complete.</span>
            </div>
            <GoldBtn onClick={() => onComplete(1)} className="py-1.5 px-5 text-xs sm:text-sm font-black">
              Complete Section B ✓
            </GoldBtn>
          </div>
        ) : (
          <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-purple-950/80 border border-purple-400/30 text-xs sm:text-sm">
            <span className="text-slate-300 font-semibold">
              Goal: Calibrate all 3 service contracts by matching rate a and starting value b.
            </span>
            <span className="text-cyan-300 font-mono text-xs sm:text-sm font-bold">
              {roundIdx + 1} / {ROUNDS.length} in progress
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
