export const WORLDS = [
  {
    id: 0,
    name: 'Coordinate Corner',
    emoji: '📍',
    accent: '#f472b6',
    conceptFocus: 'coordinates-quadrants',
    description: 'Read and plot ordered pairs; name quadrants.',
    boss: { name: 'The Axis Mixer', emoji: '🔀', reward: 'Order Keeper' }
  },
  {
    id: 1,
    name: 'Machine Row',
    emoji: '⚙️',
    accent: '#fb923c',
    conceptFocus: 'input-output-machine',
    description: 'Put one input through a rule y = ax + b and read the output.',
    boss: { name: 'Glitch-O-Matic', emoji: '🤖', reward: 'Machine Master' }
  },
  {
    id: 2,
    name: 'Fill-It-In Alley',
    emoji: '🧮',
    accent: '#fbbf24',
    conceptFocus: 'complete-table-basic',
    description: 'Complete tables of values for y = ax + b (positive inputs).',
    boss: { name: 'The Blank Gremlin', emoji: '👾', reward: 'Table Filler' }
  },
  {
    id: 3,
    name: 'Negative Numbers Lane',
    emoji: '➖',
    accent: '#4ade80',
    conceptFocus: 'complete-table-negatives',
    description: 'Tables with negative inputs, gradients or intercepts.',
    boss: { name: 'The Sign Flipper', emoji: '🙃', reward: 'Sign Sentinel' }
  },
  {
    id: 4,
    name: 'Rearrange Row',
    emoji: '🔄',
    accent: '#38bdf8',
    conceptFocus: 'table-from-ax-by-k',
    description: 'Complete tables for ax + by = k by finding y first.',
    boss: { name: 'The Rearranger', emoji: '🌀', reward: 'Subject Switcher' }
  },
  {
    id: 5,
    name: 'Plot Plaza',
    emoji: '📈',
    accent: '#818cf8',
    conceptFocus: 'plot-and-read-graph',
    description: 'Plot table points, spot points on the line, read values from a graph.',
    boss: { name: 'The Misplotter', emoji: '📌', reward: 'Plot Pro' }
  },
  {
    id: 6,
    name: 'Pattern Pier',
    emoji: '🔍',
    accent: '#c084fc',
    conceptFocus: 'table-patterns',
    description: 'Is the table linear? Use constant change to find missing entries.',
    boss: { name: 'The Curve Faker', emoji: '🎢', reward: 'Pattern Spotter' }
  },
  {
    id: 7,
    name: 'Gradient Summit',
    emoji: '⛰️',
    accent: '#22d3ee',
    conceptFocus: 'gradient-intercept-rule',
    description: 'Find gradient and y-intercept from tables and graphs; write y = ax + b.',
    boss: { name: 'The Gradient Reverser', emoji: '↕️', reward: 'Gradient Guru' }
  },
  {
    id: 8,
    name: 'Real-World Rates',
    emoji: '🚕',
    accent: '#facc15',
    conceptFocus: 'real-world-linear',
    description: 'Fares, plans, tanks: meaning of gradient and intercept, readings, plan comparison.',
    boss: { name: 'The Fine-Print Phantom', emoji: '📜', reward: 'Rate Reader' }
  },
  {
    id: 9,
    name: 'Grand Graph Finale',
    emoji: '🏆',
    accent: '#f43f5e',
    conceptFocus: 'mixed-review',
    description: 'Hardest boss; mixes every question type from worlds 0–8.',
    boss: { name: 'The Grand Grapher', emoji: '🎩', reward: 'Master of the Table' }
  }
];

// Single place for the unlock rule (PRD §14(e)); KingdomMap imports this.
export const isWorldUnlocked = (idx, worldResults) =>
  idx === 0 || (worldResults[idx - 1] != null && worldResults[idx - 1] > 0);
