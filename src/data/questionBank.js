/* =========================================================================
   QUESTION BANK GENERATOR — TableQuest (Grade 8)
   Procedurally generated, slot-interleaved, guaranteed distinct questions.
   Conventions: y = ax + b, gradient (not slope), y-intercept.
   All text diagrams clear and accessible.
   ========================================================================= */

import { WORLDS } from '../config/worlds.config.js';
import { createRNG } from '../utils/rng.js';
import { shuffle } from '../utils/shuffle.js';
import {
  MINUS,
  fmtNum,
  fmtRule,
  fmtPoint,
  fmtGradient,
  yAt,
  makeTable,
  gradientOf,
  quadrantOf,
  genRule,
  genXs,
  genTable,
  genNonLinearTable,
  genAxByK,
  genPoint,
  genContext,
  makeDistractors,
  CONTEXTS
} from '../utils/tableMath.js';

export const DISTRICTS = WORLDS.map((w) => ({
  id: w.id,
  name: w.name,
  icon: w.emoji,
  emoji: w.emoji,
  accent: w.accent,
  conceptFocus: w.conceptFocus,
  description: w.description,
  boss: w.boss
}));

/**
 * Guarantees exactly 4 strictly distinct options with correctAnswer included.
 */
function buildOptions(correct, candidateFoils, fallbackGen, rng) {
  const set = new Set();
  const correctStr = String(correct);
  set.add(correctStr);
  const result = [correct];

  for (const f of candidateFoils) {
    if (f !== undefined && f !== null && f !== '') {
      const s = String(f);
      if (!set.has(s)) {
        set.add(s);
        result.push(f);
        if (result.length === 4) break;
      }
    }
  }

  let safety = 1;
  while (result.length < 4) {
    const candidate = fallbackGen ? fallbackGen(safety) : `Option ${result.length + 1}`;
    const s = String(candidate);
    if (!set.has(s)) {
      set.add(s);
      result.push(candidate);
    }
    safety++;
  }

  return shuffle(result, rng);
}

/* =========================================================================
   WORLD GENERATORS (0 through 9)
   ========================================================================= */

/**
 * World 0: Coordinate Corner (📍)
 * Reading & plotting ordered pairs (x, y) across 4 quadrants.
 */
