/* =========================================================================
   TABLE MATH & LINEAR FUNCTIONS UTILITY
   The single source of truth for TableQuest algebra and linear relationships.
   Syllabus: Singapore MOE Lower Secondary Mathematics (Grade 8 / Sec 2)
   Conventions: y = ax + b (gradient a, y-intercept b). No "slope" or "mx + c".
   ========================================================================= */

export const MINUS = '−'; // Unicode true minus sign (U+2212)
export const isWhole = (n) => Number.isInteger(n);

/* ---------- Typography & formatting contracts ---------- */
export const fmtNum = (n) => {
  if (n === 0) return '0';
  return n < 0 ? `${MINUS}${Math.abs(n)}` : String(n);
};

export const fmtCoef = (a) => {
  if (a === 1) return '';
  if (a === -1) return MINUS;
  if (a === 0.5) return '½';
  if (a === -0.5) return `${MINUS}½`;
  return fmtNum(a);
};

export const fmtRule = (a, b) => {
  const coefStr = fmtCoef(a);
  if (b === 0) return `y = ${coefStr}x`;
  const op = b > 0 ? '+' : MINUS;
  return `y = ${coefStr}x ${op} ${Math.abs(b)}`;
};

export const fmtPoint = (x, y) => `(${fmtNum(x)}, ${fmtNum(y)})`;

export const fmtGradient = (a) => {
  if (a === 0.5) return '½';
  if (a === -0.5) return `${MINUS}½`;
  return fmtNum(a);
};

/* ---------- Core Mathematics ---------- */
export const yAt = (a, b, x) => Math.round((a * x + b) * 1000) / 1000;

export const makeTable = (a, b, xs) => ({
  xs: [...xs],
  ys: xs.map((x) => yAt(a, b, x)),
});

export function gradientOf(xs, ys) {
  if (!xs || xs.length < 2 || !ys || ys.length !== xs.length) return null;
  const dx0 = xs[1] - xs[0];
  if (dx0 === 0) return null;
  const g = (ys[1] - ys[0]) / dx0;
  for (let i = 1; i < xs.length - 1; i++) {
    const dx = xs[i + 1] - xs[i];
    if (dx === 0) return null;
    const diff = (ys[i + 1] - ys[i]) / dx;
    if (Math.abs(diff - g) > 1e-6) return null;
  }
  return g;
}

export const isLinearTable = (xs, ys) => gradientOf(xs, ys) !== null;

export const interceptOf = (a, xs, ys) => {
  if (!xs.length || !ys.length) return 0;
  return Math.round((ys[0] - a * xs[0]) * 1000) / 1000;
};

export const quadrantOf = (x, y) => {
  if (x === 0 || y === 0) return null;
  if (x > 0 && y > 0) return 'I';
  if (x < 0 && y > 0) return 'II';
  if (x < 0 && y < 0) return 'III';
  return 'IV';
};

export const lineThrough = ([x1, y1], [x2, y2]) => {
  if (x1 === x2) throw new Error('Vertical line has undefined gradient in y = ax + b');
  const a = (y2 - y1) / (x2 - x1);
  const b = y1 - a * x1;
  return { a, b };
};

/* ---------- Curated Pools (PRD & TRD §6.4) ---------- */
export const X_LISTS = {
  basic: [
    [0, 1, 2, 3, 4],
    [1, 2, 3, 4, 5],
    [0, 1, 2, 3],
    [1, 2, 3, 4],
    [2, 3, 4, 5, 6],
  ],
  negatives: [
    [-2, -1, 0, 1, 2],
    [-3, -2, -1, 0, 1],
    [-4, -3, -2, -1, 0],
    [-3, -2, -1, 0, 1, 2],
  ],
  stepTwo: [
    [0, 2, 4, 6],
    [-4, -2, 0, 2, 4],
    [0, 2, 4, 6, 8],
    [-2, 0, 2, 4],
  ],
  stepFive: [
    [0, 5, 10, 15],
    [0, 10, 20, 30],
  ],
};

export const A_INT = [1, 2, 3, 4, 5, -1, -2, -3, -4, -5];
export const A_HALF = [0.5, -0.5]; // Worlds 7 and 9 only
export const B_POOL = Array.from({ length: 22 }, (_, i) => i - 9); // −9 … 12
export const WINDOW = { xMin: -6, xMax: 6, yMin: -12, yMax: 12 };

