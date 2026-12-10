import React, { useState } from 'react';
import { ValueTable, GraphBoard, Chip, Stepper, GoldBtn } from './kit.jsx';
import { fmtNum } from '../../utils/tableMath.js';

const BRIEFS = [
  {
    id: 'taxi',
    emoji: '🚚',
    title: 'Metro Express Delivery',
    rule: 'y = 3x + 4',
    a: 3,
    b: 4,
    xLabel: 'Dist (km)',
    yLabel: 'Cost ($)',
    xs: [0, 1, 2, 3, 4],
    ys: [4, 7, 10, 13, 16],
    blanks: [1, 3], // x=1 (y=7) and x=3 (y=13) are blank
    blankChoices: {
      1: [7, 5, 8, 10],
      3: [13, 11, 15, 12]
    },
    forecastX: 6,
    forecastCorrectY: 22,
    gradientMeaningChoices: [
      { text: '$3 delivery charge per km', correct: true },
      { text: '$3 initial booking fee', correct: false },
      { text: 'Total charge for all 4 km', correct: false }
    ],
    interceptMeaningChoices: [
      { text: '$4 base pickup fee before driving', correct: true },
      { text: '$4 cost for every extra km', correct: false },
      { text: 'Final discount on total bill', correct: false }
    ],
    window: { xMin: 0, xMax: 8, yMin: 0, yMax: 26 }
  },
  {
    id: 'tank',
    emoji: '🚰',
    title: 'Reservoir Drainage Control',
    rule: 'y = −2x + 16',
    a: -2,
    b: 16,
    xLabel: 'Time (hr)',
    yLabel: 'Water (kL)',
    xs: [0, 2, 4, 6, 8],
    ys: [16, 12, 8, 4, 0],
    blanks: [1, 3], // x=2 (y=12) and x=6 (y=4) are blank
    blankChoices: {
      1: [12, 14, 10, 8],
      3: [4, 6, 2, 8]
    },
    forecastX: 5,
    forecastCorrectY: 6,
    gradientMeaningChoices: [
      { text: '2 kL drained per hour (−2 rate)', correct: true },
      { text: 'Starting volume of water', correct: false },
      { text: 'Total tank capacity', correct: false }
    ],
    interceptMeaningChoices: [
      { text: '16 kL initial water volume at time 0', correct: true },
      { text: 'Drainage speed per hour', correct: false },
      { text: 'Time when reservoir is empty', correct: false }
    ],
    window: { xMin: 0, xMax: 8, yMin: 0, yMax: 18 }
  }
];

