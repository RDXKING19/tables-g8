import { say, ask, cheer, emphasize, think, instruct, celebrate } from './audio.js';
import { STORY_PANELS } from '../data/storyContent.js';
import { WORLDS } from '../config/worlds.config.js';

/* ---------------------------------------------------- number & symbol to words */
const ONES = [
  '', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
  'seventeen', 'eighteen', 'nineteen'
];

const TENS = [
  '', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'
];

export function numberToWords(n) {
  const num = parseInt(n, 10);
  if (isNaN(num)) return n;
  if (num === 0) return 'zero';
  if (num < 0) return 'negative ' + numberToWords(Math.abs(num));

  if (num < 20) return ONES[num];
  if (num < 100) {
    const rem = num % 10;
    return TENS[Math.floor(num / 10)] + (rem ? '-' + ONES[rem] : '');
  }
  if (num < 1000) {
    const rem = num % 100;
    return ONES[Math.floor(num / 100)] + ' hundred' + (rem ? ' ' + numberToWords(rem) : '');
  }
  return String(num);
}

/**
 * Transforms on-screen mathematical notation into natural spoken words.
 */
export function speak(text) {
  if (!text) return '';
  let s = String(text);

  // Terminology & Roman numerals first (before hyphen/number conversions)
  s = s.replace(/y-intercept/gi, 'y intercept');
  s = s.replace(/x-axis/gi, 'x axis');
  s = s.replace(/y-axis/gi, 'y axis');
  s = s.replace(/Quadrant\s+IV\b/g, 'Quadrant four');
  s = s.replace(/Quadrant\s+III\b/g, 'Quadrant three');
  s = s.replace(/Quadrant\s+II\b/g, 'Quadrant two');
  s = s.replace(/Quadrant\s+I\b/g, 'Quadrant one');

  // Coordinates (x, y) — specific numbers first, then generic (x, y)
  s = s.replace(/\(([−-]?\d+),\s*([−-]?\d+)\)/g, (_, x, y) => {
    const cleanX = x.replace('−', '-');
    const cleanY = y.replace('−', '-');
    return `${numberToWords(cleanX)}, ${numberToWords(cleanY)}`;
  });
  s = s.replace(/\(x,\s*y\)/g, 'x, y');

  // Fractions & unary minus vs binary minus
  s = s.replace(/−½/g, 'negative one half');
  s = s.replace(/½/g, 'one half');
  s = s.replace(/−(\d+)(?=[a-zA-Z])/g, (_, d) => `negative ${numberToWords(d)} `);
  s = s.replace(/−(\d+)/g, (_, d) => `negative ${numberToWords(d)}`);
  s = s.replace(/−([a-zA-Z])/g, 'negative $1');
  s = s.replace(/\s+−\s+/g, ' minus ');
  s = s.replace(/(^|[\s(=,])-(\d+)(?=[a-zA-Z])/g, (_, pre, d) => `${pre}negative ${numberToWords(d)} `);
  s = s.replace(/(^|[\s(=,])-(\d+)/g, (_, pre, d) => `${pre}negative ${numberToWords(d)}`);

  // Separate coefficient from variable so TTS never says "threex"
  s = s.replace(/(\d)([a-zA-Z])\b/g, '$1 $2');
  s = s.replace(/\bax\b/g, 'a x');
  s = s.replace(/([+\-−=]\s*)by\b/g, '$1b y');

  // Operations & arrows
  s = s.replace(/→/g, ' gives ');
  s = s.replace(/×/g, ' times ');
  s = s.replace(/÷/g, ' divided by ');
  s = s.replace(/\+/g, ' plus ');
  s = s.replace(/=/g, ' equals ');

  // Money
  s = s.replace(/\$(\d+)/g, (_, amt) => `${numberToWords(amt)} dollars`);

  // Units
  s = s.replace(/\b1\s*km\b/g, 'one kilometre');
  s = s.replace(/\b(\d+)\s*km\b/g, (_, d) => `${numberToWords(d)} kilometres`);
  s = s.replace(/\b1\s*GB\b/g, 'one gigabyte');
  s = s.replace(/\b(\d+)\s*GB\b/g, (_, d) => `${numberToWords(d)} gigabytes`);
  s = s.replace(/\b1\s*kL\b/g, 'one kilolitre');
  s = s.replace(/\b(\d+)\s*kL\b/g, (_, d) => `${numberToWords(d)} kilolitres`);

  // Collapse extra whitespace introduced by operator padding
  return s.replace(/\s{2,}/g, ' ').trim();
}

/* ------------------------------------------------------------ 01 · WONDER */
export function wonderNarration() {
  return [
    say(
      'On their first day at Linear Labs, Priya and Jun Hao receive a ride app price sheet with missing rows. A customer needs the fare for nine kilometres! With no meter running, how can a few numbers in a table tell us all the others?'
    ),
    ask(
      'What if a few numbers in a table could tell you every other number?'
    )
  ];
}

/* ------------------------------------------------------------- 02 · STORY (4 Slides) */
export function storyNarration(panelIdx) {
  const p = STORY_PANELS[panelIdx];
  if (!p) return [];
  return [
    say(speak(p.text)),
    emphasize(speak(p.highlight))
  ];
}

/* ---------------------------------------------------------- 03 · SIMULATE (3 Sections) */
const SIM_INTROS = [
  instruct(
    'Welcome to Section A! Adjust rate a and base fee b. Notice how changing the rate tilts the line while base fee sets the starting point.'
  ),
  instruct(
    'Welcome to Section B! Calibrate delivery contracts by tuning rate and base fee until your line passes through all client target stops.'
  ),
  instruct(
    'Welcome to Section C! Complete the delivery and reservoir briefs: fill missing table values, plot the line, interpret the gradient, and forecast the total!'
  )
];

export function simStationIntro(stationIdx) {
  const intro = SIM_INTROS[stationIdx];
  return intro ? [intro] : [];
}

/* ---------------------------------------------------------- 04 · PRACTICE */
export function playQuestionNarration(q) {
  if (!q || !q.questionText) return [];
  return [ask(speak(q.questionText))];
}

const PRACTICE_CORRECT = [
  'Spot on! That linear value is correct!',
  'Brilliant calculation! Right on target!',
  'Outstanding deduction! That point lies right on the line!',
  'Excellent analysis!'
];

const PRACTICE_WRONG = [
  'Not quite! Check the rate of change and try again.',
  'Careful with your signs! Remember to multiply first, then add the intercept.',
  'Almost! Look closely at the step size in x.'
];

export function playCorrectNarration(n = 0) {
  return [cheer(PRACTICE_CORRECT[n % PRACTICE_CORRECT.length])];
}

export function playWrongNarration(n = 0) {
  return [instruct(PRACTICE_WRONG[n % PRACTICE_WRONG.length])];
}

export function playHint1Narration(text) {
  return [think(speak(text || 'Identify the rule connecting input x to output y.'))];
}

export function playHint2Narration(text) {
  return [instruct(speak(text || 'Substitute the x value into y = ax + b and evaluate carefully.'))];
}

export function districtCompleteNarration(districtName) {
  return [celebrate(`Fantastic work! You have mastered ${districtName}!`)];
}

export function bossStartNarration(bossName) {
  return [emphasize(`A notorious boss has appeared: ${bossName}! Answer five questions with three lives to outsmart this boss!`)];
}

export function bossWinNarration(bossName) {
  return [celebrate(`Victory! You have defeated ${bossName} and restored order to Linear Labs!`)];
}

/* ------------------------------------------------------------ 05 · REFLECT */
export function reflectNarration() {
  return [
    think(
      'Welcome to the Lab Debrief! Complete the conceptual recap check and explain what gradient and intercept mean to Tally.'
    )
  ];
}

export function reflectCompleteNarration() {
  return [
    celebrate(
      'Outstanding work, Chief Linear Analyst! You have officially mastered Grade 8 Tables of Values and Linear Graphs!'
    )
  ];
}

/* ---------------------------------------------- everything, for the generator */
export function getAllNarration() {
  const all = [
    ...wonderNarration(),
    ...STORY_PANELS.flatMap((_, idx) => storyNarration(idx)),
    ...SIM_INTROS,
    ...PRACTICE_CORRECT.map((t) => cheer(t)),
    ...PRACTICE_WRONG.map((t) => instruct(t)),
    ...playHint1Narration(),
    ...playHint2Narration(),
    ...WORLDS.flatMap((w) => [
      ...districtCompleteNarration(w.name),
      ...bossStartNarration(w.boss.name),
      ...bossWinNarration(w.boss.name)
    ]),
    ...reflectNarration(),
    ...reflectCompleteNarration()
  ];
  const seen = new Set();
  return all.filter((seg) => (seen.has(seg.text) ? false : seen.add(seg.text)));
}