export const inWindow = (x, y, w = WINDOW) =>
  x >= w.xMin && x <= w.xMax && y >= w.yMin && y <= w.yMax;

/* ---------- Real-World Contexts (PRD §8) ---------- */
export const CONTEXTS = {
  taxi: {
    id: 'taxi',
    sign: 1,
    title: 'City Cab Fare',
    emoji: '🚕',
    xUnit: 'km',
    xLabel: 'Distance',
    yUnit: '$',
    yLabel: 'Fare',
    aPool: [1, 2, 3],
    bPool: [3, 4, 5, 6],
    xDomain: [0, 1, 2, 3, 4, 5, 6],
    sentence: (a, b) => `A taxi charges a base fare of $${b} plus $${a} for each kilometre travelled.`,
    gradientMeaning: (a) => `$${a} charge for each extra kilometre`,
    interceptMeaning: (b) => `Base pickup charge of $${b} before travelling any distance`,
  },
  phone: {
    id: 'phone',
    sign: 1,
    title: 'Mobile Data Plan',
    emoji: '📱',
    xUnit: 'GB',
    xLabel: 'Data used',
    yUnit: '$',
    yLabel: 'Monthly bill',
    aPool: [2, 3, 4, 5],
    bPool: [8, 10, 12, 15],
    xDomain: [0, 1, 2, 3, 4, 5],
    sentence: (a, b) => `A mobile plan charges a fixed line fee of $${b} plus $${a} for each gigabyte of data used.`,
    gradientMeaning: (a) => `$${a} per gigabyte of extra data`,
    interceptMeaning: (b) => `Fixed monthly access fee of $${b}`,
  },
  plant: {
    id: 'plant',
    sign: 1,
    title: 'Bamboo Plant Growth',
    emoji: '🎋',
    xUnit: 'weeks',
    xLabel: 'Time',
    yUnit: 'cm',
    yLabel: 'Height',
    aPool: [2, 3, 4],
    bPool: [5, 8, 10],
    xDomain: [0, 1, 2, 3, 4, 5],
    sentence: (a, b) => `A bamboo shoot is ${b} cm tall initially and grows at a steady rate of ${a} cm each week.`,
    gradientMeaning: (a) => `Growth rate of ${a} cm per week`,
    interceptMeaning: (b) => `Initial height of ${b} cm at the start (week 0)`,
  },
  tank: {
    id: 'tank',
    sign: -1,
    title: 'Water Tank Drainage',
    emoji: '🚰',
    xUnit: 'minutes',
    xLabel: 'Time',
    yUnit: 'litres',
    yLabel: 'Water left',
    aPool: [-4, -5, -6],
    bPool: [60, 80, 100],
    xDomain: [0, 2, 4, 6, 8],
    sentence: (a, b) => `A storage tank holds ${b} litres of water and drains at a constant rate of ${Math.abs(a)} litres per minute.`,
    gradientMeaning: (a) => `Drainage rate of ${Math.abs(a)} litres per minute (water decreases)`,
    interceptMeaning: (b) => `Initial volume of ${b} litres in the tank at time 0`,
  },
  candle: {
    id: 'candle',
    sign: -1,
    title: 'Candle Burning',
    emoji: '🕯️',
    xUnit: 'hours',
    xLabel: 'Time',
    yUnit: 'cm',
    yLabel: 'Candle height',
    aPool: [-2, -3, -4],
    bPool: [24, 30, 36],
    xDomain: [0, 1, 2, 3, 4, 5],
    sentence: (a, b) => `A decorative candle is ${b} cm tall when lit and burns down at ${Math.abs(a)} cm each hour.`,
    gradientMeaning: (a) => `Burning rate of ${Math.abs(a)} cm per hour`,
    interceptMeaning: (b) => `Original unlit height of ${b} cm`,
  },
  card: {
    id: 'card',
    sign: -1,
    title: 'Metro Pass Balance',
    emoji: '💳',
    xUnit: 'trips',
    xLabel: 'Trips taken',
    yUnit: '$',
    yLabel: 'Pass balance',
    aPool: [-2, -3, -4],
    bPool: [40, 50, 60],
    xDomain: [0, 2, 4, 6, 8],
    sentence: (a, b) => `A smart card starts loaded with $${b} and each train ride deducts $${Math.abs(a)} from the balance.`,
    gradientMeaning: (a) => `Fare deduction of $${Math.abs(a)} per ride`,
    interceptMeaning: (b) => `Initial loaded balance of $${b} before any rides`,
  },
};

