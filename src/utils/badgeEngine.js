export const BADGES_MAP = {
  first_correct: {
    id: 'first_correct',
    name: 'First Rule Cracked 📊',
    description: 'Calculated your first linear value correctly!',
    icon: '📊',
    emoji: '📊'
  },
  streak_5: {
    id: 'streak_5',
    name: 'Rate Runner 🔥',
    description: 'Achieved a streak of 5 correct answers in a row!',
    icon: '🔥',
    emoji: '🔥'
  },
  streak_10: {
    id: 'streak_10',
    name: 'Linear Legend ⚡',
    description: 'Achieved an amazing streak of 10 correct answers in a row!',
    icon: '⚡',
    emoji: '⚡'
  },
  sim_all: {
    id: 'sim_all',
    name: 'Rate Lab Certified 🧮',
    description: 'Completed all 3 Simulation Sections in the Rate Lab!',
    icon: '🧮',
    emoji: '🧮'
  },
  world_3star: {
    id: 'world_3star',
    name: 'Perfect Plot ⭐⭐⭐',
    description: 'Earned 3 Stars in any Practice World!',
    icon: '⭐⭐⭐',
    emoji: '⭐'
  },
  boss_won: {
    id: 'boss_won',
    name: 'Boss Buster 🏆',
    description: 'Outsmarted a Boss in a Boss Battle!',
    icon: '🏆',
    emoji: '🏆'
  },
  answered_20: {
    id: 'answered_20',
    name: 'Master of Values 📈',
    description: 'Answered 20 or more questions in Practice Mode!',
    icon: '📈',
    emoji: '📈'
  },
  journey_complete: {
    id: 'journey_complete',
    name: 'Chief Linear Analyst 🎖️',
    description: 'Completed the full 5-phase learning journey!',
    icon: '🎖️',
    emoji: '🎖️'
  }
};

export const BADGES = Object.values(BADGES_MAP);

/**
 * Evaluates current state and returns an array of newly unlocked badge objects.
 */
export function checkBadges(state) {
  const currentBadges = new Set(state.badges || []);
  const newlyUnlocked = [];

  const trigger = (badgeId) => {
    if (!currentBadges.has(badgeId) && BADGES_MAP[badgeId]) {
      newlyUnlocked.push(BADGES_MAP[badgeId]);
      currentBadges.add(badgeId);
    }
  };

  // 1. First correct
  if ((state.totalCorrect || 0) >= 1) trigger('first_correct');

  // 2. Streaks
  if ((state.streak || 0) >= 5 || (state.bestStreak || 0) >= 5) trigger('streak_5');
  if ((state.streak || 0) >= 10 || (state.bestStreak || 0) >= 10) trigger('streak_10');

  // 3. All Simulation sections complete (3 sections A, B, C)
  if (Array.isArray(state.simCompleted) && state.simCompleted.length >= 3 && state.simCompleted.every(Boolean)) {
    trigger('sim_all');
  }

  // 4. Any world 3 stars
  if (Array.isArray(state.worldResults) && state.worldResults.some(r => r === 3)) {
    trigger('world_3star');
  }

  // 5. Boss won
  if (state.bossesDefeated && state.bossesDefeated > 0) {
    trigger('boss_won');
  }

  // 6. Answered 20+
  if ((state.totalAnswered || 0) >= 20) {
    trigger('answered_20');
  }

  // 7. Journey complete
  if (state.journeyComplete) {
    trigger('journey_complete');
  }

  return newlyUnlocked;
}