export function FareBuilder({ onComplete }) {
  const [briefIdx, setBriefIdx] = useState(0);
  const currentBrief = BRIEFS[briefIdx];

  // Steps: 1 (table), 2 (plot), 3 (meaning), 4 (forecast)
  const [currentStep, setCurrentStep] = useState(1);

  // Step 1: Table Blanks
  const [filledValues, setFilledValues] = useState({});
  const [selectedBlank, setSelectedBlank] = useState(null);

  // Step 2: Plot
  const [plottedPoints, setPlottedPoints] = useState([]);

  // Step 3: Meanings
  const [chosenGradMeaning, setChosenGradMeaning] = useState(null);
  const [chosenIntMeaning, setChosenIntMeaning] = useState(null);

  // Step 4: Forecast
  const [forecastVal, setForecastVal] = useState(currentBrief.forecastX);
  const [briefsCompleted, setBriefsCompleted] = useState([false, false]);

  const handleSelectBlankChoice = (choice) => {
    if (selectedBlank === null) return;
    const isCorrect = choice === currentBrief.ys[selectedBlank];
    if (isCorrect) {
      const nextFilled = { ...filledValues, [selectedBlank]: choice };
      setFilledValues(nextFilled);
      setSelectedBlank(null);
      // Check if all blanks filled
      if (currentBrief.blanks.every((b) => nextFilled[b] !== undefined)) {
        setTimeout(() => setCurrentStep(2), 400);
      }
    }
  };

  const handleAutoPlot = () => {
    const pts = currentBrief.xs.map((x, i) => ({
      x,
      y: currentBrief.ys[i],
      state: 'ok',
      label: `(${fmtNum(x)},${fmtNum(currentBrief.ys[i])})`
    }));
    setPlottedPoints(pts);
    setTimeout(() => setCurrentStep(3), 500);
  };

  const handleGradSelect = (idx) => {
    setChosenGradMeaning(idx);
    if (chosenIntMeaning !== null && currentBrief.interceptMeaningChoices[chosenIntMeaning].correct) {
      if (currentBrief.gradientMeaningChoices[idx].correct) {
        setTimeout(() => setCurrentStep(4), 400);
      }
    }
  };

  const handleIntSelect = (idx) => {
    setChosenIntMeaning(idx);
    if (chosenGradMeaning !== null && currentBrief.gradientMeaningChoices[chosenGradMeaning].correct) {
      if (currentBrief.interceptMeaningChoices[idx].correct) {
        setTimeout(() => setCurrentStep(4), 400);
      }
    }
  };

  const handleNextBrief = () => {
    const updated = [...briefsCompleted];
    updated[briefIdx] = true;
    setBriefsCompleted(updated);

    if (briefIdx === 0) {
      setBriefIdx(1);
      setCurrentStep(1);
      setFilledValues({});
      setSelectedBlank(null);
      setPlottedPoints([]);
      setChosenGradMeaning(null);
      setChosenIntMeaning(null);
      setForecastVal(BRIEFS[1].forecastX);
    }
  };

  const currentYs = currentBrief.xs.map((_, i) =>
    currentBrief.blanks.includes(i) ? filledValues[i] : currentBrief.ys[i]
  );
  const blanksLeft = currentBrief.blanks.filter((b) => filledValues[b] === undefined);

  // Compute forecast reading
  const forecastCalculatedY = currentBrief.a * forecastVal + currentBrief.b;
  const isForecastCorrect = forecastCalculatedY === currentBrief.forecastCorrectY;

  const isAllBriefsDone = briefsCompleted[0] && (briefsCompleted[1] || (briefIdx === 1 && currentStep === 4 && isForecastCorrect));

  return (
    <div className="w-full h-full flex flex-col justify-between p-2 sm:p-3 text-slate-100 select-none overflow-hidden">
      {/* Header Info Banner */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-purple-950/80 border border-purple-400/40 shrink-0 shadow-md">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl">{currentBrief.emoji}</span>
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-amber-300 font-display">
              Section C: Real-World Service Planner
            </h3>
            <p className="text-xs text-slate-300 font-semibold">{currentBrief.title}</p>
          </div>
        </div>

        {/* Step tracker */}
        <div className="flex items-center gap-1.5">
          {[
            { step: 1, label: 'Table' },
            { step: 2, label: 'Plot' },
            { step: 3, label: 'Meaning' },
            { step: 4, label: 'Forecast' }
          ].map((s) => (
            <div
              key={s.step}
              className={`px-2.5 py-1 rounded-full text-xs font-extrabold transition ${
                currentStep === s.step
                  ? 'bg-cyan-400 text-slate-950 shadow-[0_0_10px_rgba(56,189,248,0.7)]'
                  : currentStep > s.step
                  ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-400'
                  : 'bg-white/5 text-slate-400'
              }`}
            >
              {currentStep > s.step ? '✓' : s.step}. {s.label}
            </div>
          ))}
        </div>
      </div>

      {/* Main 2-Column Responsive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-4 my-1 flex-1 min-h-0 items-center">
        {/* Left Column: Interactive Step Card */}
        <div className="lg:col-span-6 flex flex-col justify-center gap-2.5">
          {/* STEP 1: Fill table blanks */}
          {currentStep === 1 && (
            <div className="flex flex-col gap-2.5">
              <div className="px-3.5 py-2 rounded-xl bg-slate-900/70 border border-cyan-400/40 text-xs sm:text-sm text-slate-200">
                <span className="text-cyan-300 font-extrabold">Step 1: Fill Missing Table Entries</span>
                <p className="text-xs text-slate-300 mt-0.5 font-semibold">
                  Rule is <span className="font-mono font-black text-amber-300">{currentBrief.rule}</span>. Click a question mark to choose its value.
                </p>
              </div>

              <ValueTable
                xs={currentBrief.xs}
                ys={currentYs}
                blanks={blanksLeft}
                onBlankClick={(idx) => setSelectedBlank(idx)}
                compact={true}
                xLabel={currentBrief.xLabel}
                yLabel={currentBrief.yLabel}
                className="w-full"
              />

              {selectedBlank !== null && (
                <div className="p-3 rounded-2xl bg-purple-950/90 border border-amber-400/50 text-center shadow-lg">
                  <span className="text-xs sm:text-sm text-amber-300 font-extrabold block mb-2">
                    What is the value when {currentBrief.xLabel} = {currentBrief.xs[selectedBlank]}?
                  </span>
                  <div className="flex items-center justify-center gap-2">
                    {currentBrief.blankChoices[selectedBlank].map((c, i) => (
                      <Chip
                        key={i}
                        tone="purple"
                        onClick={() => handleSelectBlankChoice(c)}
                        className="text-xs sm:text-sm py-1.5 px-3.5 font-bold"
                      >
                        {fmtNum(c)}
                      </Chip>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: Plot Table Points */}
          {currentStep === 2 && (
            <div className="flex flex-col gap-2.5">
              <div className="px-3.5 py-2 rounded-xl bg-slate-900/70 border border-cyan-400/40 text-xs sm:text-sm text-slate-200">
                <span className="text-cyan-300 font-extrabold">Step 2: Plot Ordered Pairs on the Grid</span>
                <p className="text-xs text-slate-300 mt-0.5 font-semibold">
                  Transfer each coordinate pair (x, y) onto the Cartesian grid. Notice how all points align!
                </p>
              </div>

              <ValueTable
                xs={currentBrief.xs}
                ys={currentBrief.ys}
                compact={true}
                xLabel={currentBrief.xLabel}
                yLabel={currentBrief.yLabel}
                className="w-full"
              />

              <div className="flex items-center justify-center pt-1.5">
                <button
                  onClick={handleAutoPlot}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs sm:text-sm shadow-lg hover:scale-105 transition cursor-pointer"
                >
                  📈 Plot All Checkpoints onto Grid →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Identify Meanings */}
          {currentStep === 3 && (
            <div className="flex flex-col gap-2.5">
              <div className="px-3.5 py-2 rounded-xl bg-slate-900/70 border border-cyan-400/40 text-xs sm:text-sm text-slate-200">
                <span className="text-cyan-300 font-extrabold">Step 3: Real-World Interpretation</span>
              </div>

              {/* Gradient meaning */}
              <div>
                <span className="text-xs sm:text-sm font-extrabold text-amber-300 block mb-1">
                  What does the gradient ({currentBrief.a}) represent?
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentBrief.gradientMeaningChoices.map((choice, i) => (
                    <Chip
                      key={i}
                      tone={chosenGradMeaning === i ? (choice.correct ? 'emerald' : 'rose') : 'purple'}
                      selected={chosenGradMeaning === i}
                      onClick={() => handleGradSelect(i)}
                      className="text-xs sm:text-sm py-1.5 px-3 font-semibold"
                    >
                      {choice.text}
                    </Chip>
                  ))}
                </div>
              </div>

              {/* Intercept meaning */}
              <div>
                <span className="text-xs sm:text-sm font-extrabold text-amber-300 block mb-1">
                  What does the y-intercept ({currentBrief.b}) represent?
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentBrief.interceptMeaningChoices.map((choice, i) => (
                    <Chip
                      key={i}
                      tone={chosenIntMeaning === i ? (choice.correct ? 'emerald' : 'rose') : 'purple'}
                      selected={chosenIntMeaning === i}
                      onClick={() => handleIntSelect(i)}
                      className="text-xs sm:text-sm py-1.5 px-3 font-semibold"
                    >
                      {choice.text}
                    </Chip>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Forecast beyond table */}
          {currentStep === 4 && (
            <div className="flex flex-col gap-2.5">
              <div className="px-3.5 py-2 rounded-xl bg-slate-900/70 border border-cyan-400/40 text-xs sm:text-sm text-slate-200">
                <span className="text-cyan-300 font-extrabold">Step 4: Forecast Value Along the Line</span>
                <p className="text-xs text-slate-300 mt-0.5 font-semibold">
                  Use the finished line to read the output for {currentBrief.xLabel} = {currentBrief.forecastX}:
                </p>
              </div>

              <Stepper
                value={forecastVal}
                min={0}
                max={currentBrief.window.xMax}
                step={1}
                onChange={setForecastVal}
                label={currentBrief.xLabel}
                format={(v) => `${v}`}
              />

              <div className="px-3.5 py-2 rounded-xl bg-purple-950/80 border border-white/15 flex items-center justify-between text-xs sm:text-sm">
                <span className="text-slate-300 font-semibold">
                  Calculated Output: <span className="font-mono text-cyan-300 font-black text-sm sm:text-base">{fmtNum(forecastCalculatedY)}</span>
                </span>
                {isForecastCorrect ? (
                  <span className="text-emerald-300 font-black">✓ Exactly Spot On!</span>
                ) : (
                  <span className="text-amber-300 font-bold">Slide to {currentBrief.forecastX}</span>
                )}
              </div>

              {isForecastCorrect && briefIdx === 0 && (
                <button
                  onClick={handleNextBrief}
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg hover:scale-105 transition cursor-pointer self-center"
                >
                  Save Brief 1 & Open Brief 2 (Drainage) →
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Live Linked Graph Board */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center">
          <GraphBoard
            window={currentBrief.window}
            points={
              plottedPoints.length
                ? plottedPoints
                : currentStep >= 2
                ? currentBrief.xs.map((x, i) => ({
                    x,
                    y: currentBrief.ys[i],
                    state: 'ok',
                    label: `(${fmtNum(x)},${fmtNum(currentBrief.ys[i])})`
                  }))
                : []
            }
            line={
              currentStep >= 2
                ? {
                    a: currentBrief.a,
                    b: currentBrief.b,
                    color: '#38bdf8'
                  }
                : null
            }
            className="w-full"
          />
        </div>
      </div>

      {/* Completion Gate */}
      <div className="shrink-0 pt-1 border-t border-white/10">
        {isAllBriefsDone ? (
          <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-emerald-950/90 border border-emerald-400 text-xs">
            <div className="flex items-center gap-2 text-emerald-200 font-bold">
              <span>✅</span>
              <span>Both Service Briefs Fully Constructed! Section C Complete.</span>
            </div>
            <GoldBtn onClick={() => onComplete(2)} className="py-1 px-4 text-xs">
              Complete Section C ✓
            </GoldBtn>
          </div>
        ) : (
          <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-purple-950/80 border border-purple-400/30 text-xs">
            <span className="text-slate-300">
              Brief {briefIdx + 1} of 2 in progress: Fill table → Plot line → Interpret meaning → Forecast.
            </span>
            <span className="text-cyan-300 font-mono text-[11px]">
              Step {currentStep}/4
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
