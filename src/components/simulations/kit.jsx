import React, { useRef } from 'react';
import { MINUS, fmtNum } from '../../utils/tableMath.js';

const TONES = {
  cyan:    'border-cyan-400 bg-cyan-950/80 text-cyan-100 shadow-[0_0_16px_rgba(56,189,248,0.45)]',
  amber:   'border-amber-400 bg-amber-950/80 text-amber-100 shadow-[0_0_16px_rgba(251,191,36,0.45)]',
  emerald: 'border-emerald-400 bg-emerald-950/80 text-emerald-100 shadow-[0_0_16px_rgba(52,211,153,0.45)]',
  rose:    'border-rose-400 bg-rose-950/80 text-rose-100 shadow-[0_0_16px_rgba(244,63,94,0.45)]',
  purple:  'border-purple-400 bg-purple-950/80 text-purple-100 shadow-[0_0_16px_rgba(168,85,247,0.45)]',
  ghost:   'border-white/20 border-dashed bg-white/5 text-white/40'
};

export function Panel({ children, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center gap-2 sm:gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-2.5 sm:p-4 shadow-xl flex-1 min-h-0 overflow-y-auto ${className}`}
    >
      {children}
    </div>
  );
}

export function Node({ tone = 'cyan', children, w = 'w-24', className = '' }) {
  return (
    <div
      className={`${w} h-10 sm:h-12 rounded-2xl border-2 font-display font-900 text-base sm:text-xl flex items-center justify-center text-center transition-all duration-300 ${TONES[tone] || TONES.cyan} ${className}`}
    >
      {children}
    </div>
  );
}

export function Msg({ tone = 'emerald', children }) {
  const cls = {
    emerald: 'bg-emerald-950/90 text-emerald-300 border-emerald-400/60 shadow-[0_0_14px_rgba(52,211,153,0.3)]',
    rose:    'bg-rose-950/90 text-rose-300 border-rose-400/60 shadow-[0_0_14px_rgba(244,63,94,0.3)]',
    amber:   'bg-amber-950/90 text-amber-200 border-amber-400/50 shadow-[0_0_14px_rgba(251,191,36,0.3)]',
    cyan:    'bg-cyan-950/90 text-cyan-200 border-cyan-400/50 shadow-[0_0_14px_rgba(56,189,248,0.3)]'
  }[tone] || 'bg-cyan-950/90 text-cyan-200 border-cyan-400/50';

  return (
    <div className={`w-full px-3 py-2 rounded-xl border-2 text-xs sm:text-sm font-900 text-center fade-in-up shrink-0 ${cls}`}>
      {children}
    </div>
  );
}

export const GoldBtn = ({ children, onClick, disabled = false, className = '' }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`btn-gold text-xs sm:text-sm font-900 px-5 py-2 sm:px-6 sm:py-2.5 shadow-lg hover:scale-105 transition cursor-pointer shrink-0 disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
  >
    {children}
  </button>
);

export const GhostBtn = ({ children, onClick, disabled = false, active = false, className = '' }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`font-display font-900 text-xs sm:text-sm px-3.5 py-2 rounded-xl border transition cursor-pointer shrink-0 disabled:opacity-40 disabled:cursor-not-allowed ${
      active
        ? 'bg-cyan-400 text-slate-950 border-cyan-200 shadow-[0_0_14px_rgba(56,189,248,0.6)]'
        : 'bg-purple-900/80 hover:bg-purple-800 border-purple-400/50 text-purple-100'
    } ${className}`}
  >
    {children}
  </button>
);

/**
 * Stepper: Accessible slider with - / + buttons and text readout
 */
export function Stepper({
  value,
  min = -5,
  max = 5,
  step = 1,
  onChange,
  label = 'Value',
  format = (v) => fmtNum(v),
  disabled = false,
  className = ''
}) {
  const dec = () => {
    if (disabled) return;
    const next = Math.max(min, Math.round((value - step) * 100) / 100);
    onChange(next);
  };
  const inc = () => {
    if (disabled) return;
    const next = Math.min(max, Math.round((value + step) * 100) / 100);
    onChange(next);
  };

  return (
    <div className={`flex items-center gap-2 sm:gap-3 bg-[#13082b]/90 border border-white/20 px-3.5 py-2 rounded-2xl shadow-md ${className}`}>
      <span className="font-display font-extrabold text-xs sm:text-sm text-slate-200 min-w-[76px] sm:min-w-[90px]">
        {label}: <span className="text-amber-300 font-mono font-bold text-sm sm:text-base">{format(value)}</span>
      </span>

      <button
        onClick={dec}
        disabled={disabled || value <= min}
        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 active:scale-95 text-white font-black text-xl flex items-center justify-center transition disabled:opacity-20 cursor-pointer shadow"
        aria-label={`Decrease ${label}`}
      >
        −
      </button>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1 accent-amber-400 cursor-pointer h-2"
        aria-label={label}
        aria-valuenow={value}
      />

      <button
        onClick={inc}
        disabled={disabled || value >= max}
        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 active:scale-95 text-white font-black text-xl flex items-center justify-center transition disabled:opacity-20 cursor-pointer shadow"
        aria-label={`Increase ${label}`}
      >
        +
      </button>
    </div>
  );
}

