import React, { useEffect } from 'react';
import { BADGES } from '../../utils/badgeEngine.js';

export function BadgeToast({ badge, onDismiss }) {
  useEffect(() => {
    if (!badge) return;
    const timer = setTimeout(() => {
      onDismiss?.();
    }, 4000);
    return () => clearTimeout(timer);
  }, [badge, onDismiss]);

  if (!badge) return null;

  const badgeInfo = BADGES.find(b => b.id === (typeof badge === 'string' ? badge : badge.id)) || {
    name: 'New Badge Unlocked!',
    emoji: '🎖️',
    description: 'You earned an achievement!'
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-2xl border border-yellow-400/40 bg-purple-950/90 shadow-2xl backdrop-blur-md animate-bounce"
      style={{ top: 'calc(var(--header-h) + 12px)' }}
    >
      <div className="w-12 h-12 rounded-xl bg-yellow-400/20 border border-yellow-400/50 flex items-center justify-center text-2xl shadow-inner">
        {badgeInfo.emoji}
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-yellow-300 uppercase tracking-wider">Badge Unlocked!</span>
        </div>
        <h4 className="text-base font-extrabold text-white font-display leading-tight">{badgeInfo.name}</h4>
        <p className="text-xs text-slate-300">{badgeInfo.description}</p>
      </div>
      <button
        onClick={onDismiss}
        className="ml-2 text-slate-400 hover:text-white text-lg p-1"
        aria-label="Dismiss badge notification"
      >
        ✕
      </button>
    </div>
  );
}
