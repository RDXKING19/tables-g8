import React from 'react';
import { WORLDS, isWorldUnlocked } from '../../config/worlds.config.js';
import { StarRating } from './StarRating.jsx';

export function KingdomMap({
  worldResults,
  results,
  onSelectWorld,
  onSelectDistrict
}) {
  const activeResults = worldResults || results || Array(10).fill(null);
  const handleSelect = onSelectWorld || onSelectDistrict || (() => {});

  return (
    <div className="w-full flex flex-col items-center">
      {/* 10 Worlds Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3 w-full p-1">
        {WORLDS.map((w, idx) => {
          const unlocked = isWorldUnlocked(idx, activeResults);
          const stars = activeResults[idx] || 0;
          const hasPlayed = activeResults[idx] != null;

          return (
            <div
              key={w.id}
              onClick={() => unlocked && handleSelect(idx)}
              style={{
                borderColor: unlocked ? `${w.accent}80` : 'rgba(255,255,255,0.1)'
              }}
              className={`p-2.5 sm:p-3 rounded-2xl border-2 flex flex-col items-center justify-between text-center transition-all duration-300 min-h-[130px] sm:min-h-[145px] ${
                unlocked
                  ? 'bg-[#14082c]/95 hover:scale-105 cursor-pointer shadow-xl'
                  : 'bg-[#100724]/40 opacity-50 cursor-not-allowed'
              }`}
            >
              <div className="w-full flex items-center justify-between text-[11px] font-black text-slate-300">
                <span className="bg-white/10 px-1.5 py-0.5 rounded">W{idx + 1}</span>
                <span style={{ color: w.accent }} className="font-bold">
                  {unlocked ? (hasPlayed ? `${stars}★` : 'OPEN') : 'LOCK'}
                </span>
              </div>

              <span className="text-3xl sm:text-4xl my-1 drop-shadow-md">
                {unlocked ? w.emoji : '🔒'}
              </span>

              <div className="w-full">
                <span className="font-display font-bold text-white text-xs leading-tight line-clamp-1 block">
                  {w.name}
                </span>
                <span className="text-[10px] text-slate-400 block line-clamp-1 mt-0.5">
                  {w.boss.name}
                </span>
              </div>

              {/* Star Rating Indicator */}
              <div className="mt-1">
                {unlocked ? (
                  hasPlayed ? (
                    <StarRating stars={stars} size="sm" />
                  ) : (
                    <span className="text-[10px] text-emerald-400 font-extrabold uppercase">
                      Ready!
                    </span>
                  )
                ) : (
                  <span className="text-[10px] text-slate-500 font-bold">1★ in W{idx}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