/**
 * ValueTable: Semantic HTML table with clean borders and interactive blank support
 */
export function ValueTable({
  xs = [],
  ys = [],
  blanks = [], // array of indices in ys that are blank/interactive
  highlight = [], // array of indices to highlight
  onBlankClick = null,
  compact = false,
  xLabel = 'x',
  yLabel = 'y',
  className = ''
}) {
  return (
    <div className={`overflow-x-auto rounded-xl border border-white/20 bg-black/50 shadow-inner ${className}`}>
      <table className="w-full text-center border-collapse">
        <caption className="sr-only">Table of linear values</caption>
        <thead>
          <tr className="border-b border-white/20 bg-purple-950/70">
            <th scope="row" className={`font-mono font-bold text-amber-300 ${compact ? 'px-2.5 py-1.5 text-xs sm:text-sm' : 'px-3.5 py-2 text-sm sm:text-base'} border-r border-white/20`}>
              {xLabel}
            </th>
            {xs.map((x, idx) => (
              <td
                key={idx}
                className={`font-mono font-bold text-slate-100 border-r border-white/15 last:border-r-0 ${
                  compact ? 'px-2 py-1.5 text-xs sm:text-sm min-w-[36px]' : 'px-3 py-2 text-sm sm:text-base min-w-[44px]'
                } ${highlight.includes(idx) ? 'bg-cyan-500/25 text-cyan-200 font-black' : ''}`}
              >
                {fmtNum(x)}
              </td>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="bg-purple-950/40">
            <th scope="row" className={`font-mono font-bold text-cyan-300 ${compact ? 'px-2.5 py-1.5 text-xs sm:text-sm' : 'px-3.5 py-2 text-sm sm:text-base'} border-r border-white/20`}>
              {yLabel}
            </th>
            {xs.map((_, idx) => {
              const isBlank = blanks.includes(idx);
              const val = ys[idx];
              const isHighlighted = highlight.includes(idx);

              return (
                <td
                  key={idx}
                  className={`font-mono font-bold border-r border-white/15 last:border-r-0 ${
                    compact ? 'px-1.5 py-1.5 text-xs sm:text-sm' : 'px-2.5 py-2 text-sm sm:text-base'
                  } ${isHighlighted ? 'bg-cyan-500/25 text-cyan-200 font-black' : 'text-slate-100'}`}
                >
                  {isBlank ? (
                    onBlankClick ? (
                      <button
                        onClick={() => onBlankClick(idx)}
                        className="min-w-[34px] h-7 px-2.5 rounded-lg bg-rose-500/30 hover:bg-rose-500/50 border border-rose-400 text-rose-200 font-extrabold animate-pulse transition cursor-pointer text-xs sm:text-sm"
                        aria-label={`Fill blank for x = ${xs[idx]}`}
                      >
                        ?
                      </button>
                    ) : (
                      <span className="inline-block min-w-[30px] py-0.5 rounded bg-rose-950 border border-rose-500/50 text-rose-300 font-extrabold text-xs sm:text-sm">
                        ?
                      </span>
                    )
                  ) : val !== undefined && val !== null ? (
                    <span className={val < 0 ? 'text-rose-300 font-extrabold' : 'text-slate-100 font-bold'}>
                      {fmtNum(val)}
                    </span>
                  ) : (
                    '—'
                  )}
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/**
 * GraphBoard: Interactive/Display SVG Cartesian Plane for Tables & Lines
 */
export function GraphBoard({
  window = { xMin: -6, xMax: 6, yMin: -12, yMax: 12 },
  points = [], // array of { x, y, label, state: 'known'|'target'|'student'|'ok'|'error', tag }
  line = null, // { a, b, dashed: bool, color: string }
  targetLine = null, // { a, b, color }
  onPlot = null, // callback({ x, y })
  interactive = false,
  width = 380,
  height = 240,
  showSlopeTriangle = false,
  className = ''
}) {
  const svgRef = useRef(null);

  const { xMin, xMax, yMin, yMax } = window;
  const xSpan = xMax - xMin || 1;
  const ySpan = yMax - yMin || 1;

  // ViewBox coordinates with ample padding for 2-digit/negative y labels and bottom x labels
  const vbPadLeft = 36;
  const vbPadRight = 24;
  const vbPadTop = 18;
  const vbPadBottom = 26;
  const vbW = 420;
  const vbH = 270;
  const plotW = vbW - vbPadLeft - vbPadRight;
  const plotH = vbH - vbPadTop - vbPadBottom;

  const toSvgX = (x) => vbPadLeft + ((x - xMin) / xSpan) * plotW;
  const toSvgY = (y) => vbPadTop + plotH - ((y - yMin) / ySpan) * plotH;

  const toMathX = (svgX) => {
    const norm = (svgX - vbPadLeft) / plotW;
    return Math.round(xMin + norm * xSpan);
  };
  const toMathY = (svgY) => {
    const norm = (vbPadTop + plotH - svgY) / plotH;
    return Math.round(yMin + norm * ySpan);
  };

  const handlePointerUp = (e) => {
    if (!interactive || !onPlot || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const ctm = svgRef.current.getScreenCTM();
    if (!ctm) return;
    const pt = svgRef.current.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const loc = pt.matrixTransform(ctm.inverse());
    const mathX = toMathX(loc.x);
    const mathY = toMathY(loc.y);
    if (mathX >= xMin && mathX <= xMax && mathY >= yMin && mathY <= yMax) {
      onPlot({ x: mathX, y: mathY });
    }
  };

  // Generate grid lines
  const xTicks = [];
  const xStep = xSpan > 15 ? 5 : xSpan > 8 ? 2 : 1;
  for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
    xTicks.push(x);
  }

  const yTicks = [];
  const yStep = ySpan > 25 ? 5 : ySpan > 14 ? 2 : 1;
  for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
    yTicks.push(y);
  }

  // Points for drawing a line clipped to the mathematical grid boundaries
  const calcLinePts = (l) => {
    if (!l) return null;
    const x1 = xMin;
    const y1 = l.a * x1 + l.b;
    const x2 = xMax;
    const y2 = l.a * x2 + l.b;
    return {
      x1: toSvgX(x1),
      y1: toSvgY(y1),
      x2: toSvgX(x2),
      y2: toSvgY(y2)
    };
  };

  const lineCoords = calcLinePts(line);
  const targetLineCoords = calcLinePts(targetLine);

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${vbW} ${vbH}`}
        className={`w-full max-h-full rounded-2xl bg-[#09041a]/90 border border-purple-400/30 shadow-inner ${
          interactive ? 'cursor-crosshair' : ''
        }`}
        style={{ touchAction: 'pan-y' }}
        onPointerUp={handlePointerUp}
      >
        <defs>
          <clipPath id="graphPlotClip">
            <rect x={vbPadLeft} y={vbPadTop} width={plotW} height={plotH} rx="2" />
          </clipPath>
          <radialGradient id="dotGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Clipped Plot Content: Grid lines & Lines */}
        <g clipPath="url(#graphPlotClip)">
          {/* Grid lines */}
          {xTicks.map((x) => (
            <line
              key={`x-${x}`}
              x1={toSvgX(x)}
              y1={vbPadTop}
              x2={toSvgX(x)}
              y2={vbPadTop + plotH}
              stroke={x === 0 ? '#94a3b8' : 'rgba(255,255,255,0.09)'}
              strokeWidth={x === 0 ? 1.5 : 1}
              strokeDasharray={x === 0 ? '' : '3,3'}
            />
          ))}

          {yTicks.map((y) => (
            <line
              key={`y-${y}`}
              x1={vbPadLeft}
              y1={toSvgY(y)}
              x2={vbPadLeft + plotW}
              y2={toSvgY(y)}
              stroke={y === 0 ? '#94a3b8' : 'rgba(255,255,255,0.09)'}
              strokeWidth={y === 0 ? 1.5 : 1}
              strokeDasharray={y === 0 ? '' : '3,3'}
            />
          ))}

          {/* Target Line (Dashed Orange Line) */}
          {targetLineCoords && (
            <line
              x1={targetLineCoords.x1}
              y1={targetLineCoords.y1}
              x2={targetLineCoords.x2}
              y2={targetLineCoords.y2}
              stroke="#fb923c"
              strokeWidth="2.5"
              strokeDasharray="6,4"
              opacity="0.85"
            />
          )}

          {/* Active Student Line */}
          {lineCoords && (
            <line
              x1={lineCoords.x1}
              y1={lineCoords.y1}
              x2={lineCoords.x2}
              y2={lineCoords.y2}
              stroke={line.color || '#38bdf8'}
              strokeWidth={line.dashed ? '2.5' : '3.5'}
              strokeDasharray={line.dashed ? '5,5' : ''}
              strokeLinecap="round"
            />
          )}

          {/* Slope Triangle */}
          {showSlopeTriangle && line && (
            <g opacity="0.95">
              <line
                x1={toSvgX(0)}
                y1={toSvgY(line.b)}
                x2={toSvgX(1)}
                y2={toSvgY(line.b)}
                stroke="#facc15"
                strokeWidth="2"
                strokeDasharray="4,2"
              />
              <line
                x1={toSvgX(1)}
                y1={toSvgY(line.b)}
                x2={toSvgX(1)}
                y2={toSvgY(line.b + line.a)}
                stroke="#4ade80"
                strokeWidth="2.5"
              />
              <text
                x={toSvgX(0.5)}
                y={toSvgY(line.b) + (line.a >= 0 ? 15 : -8)}
                fill="#facc15"
                fontSize="12"
                textAnchor="middle"
                fontWeight="900"
                fontFamily="monospace"
              >
                +1
              </text>
              <text
                x={toSvgX(1) + 9}
                y={toSvgY(line.b + line.a / 2) + 4}
                fill="#4ade80"
                fontSize="12"
                fontWeight="900"
                fontFamily="monospace"
              >
                {line.a >= 0 ? `+${line.a}` : `${line.a}`}
              </text>
            </g>
          )}
        </g>

        {/* Axes Outside/Over Clip */}
        {yMin <= 0 && yMax >= 0 && (
          <line
            x1={vbPadLeft}
            y1={toSvgY(0)}
            x2={vbPadLeft + plotW}
            y2={toSvgY(0)}
            stroke="#94a3b8"
            strokeWidth="1.5"
          />
        )}
        {xMin <= 0 && xMax >= 0 && (
          <line
            x1={toSvgX(0)}
            y1={vbPadTop}
            x2={toSvgX(0)}
            y2={vbPadTop + plotH}
            stroke="#94a3b8"
            strokeWidth="1.5"
          />
        )}

        {/* Axis Labels & Ticks */}
        {xTicks.map((x) => {
          if (x === 0 && yMin <= 0 && yMax >= 0) return null;
          const labelY = Math.min(vbPadTop + plotH + 16, Math.max(vbPadTop + 14, toSvgY(0) + 16));
          return (
            <text
              key={`tx-${x}`}
              x={toSvgX(x)}
              y={labelY}
              textAnchor="middle"
              fontSize="12"
              fill="#e2e8f0"
              fontFamily="monospace"
              fontWeight="900"
            >
              {fmtNum(x)}
            </text>
          );
        })}

        {yTicks.map((y) => {
          if (y === 0 && xMin <= 0 && xMax >= 0) return null;
          const labelX = Math.max(10, Math.min(vbPadLeft + plotW - 6, toSvgX(0) - 8));
          return (
            <text
              key={`ty-${y}`}
              x={labelX}
              y={toSvgY(y) + 4.5}
              textAnchor="end"
              fontSize="12"
              fill="#e2e8f0"
              fontFamily="monospace"
              fontWeight="900"
            >
              {fmtNum(y)}
            </text>
          );
        })}

        {/* Axis Names */}
        <text
          x={vbPadLeft + plotW + 12}
          y={Math.min(vbPadTop + plotH, Math.max(vbPadTop + 10, toSvgY(0) + 4))}
          fontSize="15"
          fontWeight="900"
          fill="#facc15"
          fontFamily="Nunito, sans-serif"
        >
          x
        </text>
        <text
          x={Math.max(vbPadLeft, toSvgX(0) + 6)}
          y={vbPadTop - 4}
          fontSize="15"
          fontWeight="900"
          fill="#facc15"
          fontFamily="Nunito, sans-serif"
        >
          y
        </text>

        {/* Plotted Points & Target Reticles */}
        {points.map((pt, idx) => {
          const cx = toSvgX(pt.x);
          const cy = toSvgY(pt.y);
          const isTarget = pt.state === 'target';
          const isOk = pt.state === 'ok';
          const isStudent = pt.state === 'student';
          const isError = pt.state === 'error';

          // Smart label placement so labels don't get clipped near edges
          const flipX = cx > vbW - 75;
          const flipY = cy < vbPadTop + 25;
          const labelOffsetX = flipX ? -54 : 10;
          const labelOffsetY = flipY ? 16 : -10;

          return (
            <g key={idx} className="transition-all duration-200">
              {/* TARGET RETICLE (when point is a target waiting to be matched) */}
              {isTarget && (
                <g>
                  {/* Subtle target radar pulse background */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r="12"
                    fill="rgba(251,146,60,0.12)"
                    stroke="none"
                  />
                  {/* Outer amber dashed ring - NO animate-spin, completely fixed to exact (cx, cy)! */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r="8.5"
                    fill="rgba(251,146,60,0.2)"
                    stroke="#fb923c"
                    strokeWidth="2"
                    strokeDasharray="4,3"
                  />
                  {/* Crosshair ticks */}
                  <line x1={cx - 12} y1={cy} x2={cx - 7} y2={cy} stroke="#fb923c" strokeWidth="1.5" />
                  <line x1={cx + 7} y1={cy} x2={cx + 12} y2={cy} stroke="#fb923c" strokeWidth="1.5" />
                  <line x1={cx} y1={cy - 12} x2={cx} y2={cy - 7} stroke="#fb923c" strokeWidth="1.5" />
                  <line x1={cx} y1={cy + 7} x2={cx} y2={cy + 12} stroke="#fb923c" strokeWidth="1.5" />
                  {/* Center reticle dot */}
                  <circle cx={cx} cy={cy} r="2.5" fill="#fb923c" />
                </g>
              )}

              {/* SUCCESS HIT POINT */}
              {isOk && (
                <g>
                  <circle
                    cx={cx}
                    cy={cy}
                    r="11"
                    fill="rgba(34,197,94,0.25)"
                    stroke="#4ade80"
                    strokeWidth="2"
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r="5.5"
                    fill="#22c55e"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={cx}
                    y={cy + 3.5}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="8.5"
                    fontWeight="900"
                  >
                    ✓
                  </text>
                </g>
              )}

              {/* STUDENT ACTIVE POINT ON LINE */}
              {isStudent && (
                <g>
                  <circle
                    cx={cx}
                    cy={cy}
                    r="8"
                    fill="rgba(56,189,248,0.2)"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r="4.5"
                    fill="#38bdf8"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                </g>
              )}

              {/* STANDARD POINT / ERROR */}
              {!isTarget && !isOk && !isStudent && (
                <circle
                  cx={cx}
                  cy={cy}
                  r="5"
                  fill={isError ? '#f43f5e' : '#fde047'}
                  stroke={isError ? '#f43f5e' : '#facc15'}
                  strokeWidth="2"
                />
              )}

              {/* Coordinate label tag pill */}
              <g transform={`translate(${cx + labelOffsetX}, ${cy + labelOffsetY})`}>
                <rect
                  x="-3"
                  y="-13"
                  width="54"
                  height="18"
                  rx="6"
                  fill="#0b061eed"
                  stroke={isOk ? '#4ade80' : isTarget ? '#fb923c' : isStudent ? '#38bdf8' : '#facc15'}
                  strokeWidth="1.5"
                />
                <text
                  x="24"
                  y="0"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="900"
                >
                  {pt.label || `(${fmtNum(pt.x)},${fmtNum(pt.y)})`}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Chip: Selectable option button for questions and simulations
 */
export function Chip({
  children,
  tone = 'purple',
  selected = false,
  locked = false,
  onClick = null,
  disabled = false,
  className = ''
}) {
  const tones = {
    purple: selected
      ? 'border-cyan-300 bg-cyan-600/40 text-cyan-100 shadow-[0_0_12px_rgba(56,189,248,0.5)]'
      : 'border-purple-400/40 bg-purple-950/70 hover:bg-purple-900/80 text-purple-200',
    emerald: 'border-emerald-400 bg-emerald-950/80 text-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.4)]',
    rose: 'border-rose-400 bg-rose-950/80 text-rose-200',
    amber: 'border-amber-400 bg-amber-950/80 text-amber-200'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || locked}
      className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl border-2 font-display font-semibold text-xs sm:text-sm transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
        locked ? tones.emerald : tones[tone] || tones.purple
      } ${className}`}
    >
      {children}
    </button>
  );
}