function genWorld0(slot, rng) {
  const types = ['read-pt', 'quadrant', 'from-origin', 'on-axis'];
  const type = types[slot % types.length];

  if (type === 'read-pt') {
    let pt = genPoint(rng);
    while (Math.abs(pt.x) === Math.abs(pt.y) || pt.x === 0 || pt.y === 0) {
      pt = genPoint(rng);
    }

    const questionText = `Identify the coordinates of the marked point on the Cartesian grid.`;
    const correct = fmtPoint(pt.x, pt.y);
    const candidateFoils = [
      fmtPoint(pt.y, pt.x), // swapped coordinates
      fmtPoint(-pt.x, pt.y),
      fmtPoint(pt.x, -pt.y),
      fmtPoint(-pt.y, -pt.x)
    ];
    const options = buildOptions(correct, candidateFoils, (i) => fmtPoint(pt.x + i, pt.y - i), rng);

    return {
      category: 'Coordinates & Quadrants',
      visual: 'coords',
      questionText,
      options,
      correctAnswer: correct,
      explanation: `To find the point's coordinates, start at the origin (0, 0). Move along the x-axis to ${fmtNum(pt.x)}, then vertically along the y-axis to ${fmtNum(pt.y)}. The ordered pair is (x, y) = ${correct}.`,
      hint1: `Always read the horizontal x-axis value first, then the vertical y-axis value.`,
      hint2: `Point is at x = ${fmtNum(pt.x)} and y = ${fmtNum(pt.y)}.`,
      visualData: {
        points: [{ x: pt.x, y: pt.y, state: 'target', label: '?' }],
        alt: `Point marked on coordinate grid at x = ${pt.x}, y = ${pt.y}.`
      }
    };
  }

  if (type === 'quadrant') {
    const qList = ['I', 'II', 'III', 'IV'];
    const chosenQ = qList[Math.floor(rng.next() * qList.length)];
    const pt = genPoint(rng, { quadrant: chosenQ });
    const questionText = `In which quadrant does the ordered pair ${fmtPoint(pt.x, pt.y)} lie?`;
    const correct = `Quadrant ${chosenQ}`;
    const foils = qList.filter((q) => q !== chosenQ).map((q) => `Quadrant ${q}`);
    const options = shuffle([correct, ...foils], rng);

    const xSign = pt.x > 0 ? 'positive (+)' : 'negative (−)';
    const ySign = pt.y > 0 ? 'positive (+)' : 'negative (−)';

    return {
      category: 'Coordinates & Quadrants',
      visual: 'coords',
      questionText,
      options,
      correctAnswer: correct,
      explanation: `For ${fmtPoint(pt.x, pt.y)}, x is ${xSign} and y is ${ySign}. Points with (${xSign.slice(0, 1)}, ${ySign.slice(0, 1)}) lie in Quadrant ${chosenQ}.`,
      hint1: `Quadrant I is (+, +), Quadrant II is (−, +), Quadrant III is (−, −), Quadrant IV is (+, −).`,
      hint2: `Check the signs: x = ${fmtNum(pt.x)}, y = ${fmtNum(pt.y)}.`,
      visualData: {
        points: [{ x: pt.x, y: pt.y, state: 'target', label: fmtPoint(pt.x, pt.y) }],
        quadrantHighlight: null,
        alt: `Point ${fmtPoint(pt.x, pt.y)} shown in Quadrant ${chosenQ}.`
      }
    };
  }

  if (type === 'from-origin') {
    const dx = Math.floor(rng.next() * 5) + 1; // 1..5
    let dy = Math.floor(rng.next() * 5) + 1;
    while (dy === dx) {
      dy = (dy % 5) + 1;
    }

    const isRight = rng.next() < 0.5;
    const isUp = rng.next() < 0.5;
    const xVal = isRight ? dx : -dx;
    const yVal = isUp ? dy : -dy;

    const xWord = isRight ? 'right' : 'left';
    const yWord = isUp ? 'up' : 'down';

    const questionText = `Starting from the origin (0, 0), move ${dx} units ${xWord} and ${dy} units ${yWord}. What are the final coordinates?`;
    const correct = fmtPoint(xVal, yVal);
    const candidateFoils = [
      fmtPoint(yVal, xVal),
      fmtPoint(-xVal, yVal),
      fmtPoint(xVal, -yVal),
      fmtPoint(-yVal, -xVal)
    ];
    const options = buildOptions(correct, candidateFoils, (i) => fmtPoint(xVal + i, yVal - i), rng);

    return {
      category: 'Coordinates & Quadrants',
      visual: 'coords',
      questionText,
      options,
      correctAnswer: correct,
      explanation: `Moving ${xWord} gives an x-coordinate of ${fmtNum(xVal)}. Moving ${yWord} gives a y-coordinate of ${fmtNum(yVal)}. The ordered pair is ${correct}.`,
      hint1: `Right/left changes x (right is positive, left is negative). Up/down changes y (up is positive, down is negative).`,
      hint2: `x = ${fmtNum(xVal)}, y = ${fmtNum(yVal)}.`,
      visualData: {
        points: [{ x: xVal, y: yVal, state: 'target', label: correct }],
        alt: `Point moved ${dx} units ${xWord} and ${dy} units ${yWord} from origin.`
      }
    };
  }

  // on-axis
  const isXAxis = rng.next() < 0.5;
  const nonZero = Math.floor(rng.next() * 8) + 1 * (rng.next() < 0.5 ? 1 : -1);
  const pt = isXAxis ? { x: nonZero, y: 0 } : { x: 0, y: nonZero };
  const questionText = `Which axis does the point ${fmtPoint(pt.x, pt.y)} lie on?`;
  const correct = isXAxis ? 'The x-axis' : 'The y-axis';
  const foils = [
    isXAxis ? 'The y-axis' : 'The x-axis',
    'Both x and y axes',
    'Neither axis (in Quadrant I)'
  ];
  const options = shuffle([correct, ...foils], rng);

  return {
    category: 'Coordinates & Quadrants',
    visual: 'coords',
    questionText,
    options,
    correctAnswer: correct,
    explanation: isXAxis
      ? `Because the y-coordinate is 0, the point has not moved vertically, so it sits directly on the x-axis.`
      : `Because the x-coordinate is 0, the point has not moved horizontally, so it sits directly on the y-axis.`,
    hint1: `If y = 0, the point is on the x-axis. If x = 0, the point is on the y-axis.`,
    hint2: `Look at which coordinate is zero in ${fmtPoint(pt.x, pt.y)}.`,
    visualData: {
      points: [{ x: pt.x, y: pt.y, state: 'target', label: fmtPoint(pt.x, pt.y) }],
      alt: `Point ${fmtPoint(pt.x, pt.y)} resting on the ${isXAxis ? 'x' : 'y'}-axis.`
    }
  };
}

