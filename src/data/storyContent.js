/* =========================================================================
   STORY PHASE CONTENT — TableQuest
   4 Slides total, optimized for complete viewport visibility without scrolling.
   Characters: Priya 👩‍💻, Jun Hao 👨‍💻, Tally the Data Owl 🦉
   Setting: Linear Labs (Rate Lab)
   ========================================================================= */

export const STORY_PANELS = [
  {
    panel: 1,
    id: 'mystery-fare',
    title: 'The Mystery Fare',
    subtitle: 'Client Brief #1 · Ride App Fare Sheet',
    text: "On their first day at Linear Labs, Priya and Jun Hao get a client brief: a ride app's price sheet with most rows missing. It shows 1 km costs $6, 2 km costs $8, 3 km costs $10, and 4 km costs $12. A customer urgently wants the fare for 9 km! How can a few numbers in a table tell us all the others?",
    highlight: 'A table pairs every input with exactly one output.',
    character: 'Priya',
    characterRole: 'Lab Intern',
    characterEmoji: '👩‍💻',
    bubble: 'Ready to fill in the missing rows?',
    image: '/assets/story/story_1.png',
    imageBg: '#1e143c',
    imageEmoji: '🚖',
    type: 'fare-table',
    data: {
      xs: [1, 2, 3, 4, 9],
      ys: [6, 8, 10, 12, '?'],
      targetX: 9,
    }
  },
  {
    panel: 2,
    id: 'rule-machine',
    title: 'The Rule Machine',
    subtitle: 'Connecting Inputs to Outputs',
    text: "Tally rolls out the Rule Machine. Put in a distance x and it calculates a fare y using a rule: y = 2x + 4. Each input and its output form an ordered pair (x, y). Put in x = 3, and out comes y = 10. The pair (3, 10) means '3 km costs $10'. Always write x first, then y!",
    highlight: 'A linear rule turns every input x into an output y.',
    character: 'Tally',
    characterRole: 'Lab Mentor',
    characterEmoji: '🦉',
    bubble: 'Always write the pair with x first, then y!',
    image: '/assets/story/story_2.png',
    imageBg: '#180c3c',
    imageEmoji: '⚙️',
    type: 'rule-machine',
    data: {
      rule: 'y = 2x + 4',
      input: 3,
      calc: '2 × 3 + 4',
      output: 10,
      pair: '(3, 10)'
    }
  },
  {
    panel: 3,
    id: 'table-to-grid',
    title: 'From Table to Grid',
    subtitle: 'Plotting Ordered Pairs',
    text: "Priya turns each pair into a point on the grid: along to x, then up to y. The points (0, 4), (1, 6), (2, 8), and (3, 10) line up in a perfect, straight row! She draws the line right through them and reads the fare for 9 km straight off the graph: $22!",
    highlight: 'Ordered pairs from a linear table always fall on one straight line.',
    character: 'Jun Hao',
    characterRole: 'Lab Intern',
    characterEmoji: '👨‍💻',
    bubble: 'Along first, then up! Never up first!',
    image: '/assets/story/story_3.png',
    imageBg: '#160a36',
    imageEmoji: '📈',
    type: 'points-grid',
    data: {
      points: [
        { x: 0, y: 4 },
        { x: 1, y: 6 },
        { x: 2, y: 8 },
        { x: 3, y: 10 },
        { x: 9, y: 22, target: true }
      ],
      rule: 'y = 2x + 4'
    }
  },
  {
    panel: 4,
    id: 'gradient-and-intercept',
    title: 'Gradient & Starting Rate',
    subtitle: 'The Power of y = ax + b',
    text: "Look at the table: every time x goes up by 1, y goes up by 2. That steady step is the gradient: vertical change ÷ horizontal change = 2 ÷ 1 = 2. When x = 0, y is already 4: that is the y-intercept! Together, they write y = ax + b, where a is gradient and b is y-intercept. A draining tank, y = −3x + 9, has a negative gradient: y drops by 3 each step!",
    highlight: 'In y = ax + b, a is the gradient and b is the y-intercept.',
    character: 'Tally',
    characterRole: 'Lab Mentor',
    characterEmoji: '🦉',
    bubble: 'Gradient is the rate of change. Intercept is the start!',
    image: '/assets/story/story_4.png',
    imageBg: '#1f1048',
    imageEmoji: '⛰️',
    type: 'gradient-slope',
    data: {
      a: 2,
      b: 4,
      rule: 'y = 2x + 4',
      negRule: 'y = −3x + 9'
    }
  }
];
