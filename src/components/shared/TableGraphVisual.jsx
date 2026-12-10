import React from 'react';
import { ValueTable, GraphBoard } from '../simulations/kit.jsx';
import { fmtNum, fmtRule, fmtPoint, MINUS } from '../../utils/tableMath.js';

export function TableGraphVisual({
  type = 'table',
  data = {},
  compact = false,
  className = ''
}) {
  if (!data) return null;

  switch (type) {
    case 'table': {
      const { xs = [], ys = [], blanks = [], highlight = [], rule = null, alt = '' } = data;
      return (
        <div className={`flex flex-col items-center justify-center gap-2 p-2 w-full ${className}`}>
          {rule && (
            <div className="px-4 py-1.5 rounded-full bg-purple-900/80 border border-purple-400/50 text-cyan-200 font-mono font-bold text-sm shadow">
              Rule: <span className="text-amber-300 font-extrabold">{rule}</span>
            </div>
          )}
          <ValueTable
            xs={xs}
            ys={ys}
            blanks={blanks}
            highlight={highlight}
            compact={compact}
            className="max-w-md w-full"
          />
          {alt && <span className="sr-only">{alt}</span>}
        </div>
      );
    }

    case 'graph': {
      const {
        window = { xMin: -6, xMax: 6, yMin: -12, yMax: 12 },
        points = [],
        line = null,
        targetLine = null,
        showSlopeTriangle = false,
        alt = ''
      } = data;
      return (
        <div className={`flex items-center justify-center w-full ${className}`}>
          <GraphBoard
            window={window}
            points={points}
            line={line}
            targetLine={targetLine}
            showSlopeTriangle={showSlopeTriangle}
            width={compact ? 320 : 380}
            height={compact ? 200 : 250}
            className="max-w-md w-full"
          />
          {alt && <span className="sr-only">{alt}</span>}
        </div>
      );
    }

    case 'table-graph': {
      const { table = {}, graph = {}, layout = 'side' } = data;
      const isSide = layout === 'side' && !compact;

      return (
        <div className={`flex ${isSide ? 'flex-row' : 'flex-col'} items-center justify-center gap-3 w-full ${className}`}>
          <div className="flex-1 w-full flex flex-col items-center justify-center">
            {table.rule && (
              <div className="mb-2 px-3 py-1 rounded-full bg-purple-900/80 border border-purple-400/40 text-cyan-200 font-mono font-bold text-xs">
                {table.rule}
              </div>
            )}
            <ValueTable
              xs={table.xs || []}
              ys={table.ys || []}
              blanks={table.blanks || []}
              highlight={table.highlight || []}
              compact={true}
              className="w-full max-w-xs"
            />
          </div>
          <div className="flex-1 w-full flex items-center justify-center">
            <GraphBoard
              window={graph.window || { xMin: -6, xMax: 6, yMin: -12, yMax: 12 }}
              points={graph.points || []}
              line={graph.line || null}
              width={280}
              height={190}
              className="w-full max-w-xs"
            />
          </div>
        </div>
      );
    }

    case 'machine': {
      const { rule = 'y = 2x + 4', input = 3, output = 10, calc = '2 × 3 + 4' } = data;
      return (
        <div className={`flex items-center justify-center gap-2 sm:gap-4 p-3 bg-purple-950/60 border border-purple-400/30 rounded-2xl max-w-lg mx-auto ${className}`}>
          {/* Input Node */}
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-slate-300">Input x</span>
            <div className="w-12 h-12 rounded-xl bg-cyan-950 border-2 border-cyan-400 flex items-center justify-center font-mono font-black text-cyan-200 text-lg shadow-[0_0_12px_rgba(56,189,248,0.4)]">
              {input !== null && input !== undefined ? fmtNum(input) : '?'}
            </div>
          </div>

          {/* Machine Core */}
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-amber-300">⚙️ Rule Machine</span>
            <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-900 to-indigo-900 border-2 border-amber-400/80 text-center shadow-lg">
              <div className="font-mono font-extrabold text-amber-300 text-sm sm:text-base">{rule}</div>
              {calc && <div className="text-[11px] text-slate-300 font-mono mt-0.5">{calc}</div>}
            </div>
          </div>

          {/* Output Node */}
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-slate-300">Output y</span>
            <div className="w-12 h-12 rounded-xl bg-emerald-950 border-2 border-emerald-400 flex items-center justify-center font-mono font-black text-emerald-200 text-lg shadow-[0_0_12px_rgba(52,211,153,0.4)]">
              {output !== null && output !== undefined ? fmtNum(output) : '?'}
            </div>
          </div>
        </div>
      );
    }

    case 'coords': {
      const { points = [], quadrantHighlight = null } = data;
      const window = { xMin: -6, xMax: 6, yMin: -6, yMax: 6 };
      return (
        <div className={`relative flex items-center justify-center w-full ${className}`}>
          <div className="relative max-w-md w-full flex items-center justify-center">
            <GraphBoard
              window={window}
              points={points}
              width={compact ? 300 : 360}
              height={compact ? 220 : 250}
              className="w-full"
            />
            {/* Quadrant labels overlay - placed safely in extreme outer corners to prevent point overlap */}
            <div className="absolute inset-0 pointer-events-none p-2 sm:p-2.5 flex flex-col justify-between select-none">
              <div className="flex justify-between items-start">
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold tracking-tight transition-all ${
                    quadrantHighlight === 'II'
                      ? 'bg-amber-950/90 text-amber-300 border border-amber-400/80 shadow-[0_0_12px_rgba(250,204,21,0.5)]'
                      : 'bg-black/50 text-slate-300/40 border border-white/5'
                  }`}
                >
                  Quad II (−, +)
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold tracking-tight transition-all ${
                    quadrantHighlight === 'I'
                      ? 'bg-amber-950/90 text-amber-300 border border-amber-400/80 shadow-[0_0_12px_rgba(250,204,21,0.5)]'
                      : 'bg-black/50 text-slate-300/40 border border-white/5'
                  }`}
                >
                  Quad I (+, +)
                </span>
              </div>
              <div className="flex justify-between items-end">
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold tracking-tight transition-all ${
                    quadrantHighlight === 'III'
                      ? 'bg-amber-950/90 text-amber-300 border border-amber-400/80 shadow-[0_0_12px_rgba(250,204,21,0.5)]'
                      : 'bg-black/50 text-slate-300/40 border border-white/5'
                  }`}
                >
                  Quad III (−, −)
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold tracking-tight transition-all ${
                    quadrantHighlight === 'IV'
                      ? 'bg-amber-950/90 text-amber-300 border border-amber-400/80 shadow-[0_0_12px_rgba(250,204,21,0.5)]'
                      : 'bg-black/50 text-slate-300/40 border border-white/5'
                  }`}
                >
                  Quad IV (+, −)
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'context': {
      const { ctx = {}, rule = '', table = null, graph = null, sentence = '' } = data;
      return (
        <div className={`flex flex-col items-center gap-2 p-3 rounded-2xl bg-slate-900/80 border border-amber-400/30 max-w-lg mx-auto ${className}`}>
          <div className="flex items-center gap-2 text-amber-300 font-display font-bold text-sm">
            <span className="text-xl">{ctx.emoji || '🚕'}</span>
            <span>{ctx.title || 'Real-World Context'}</span>
          </div>
          {sentence && <p className="text-xs sm:text-sm text-slate-300 text-center font-medium">{sentence}</p>}
          {table && (
            <ValueTable
              xs={table.xs}
              ys={table.ys}
              compact={true}
              xLabel={ctx.xLabel || 'x'}
              yLabel={ctx.yLabel || 'y'}
              className="w-full mt-1"
            />
          )}
          {graph && (
            <GraphBoard
              window={graph.window || { xMin: 0, xMax: 8, yMin: 0, yMax: 30 }}
              points={graph.points || []}
              line={graph.line || null}
              width={compact ? 280 : 340}
              height={170}
              className="w-full mt-1"
            />
          )}
        </div>
      );
    }

    case 'rule-card':
    default: {
      const { rule = '', text = '', sub = '' } = data;
      return (
        <div className={`flex flex-col items-center justify-center p-4 rounded-2xl bg-purple-950/70 border border-purple-400/40 text-center max-w-sm mx-auto shadow-lg ${className}`}>
          {rule && <div className="text-2xl font-mono font-extrabold text-amber-300 tracking-wider mb-1">{rule}</div>}
          {text && <div className="text-sm font-semibold text-cyan-200">{text}</div>}
          {sub && <div className="text-xs text-slate-400 mt-1">{sub}</div>}
        </div>
      );
    }
  }
}