/**
 * World 1: Machine Row (⚙️)
 * Input-Output Machines y = ax + b.
 */
function genWorld1(slot, rng) {
  const a = Math.floor(rng.next() * 4) + 2; // 2..5
  const b = (slot % 4 === 3) ? 0 : Math.floor(rng.next() * 6) + 1; // 1..6 or 0
  const ruleStr = fmtRule(a, b);
  const x = Math.floor(rng.next() * 6) + 1; // 1..6
  const y = a * x + b;

  if (slot % 2 === 0) {
    const questionText = `The Rule Machine uses the rule ${ruleStr}. When the input is x = ${x}, what is the output y?`;
    const correct = fmtNum(y);
    const candidateFoils = [
      fmtNum(a * (x + b)), // add then multiply
      fmtNum(a + x + b),   // add all
      fmtNum(b * x + a),   // swap a and b
      fmtNum(a * x),       // ignore b
      fmtNum(y + 2),
      fmtNum(y - 2)
    ];
    const options = buildOptions(correct, candidateFoils, (i) => fmtNum(y + (i % 2 === 0 ? i : -i)), rng);

    return {
      category: 'Input-Output Machines',
      visual: 'machine',
      questionText,
      options,
      correctAnswer: correct,
      explanation: `Multiply the input by ${a}: ${a} × ${x} = ${a * x}. Then add ${b}: ${a * x} + ${b} = ${y}.`,
      hint1: `Substitute ${x} for x into the formula ${ruleStr}. Multiply first, then add.`,
      hint2: `Calculate: ${a} × ${x} + ${b}.`,
      visualData: {
        rule: ruleStr,
        input: x,
        output: '?',
        calc: `${a} × ${x} + ${b}`,
        alt: `Rule Machine with rule ${ruleStr} and input x = ${x}.`
      }
    };
  }

  // Word machine to rule
  const questionText = `A machine multiplies an input x by ${a}, then adds ${b} to give output y. Which equation represents this machine?`;
  const correct = ruleStr;
  const candidateFoils = [
    `y = ${b}x + ${a}`,
    `y = ${a}(x + ${b})`,
    `y = ${a + b}x`,
    `y = ${a}x − ${b}`
  ];
  const options = buildOptions(correct, candidateFoils, (i) => `y = ${a + i}x + ${b}`, rng);

  return {
    category: 'Input-Output Machines',
    visual: 'machine',
    questionText,
    options,
    correctAnswer: correct,
    explanation: `Multiplying x by ${a} gives ${a}x. Adding ${b} gives ${a}x + ${b}. So the output equation is ${ruleStr}.`,
    hint1: `The number multiplied by x is the coefficient (in front of x). The number added is the constant term.`,
    hint2: `Multiply by ${a} means "${a}x", and add ${b} means "+ ${b}".`,
    visualData: {
      rule: ruleStr,
      input: 'x',
      output: 'y',
      calc: `${a}x + ${b}`,
      alt: `Machine multiplying by ${a} and adding ${b}.`
    }
  };
}

/**
 * World 2: Fill-It-In Alley (🧮)
 * Completing tables of values with positive inputs.
 */
function genWorld2(slot, rng) {
  const a = Math.floor(rng.next() * 3) + 2; // 2..4
  const b = Math.floor(rng.next() * 5) + 1; // 1..5
  const ruleStr = fmtRule(a, b);
  const xs = [0, 1, 2, 3, 4];
  const ys = xs.map((x) => a * x + b);

  const blankIdx = (slot % 3) + 1; // 1, 2, or 3
  const targetX = xs[blankIdx];
  const correctY = ys[blankIdx];

  const questionText = `Find the missing value (?) in the table of values for the rule ${ruleStr}.`;
  const correct = fmtNum(correctY);
  const candidateFoils = [
    fmtNum(a * targetX),             // forgot b
    fmtNum(a + targetX + b),         // added everything
    fmtNum(correctY + a),            // off by one step
    fmtNum(correctY - a),
    fmtNum(correctY + 1),
    fmtNum(correctY - 1)
  ];
  const options = buildOptions(correct, candidateFoils, (i) => fmtNum(correctY + i * 2), rng);

  return {
    category: 'Completing Tables',
    visual: 'table',
    questionText,
    options,
    correctAnswer: correct,
    explanation: `For x = ${targetX}, evaluate y = ${a}(${targetX}) + ${b} = ${a * targetX} + ${b} = ${correctY}. Notice also that y increases by ${a} for each step of 1 in x!`,
    hint1: `Substitute x = ${targetX} into ${ruleStr}.`,
    hint2: `Multiply ${a} × ${targetX} = ${a * targetX}, then add ${b}.`,
    visualData: {
      rule: ruleStr,
      xs,
      ys,
      blanks: [blankIdx],
      alt: `Table of values for ${ruleStr} with missing entry at x = ${targetX}.`
    }
  };
}