/* ---------- Generators with Seeded RNG ---------- */
export function genRule(rng, { world = 1 } = {}) {
  let a;
  if ((world === 7 || world === 9) && rng.next() < 0.25) {
    a = A_HALF[Math.floor(rng.next() * A_HALF.length)];
  } else {
    a = A_INT[Math.floor(rng.next() * A_INT.length)];
  }

  let b;
  if ((world === 1 || world === 9) && rng.next() < 0.15) {
    b = 0;
  } else {
    // pick b from B_POOL (-9 to 12) excluding 0 if not world 1/9
    const nonZeroB = B_POOL.filter((val) => val !== 0);
    b = nonZeroB[Math.floor(rng.next() * nonZeroB.length)];
  }

  return { a, b };
}

export function genXs(rng, { kind = 'basic', needZero = false, needNegative = false } = {}) {
  let pool;
  if (kind === 'stepTwo') pool = X_LISTS.stepTwo;
  else if (kind === 'negatives' || needNegative) pool = X_LISTS.negatives;
  else pool = X_LISTS.basic;

  let candidates = pool;
  if (needZero) candidates = candidates.filter((list) => list.includes(0));
  if (needNegative) candidates = candidates.filter((list) => list.some((x) => x < 0));

  if (!candidates.length) candidates = pool;
  const chosen = candidates[Math.floor(rng.next() * candidates.length)];
  return [...chosen];
}

export function genTable(rng, { world = 1, kind = 'basic', minCols = 4, maxCols = 6 } = {}) {
  for (let attempt = 0; attempt < 50; attempt++) {
    const { a, b } = genRule(rng, { world });
    const xsKind = a === 0.5 || a === -0.5 ? 'stepTwo' : kind;
    const xs = genXs(rng, { kind: xsKind });
    const table = makeTable(a, b, xs);

    // Filter to ensure outputs fit within reasonable educational boundaries (|y| <= 30)
    const allWithinRange = table.ys.every((y) => Math.abs(y) <= 30 && isWhole(y));
    if (allWithinRange && table.xs.length >= minCols && table.xs.length <= maxCols) {
      return { a, b, xs: table.xs, ys: table.ys };
    }
  }

  // Fallback safe table
  return { a: 2, b: 3, xs: [0, 1, 2, 3, 4], ys: [3, 5, 7, 9, 11] };
}

export function genNonLinearTable(rng) {
  const xs = rng.next() < 0.5 ? [1, 2, 3, 4] : [0, 1, 2, 3];
  const c = Math.floor(rng.next() * 5) - 2;
  const isQuad1 = rng.next() < 0.5;
  const ys = xs.map((x) => (isQuad1 ? x * x + c : x * x - x + c));
  return { xs, ys };
}

export function genAxByK(rng, { A: setA, B: setB } = {}) {
  for (let attempt = 0; attempt < 50; attempt++) {
    const A = setA || [1, 2, 3][Math.floor(rng.next() * 3)];
    const B = setB || [1, 2, 3][Math.floor(rng.next() * 3)];
    const xs = [0, 1, 2, 3, 4];
    // We want y = (K - Ax) / B to be integers for all x in xs
    // Pick an integer y0 for x=0, so K = B * y0
    const y0 = Math.floor(rng.next() * 7) + 2; // 2..8
    let K = B * y0;
    // For all x in xs, (K - A*x) must be divisible by B.
    // If B === 1, always whole!
    // If B > 1, choose step in x equal to B:
    const validXs = B === 1 ? [0, 1, 2, 3, 4] : [0, B, 2 * B, 3 * B];
    const ys = validXs.map((x) => (K - A * x) / B);
    if (ys.every((y) => isWhole(y) && y >= 0 && y <= 30)) {
      return { A, B, K, xs: validXs, ys };
    }
  }

  return { A: 2, B: 1, K: 10, xs: [0, 1, 2, 3, 4], ys: [10, 8, 6, 4, 2] };
}

export function genPoint(rng, { quadrant = null } = {}) {
  for (let attempt = 0; attempt < 50; attempt++) {
    let x = Math.floor(rng.next() * 11) - 5; // -5..5
    let y = Math.floor(rng.next() * 11) - 5;
    if (x === 0) x = 1;
    if (y === 0) y = 1;
    if (!quadrant || quadrantOf(x, y) === quadrant) {
      return { x, y };
    }
  }
  return { x: 3, y: 4 };
}