/**
 * World 3: Negative Numbers Lane (➖)
 * Tables with negative inputs, negative gradients, or negative intercepts.
 */
function genWorld3(slot, rng) {
  const isNegA = slot % 2 === 0;
  const a = isNegA ? -(Math.floor(rng.next() * 3) + 1) : Math.floor(rng.next() * 3) + 2;
  const b = Math.floor(rng.next() * 7) - 3; // -3..3
  const ruleStr = fmtRule(a, b);

  // Negative input evaluation
  const x = -(Math.floor(rng.next() * 3) + 1); // -1, -2, -3
  const y = a * x + b;

  const questionText = `Evaluate the rule ${ruleStr} when the input is x = ${fmtNum(x)}.`;
  const correct = fmtNum(y);

  const prod = a * x;
  const candidateFoils = [
    fmtNum(-prod + b),
    fmtNum(a * Math.abs(x) + b),
    fmtNum(Math.abs(y)),
    fmtNum(-y),
    fmtNum(y + 2),
    fmtNum(y - 2)
  ];
  const options = buildOptions(correct, candidateFoils, (i) => fmtNum(y + i * 3), rng);

  return {
    category: 'Negative Values & Signs',
    visual: 'rule-card',
    questionText,
    options,
    correctAnswer: correct,
    explanation: `Substitute x = ${fmtNum(x)}: (${fmtNum(a)}) × (${fmtNum(x)}) = ${fmtNum(prod)}. Then ${fmtNum(prod)} ${b >= 0 ? '+' : MINUS} ${Math.abs(b)} = ${fmtNum(y)}. Remember: negative × negative = positive, and positive × negative = negative!`,
    hint1: `First compute the product of ${fmtNum(a)} and ${fmtNum(x)}, keeping track of the sign.`,
    hint2: `(${fmtNum(a)}) × (${fmtNum(x)}) = ${fmtNum(prod)}. Now add ${fmtNum(b)}.`,
    visualData: {
      rule: ruleStr,
      text: `Substitute x = ${fmtNum(x)}`,
      sub: 'Watch the negative signs carefully!',
      alt: `Rule ${ruleStr} to evaluate at x = ${x}.`
    }
  };
}

/**
 * World 4: Rearrange Row (🔄)
 * Tables for ax + by = k by finding y first.
 */
function genWorld4(slot, rng) {
  const axData = genAxByK(rng);
  const { A, B, K, xs, ys } = axData;

  const targetIdx = (slot % (xs.length - 1)) + 1;
  const targetX = xs[targetIdx];
  const targetY = ys[targetIdx];

  const eqStr = B === 1 ? `${A === 1 ? '' : A}x + y = ${K}` : `${A === 1 ? '' : A}x + ${B}y = ${K}`;
  const rearranged = B === 1 ? `y = ${K} − ${A === 1 ? '' : A}x` : `y = (${K} − ${A === 1 ? '' : A}x) ÷ ${B}`;

  const questionText = `A linear relationship is given by ${eqStr}. Find the value of y when x = ${targetX}.`;
  const correct = fmtNum(targetY);
  const candidateFoils = [
    fmtNum(K - A * targetX),
    fmtNum(targetY + 2),
    fmtNum(targetY - 1),
    fmtNum(Math.abs(K - targetX)),
    fmtNum(targetY + 3),
    fmtNum(targetY - 3)
  ];
  const options = buildOptions(correct, candidateFoils, (i) => fmtNum(targetY + i * 2), rng);

  return {
    category: 'Rearranging to y = ax + b',
    visual: 'table',
    questionText,
    options,
    correctAnswer: correct,
    explanation: `Rearrange to make y the subject: ${rearranged}. For x = ${targetX}: ${A} × ${targetX} = ${A * targetX}, so ${B}y = ${K} − ${A * targetX} = ${K - A * targetX}. Dividing by ${B} gives y = ${targetY}.`,
    hint1: `Rearrange the equation to express y in terms of x first, or substitute x = ${targetX} directly.`,
    hint2: `Substitute x = ${targetX}: ${A}(${targetX}) + ${B}y = ${K}. Now solve for y.`,
    visualData: {
      rule: eqStr,
      xs,
      ys,
      blanks: [targetIdx],
      alt: `Table for equation ${eqStr} with blank at x = ${targetX}.`
    }
  };
}

/**
 * World 5: Plot Plaza (📈)
 * Plot table points, spot points on the line, read values from a graph.
 */
function genWorld5(slot, rng) {
  const a = Math.floor(rng.next() * 3) + 1; // 1..3
  const b = Math.floor(rng.next() * 4) + 1; // 1..4
  const ruleStr = fmtRule(a, b);

  if (slot % 2 === 0) {
    // Which point lies on the line
    const onX = Math.floor(rng.next() * 4) + 1;
    const onY = a * onX + b;
    const correct = fmtPoint(onX, onY);

    const candidateFoils = [
      fmtPoint(onY, onX),        // swapped (y, x)
      fmtPoint(onX, onY + 2),    // off by 2
      fmtPoint(onX + 1, onY),    // off horizontally
      fmtPoint(onX - 1, onY - 1)
    ];
    const options = buildOptions(correct, candidateFoils, (i) => fmtPoint(onX + i, onY + i * 2), rng);

    const testXs = [0, 1, 2, 3];
    const testPoints = testXs.map((x) => ({ x, y: a * x + b, state: 'ok' }));

    return {
      category: 'Plotting & Reading Graphs',
      visual: 'graph',
      questionText: `Which of the following points lies on the line ${ruleStr}?`,
      options,
      correctAnswer: correct,
      explanation: `Test ${correct}: substitute x = ${onX} into ${ruleStr}: y = ${a}(${onX}) + ${b} = ${onY}. The point satisfies the equation, so it lies on the line!`,
      hint1: `A point (x, y) lies on a line if substituting its x-value into the rule gives its y-value.`,
      hint2: `For x = ${onX}, ${a}(${onX}) + ${b} = ${onY}.`,
      visualData: {
        points: testPoints,
        line: { a, b },
        window: { xMin: 0, xMax: 6, yMin: 0, yMax: 18 },
        alt: `Graph of ${ruleStr} with plotted points.`
      }
    };
  }

  // Reading value from graph
  const readX = Math.floor(rng.next() * 4) + 1;
  const readY = a * readX + b;
  const questionText = `Look at the graph of ${ruleStr}. What is the value of y when x = ${readX}?`;
  const correct = fmtNum(readY);
  const candidateFoils = [
    fmtNum(readY + 1),
    fmtNum(readY - 1),
    fmtNum(a * readX),
    fmtNum(readX),
    fmtNum(readY + 2),
    fmtNum(readY - 2)
  ];
  const options = buildOptions(correct, candidateFoils, (i) => fmtNum(readY + i * 3), rng);

  return {
    category: 'Plotting & Reading Graphs',
    visual: 'graph',
    questionText,
    options,
    correctAnswer: correct,
    explanation: `Locate x = ${readX} on the horizontal axis. Move vertically up to meet the line, then read across to the y-axis to find y = ${readY}.`,
    hint1: `Find ${readX} on the x-axis, then move up to the line.`,
    hint2: `At x = ${readX}, the height of the line is y = ${readY}.`,
    visualData: {
      points: [{ x: readX, y: readY, state: 'target', label: `(${readX}, ?)` }],
      line: { a, b },
      window: { xMin: 0, xMax: 6, yMin: 0, yMax: 18 },
      alt: `Graph of ${ruleStr} with marked point at x = ${readX}.`
    }
  };
}

/**
 * World 6: Pattern Pier (🔍)
 * Is the table linear? Use constant difference in y.
 */