export function genContext(rng, { sign = 1 } = {}) {
  const keys = Object.keys(CONTEXTS).filter((k) =>
    sign > 0 ? CONTEXTS[k].sign > 0 : CONTEXTS[k].sign < 0
  );
  const chosenKey = keys[Math.floor(rng.next() * keys.length)];
  const ctx = CONTEXTS[chosenKey];
  const a = ctx.aPool[Math.floor(rng.next() * ctx.aPool.length)];
  const b = ctx.bPool[Math.floor(rng.next() * ctx.bPool.length)];
  const xs = [...ctx.xDomain];
  const ys = xs.map((x) => yAt(a, b, x));

  return {
    ctx,
    a,
    b,
    rule: fmtRule(a, b),
    sentence: ctx.sentence(a, b),
    xs,
    ys,
  };
}

export function niceAxis(maxVal) {
  const absMax = Math.max(1, Math.abs(maxVal));
  if (absMax <= 6) return { max: 6, step: 1 };
  if (absMax <= 12) return { max: 12, step: 2 };
  if (absMax <= 25) return { max: 25, step: 5 };
  if (absMax <= 50) return { max: 50, step: 10 };
  if (absMax <= 100) return { max: 100, step: 20 };
  return { max: Math.ceil(absMax / 10) * 10, step: 10 };
}

export function makeDistractors(correct, candidates, rng, count = 3, { min = -50, max = 50 } = {}) {
  const set = new Set();
  const result = [];
  const correctStr = String(correct);
  set.add(correctStr);

  // Filter valid candidate options
  for (const c of candidates) {
    const s = String(c);
    if (!set.has(s) && c !== null && c !== undefined && c !== '') {
      set.add(s);
      result.push(s);
      if (result.length >= count) break;
    }
  }

  // Top up if needed
  let delta = 1;
  while (result.length < count) {
    const isNum = typeof correct === 'number';
    let val;
    if (isNum) {
      const offset = (rng.next() < 0.5 ? 1 : -1) * delta;
      val = correct + offset;
      delta++;
      if (val < min || val > max) continue;
      val = fmtNum(val);
    } else {
      val = `Option ${result.length + 1}`;
    }
    const s = String(val);
    if (!set.has(s)) {
      set.add(s);
      result.push(s);
    }
  }

  return result.slice(0, count);
}

/* ---------- Validators for Stress Testing ---------- */
export function validateTable({ xs, ys, a, b }) {
  if (!xs || !ys || xs.length < 4 || xs.length > 6 || xs.length !== ys.length) return false;
  for (let i = 0; i < xs.length - 1; i++) {
    if (xs[i] >= xs[i + 1]) return false; // strictly ascending
  }
  for (let i = 0; i < xs.length; i++) {
    if (Math.abs(ys[i] - yAt(a, b, xs[i])) > 1e-6) return false;
    if (!isWhole(ys[i])) return false;
    if (Math.abs(ys[i]) > 35) return false;
  }
  return true;
}

export function validateNonLinear({ xs, ys }) {
  if (!xs || !ys || xs.length < 3 || xs.length !== ys.length) return false;
  return !isLinearTable(xs, ys) && ys.every(isWhole);
}

export function validateAxByK({ A, B, K, xs, ys }) {
  if (!xs || !ys || xs.length < 3 || xs.length !== ys.length) return false;
  for (let i = 0; i < xs.length; i++) {
    if (A * xs[i] + B * ys[i] !== K) return false;
    if (!isWhole(ys[i])) return false;
  }
  return true;
}

export function validateContext(c) {
  if (!c || !c.xs || !c.ys || c.xs.length !== c.ys.length) return false;
  return c.ys.every((y) => isWhole(y) && y >= 0);
}

export function validatePlot({ points, line, window: w = WINDOW }) {
  if (!points || !points.length) return false;
  for (const p of points) {
    if (!inWindow(p.x, p.y, w)) return false;
    if (line && Math.abs(p.y - yAt(line.a, line.b, p.x)) > 1e-6) return false;
  }
  return true;
}

export function validateGradientItem({ xs, ys, a, b }) {
  const g = gradientOf(xs, ys);
  if (g === null || Math.abs(g - a) > 1e-6) return false;
  const ic = interceptOf(a, xs, ys);
  if (Math.abs(ic - b) > 1e-6) return false;
  return true;
}