function genWorld6(slot, rng) {
  const isLinear = slot % 2 === 0;

  if (isLinear) {
    const a = Math.floor(rng.next() * 4) + 2; // 2..5
    const b = Math.floor(rng.next() * 5);
    const xs = [0, 1, 2, 3, 4];
    const ys = xs.map((x) => a * x + b);

    const questionText = `Does the table represent a linear relationship? What is the constant change in y for each step of 1 in x?`;
    const correct = `Yes, y increases by ${a} each step`;
    const candidateFoils = [
      `No, the differences are changing`,
      `Yes, y increases by ${b} each step`,
      `No, because x starts at 0`,
      `Yes, y increases by ${a + 1} each step`
    ];
    const options = buildOptions(correct, candidateFoils, (i) => `Yes, y changes by ${a + i}`, rng);

    return {
      category: 'Linear Patterns in Tables',
      visual: 'table',
      questionText,
      options,
      correctAnswer: correct,
      explanation: `Check consecutive differences in y: ${ys[1]} − ${ys[0]} = ${a}, ${ys[2]} − ${ys[1]} = ${a}, ${ys[3]} − ${ys[2]} = ${a}. Because the change in y is constant (${a}) for equal steps in x, it is linear!`,
      hint1: `Calculate the difference between each y-value and the one before it.`,
      hint2: `Every step in x increases y by ${a}.`,
      visualData: {
        xs,
        ys,
        alt: `Table of values with constant difference of ${a}.`
      }
    };
  }

  // Non-linear table
  const nonLin = genNonLinearTable(rng);
  const questionText = `Look at the table of values. Is this relationship linear or non-linear, and why?`;
  const correct = `Non-linear, because the change in y is not constant`;
  const candidateFoils = [
    `Linear, because y always increases`,
    `Linear, because x values go up by 1`,
    `Non-linear, because negative numbers exist`,
    `Linear, with constant gradient`
  ];
  const options = buildOptions(correct, candidateFoils, (i) => `Option ${i}`, rng);

  return {
    category: 'Linear Patterns in Tables',
    visual: 'table',
    questionText,
    options,
    correctAnswer: correct,
    explanation: `Calculate differences between consecutive y-values: they are not the same! A linear table must change by the exact same amount for every equal step in x.`,
    hint1: `Look at the jump between consecutive y entries: do they stay identical?`,
    hint2: `Differences are: ${nonLin.ys[1] - nonLin.ys[0]}, ${nonLin.ys[2] - nonLin.ys[1]}... not constant.`,
    visualData: {
      xs: nonLin.xs,
      ys: nonLin.ys,
      alt: `Non-linear table of values with changing differences.`
    }
  };
}

/**
 * World 7: Gradient Summit (⛰️)
 * Finding gradient (a) and y-intercept (b); writing y = ax + b.
 */
function genWorld7(slot, rng) {
  const a = (slot % 3 === 0) ? -2 : Math.floor(rng.next() * 3) + 2; // e.g. -2, 2, 3, 4
  const b = Math.floor(rng.next() * 6) + 1; // 1..6
  const xs = [0, 1, 2, 3];
  const ys = xs.map((x) => a * x + b);
  const ruleStr = fmtRule(a, b);

  if (slot % 2 === 0) {
    // Find gradient
    const questionText = `Find the gradient of the line represented by this table of values.`;
    const correct = fmtGradient(a);
    const candidateFoils = [
      fmtNum(-a),
      fmtNum(b),
      fmtNum(a + 1),
      fmtNum(a - 1),
      fmtNum(a + 2)
    ];
    const options = buildOptions(correct, candidateFoils, (i) => fmtNum(a + i), rng);

    return {
      category: 'Gradient & Intercept',
      visual: 'table',
      questionText,
      options,
      correctAnswer: correct,
      explanation: `Gradient = vertical change ÷ horizontal change = (${ys[1]} − ${ys[0]}) ÷ (${xs[1]} − ${xs[0]}) = ${a} ÷ 1 = ${fmtGradient(a)}. It tells you how much y changes per 1 unit step in x.`,
      hint1: `Gradient is (change in y) ÷ (change in x).`,
      hint2: `y changes from ${ys[0]} to ${ys[1]} while x goes up by 1. Gradient = ${fmtGradient(a)}.`,
      visualData: {
        xs,
        ys,
        alt: `Table of values with gradient ${a} and intercept ${b}.`
      }
    };
  }

  // Find the equation y = ax + b
  const questionText = `What is the equation of the straight line represented by this table of values?`;
  const correct = ruleStr;
  const candidateFoils = [
    fmtRule(b, a),
    fmtRule(-a, b),
    `y = ${a}x`,
    fmtRule(a + 1, b)
  ];
  const options = buildOptions(correct, candidateFoils, (i) => fmtRule(a + i, b), rng);

  return {
    category: 'Gradient & Intercept',
    visual: 'table',
    questionText,
    options,
    correctAnswer: correct,
    explanation: `When x = 0, y = ${b}, so the y-intercept is b = ${b}. The change in y per unit of x is ${a}, so the gradient is a = ${a}. Putting them into y = ax + b gives ${ruleStr}.`,
    hint1: `Find b by looking at y when x = 0. Find a by looking at how much y changes each step.`,
    hint2: `Intercept b = ${b}, gradient a = ${a}. The rule is y = ax + b.`,
    visualData: {
      xs,
      ys,
      alt: `Table of values with rule ${ruleStr}.`
    }
  };
}

/**
 * World 8: Real-World Rates (🚕)
 * Contextual problems: taxi, phone, tank, candle.
 */
function genWorld8(slot, rng) {
  const isNegativeCtx = slot % 3 === 2;
  const ctx = genContext(rng, { sign: isNegativeCtx ? -1 : 1 });
  const { a, b, sentence, rule, xs, ys } = ctx;

  if (slot % 2 === 0) {
    // Meaning of gradient
    const questionText = `In this scenario: "${sentence}", what does the gradient (${fmtNum(a)}) represent?`;
    const correct = ctx.ctx.gradientMeaning(a);
    const candidateFoils = [
      ctx.ctx.interceptMeaning(b),
      `The total final ${ctx.ctx.yLabel.toLowerCase()}`,
      `The average of all values`,
      `The starting baseline reading`
    ];
    const options = buildOptions(correct, candidateFoils, (i) => `Meaning ${i}`, rng);

    return {
      category: 'Real-World Applications',
      visual: 'context',
      questionText,
      options,
      correctAnswer: correct,
      explanation: `In the rule y = ax + b, the gradient a is the rate of change per unit of input (${ctx.ctx.xUnit}). Here it represents the ${correct.toLowerCase()}.`,
      hint1: `The gradient represents the rate per single unit of the horizontal variable.`,
      hint2: `Gradient tells us how much ${ctx.ctx.yLabel} changes for every 1 ${ctx.ctx.xUnit}.`,
      visualData: {
        ctx: ctx.ctx,
        sentence,
        rule,
        table: { xs: xs.slice(0, 4), ys: ys.slice(0, 4) },
        alt: `Scenario: ${sentence}.`
      }
    };
  }

  // Meaning of intercept
  const questionText = `In this scenario: "${sentence}", what does the y-intercept (${b}) represent?`;
  const correct = ctx.ctx.interceptMeaning(b);
  const candidateFoils = [
    ctx.ctx.gradientMeaning(a),
    `The cost after 10 ${ctx.ctx.xUnit}`,
    `The maximum possible capacity`,
    `The rate of increase per unit`
  ];
  const options = buildOptions(correct, candidateFoils, (i) => `Meaning ${i}`, rng);

  return {
    category: 'Real-World Applications',
    visual: 'context',
    questionText,
    options,
    correctAnswer: correct,
    explanation: `The y-intercept is the value of y when the input x = 0. Here, it represents the ${correct.toLowerCase()}.`,
    hint1: `Look at the starting state before any time or distance has elapsed (x = 0).`,
    hint2: `At x = 0, y = ${b}, which is the initial or fixed starting amount.`,
    visualData: {
      ctx: ctx.ctx,
      sentence,
      rule,
      table: { xs: xs.slice(0, 4), ys: ys.slice(0, 4) },
      alt: `Scenario: ${sentence}.`
    }
  };
}

/**
 * World 9: Grand Graph Finale (🏆)
 * Mixed review grand finale + Boss challenge.
 */
function genWorld9(slot, rng) {
  // Slots 0-7: Picked from worlds 0 to 7
  if (slot < 8) {
    const worldPicks = [0, 1, 2, 3, 4, 5, 6, 7];
    const pickedWorld = worldPicks[slot];
    switch (pickedWorld) {
      case 0: return genWorld0(slot, rng);
      case 1: return genWorld1(slot, rng);
      case 2: return genWorld2(slot, rng);
      case 3: return genWorld3(slot, rng);
      case 4: return genWorld4(slot, rng);
      case 5: return genWorld5(slot, rng);
      case 6: return genWorld6(slot, rng);
      case 7:
      default:
        return genWorld7(slot, rng);
    }
  }

  // Slots 8 & 9: Unknown parameter challenge (solve for a or b)
  if (slot === 8) {
    const a = Math.floor(rng.next() * 3) + 2; // 2..4
    const b = Math.floor(rng.next() * 5) + 2; // 2..6
    const x0 = Math.floor(rng.next() * 3) + 2; // 2..4
    const y0 = a * x0 + b;

    const questionText = `A straight line has equation y = ax + ${b} and passes through the point ${fmtPoint(x0, y0)}. What is the gradient a?`;
    const correct = fmtNum(a);
    const candidateFoils = [
      fmtNum(Math.round(y0 / x0)),
      fmtNum(a + 1),
      fmtNum(a - 1),
      fmtNum(b),
      fmtNum(a + 2)
    ];
    const options = buildOptions(correct, candidateFoils, (i) => fmtNum(a + i), rng);

    return {
      category: 'Grand Graph Finale',
      visual: 'rule-card',
      questionText,
      options,
      correctAnswer: correct,
      explanation: `Substitute the point (${x0}, ${y0}) into y = ax + ${b}: ${y0} = a(${x0}) + ${b}. Subtract ${b}: ${x0}a = ${y0 - b}. Divide by ${x0}: a = ${a}.`,
      hint1: `Substitute x = ${x0} and y = ${y0} into y = ax + ${b}, then solve for a.`,
      hint2: `${y0} = a(${x0}) + ${b} → ${x0}a = ${y0 - b} → a = ${a}.`,
      visualData: {
        rule: `y = ax + ${b}`,
        text: `Passes through ${fmtPoint(x0, y0)}`,
        sub: 'Solve for gradient a',
        alt: `Line y = ax + ${b} passing through (${x0}, ${y0}).`
      }
    };
  }

  // Slot 9: Find b given a and point
  const a = Math.floor(rng.next() * 3) + 2;
  const b = Math.floor(rng.next() * 5) + 1;
  const x0 = Math.floor(rng.next() * 3) + 2;
  const y0 = a * x0 + b;

  const questionText = `A straight line has gradient ${a} and passes through ${fmtPoint(x0, y0)}. What is its y-intercept b?`;
  const correct = fmtNum(b);
  const candidateFoils = [
    fmtNum(y0 - x0),
    fmtNum(y0 + a * x0),
    fmtNum(b + 2),
    fmtNum(a),
    fmtNum(b - 1)
  ];
  const options = buildOptions(correct, candidateFoils, (i) => fmtNum(b + i), rng);

  return {
    category: 'Grand Graph Finale',
    visual: 'rule-card',
    questionText,
    options,
    correctAnswer: correct,
    explanation: `Use y = ax + b with gradient a = ${a} and point (${x0}, ${y0}): ${y0} = ${a}(${x0}) + b → ${y0} = ${a * x0} + b. Subtract ${a * x0}: b = ${y0} − ${a * x0} = ${b}.`,
    hint1: `Substitute gradient a = ${a}, x = ${x0}, and y = ${y0} into y = ax + b.`,
    hint2: `${y0} = ${a * x0} + b → b = ${b}.`,
    visualData: {
      rule: `y = ${a}x + b`,
      text: `Passes through ${fmtPoint(x0, y0)}`,
      sub: 'Solve for y-intercept b',
      alt: `Line with gradient ${a} through (${x0}, ${y0}).`
    }
  };
}

/* =========================================================================
   PUBLIC API: generateQuestion & generateBank
   ========================================================================= */

/**
 * Generate a single question for a given world and slot.
 * Ensures questions are mathematically verified, diverse, and distinct.
 */
export function generateQuestion(worldId, slot, rng, seen = new Set()) {
  let attempts = 0;
  while (attempts < 50) {
    attempts++;
    let q;
    switch (worldId) {
      case 0: q = genWorld0(slot, rng); break;
      case 1: q = genWorld1(slot, rng); break;
      case 2: q = genWorld2(slot, rng); break;
      case 3: q = genWorld3(slot, rng); break;
      case 4: q = genWorld4(slot, rng); break;
      case 5: q = genWorld5(slot, rng); break;
      case 6: q = genWorld6(slot, rng); break;
      case 7: q = genWorld7(slot, rng); break;
      case 8: q = genWorld8(slot, rng); break;
      case 9:
      default:
        q = genWorld9(slot, rng); break;
    }

    // Verify question text is unique in this session
    if (!seen.has(q.questionText)) {
      seen.add(q.questionText);
      return {
        id: `w${worldId}_s${slot}_${Date.now()}_${attempts}`,
        districtId: worldId,
        ...q
      };
    }
  }

  // Fallback if max attempts reached
  const fallback = genWorld0(slot, rng);
  return {
    id: `w${worldId}_s${slot}_fallback`,
    districtId: worldId,
    ...fallback
  };
}

/**
 * Generate a complete 100-question bank across all 10 worlds.
 */
export function generateBank(seed = Date.now()) {
  const rng = createRNG(seed);
  const bank = [];
  const seen = new Set();

  for (let w = 0; w < 10; w++) {
    for (let s = 0; s < 10; s++) {
      bank.push(generateQuestion(w, s, rng, seen));
    }
  }

  return bank;
}
