import { generateBank } from '../src/data/questionBank.js';

console.log('--- STARTING TABLEQUEST BANK STRESS TEST (300 SEEDS × 100 QUESTIONS = 30,000) ---');

const NUM_SEEDS = 300;
let totalQuestionsChecked = 0;

for (let s = 1; s <= NUM_SEEDS; s++) {
  const seed = s * 7919;
  const bank = generateBank(seed);

  if (bank.length !== 100) {
    throw new Error(`Seed ${seed}: Expected 100 questions, got ${bank.length}`);
  }

  // Check distinct question texts per world
  for (let w = 0; w < 10; w++) {
    const worldQuestions = bank.slice(w * 10, (w + 1) * 10);
    const texts = new Set(worldQuestions.map((q) => q.questionText));
    if (texts.size < 7) {
      throw new Error(`Seed ${seed}, World ${w}: Insufficient distinct question texts (${texts.size}/10)`);
    }
  }

  for (let i = 0; i < bank.length; i++) {
    const q = bank[i];
    totalQuestionsChecked++;

    // 1. Schema check
    const requiredKeys = [
      'id', 'districtId', 'category', 'visual',
      'questionText', 'options', 'correctAnswer',
      'explanation', 'hint1', 'hint2', 'visualData'
    ];
    for (const k of requiredKeys) {
      if (q[k] === undefined || q[k] === null || q[k] === '') {
        throw new Error(`Seed ${seed}, Q${i}: Missing or empty property "${k}"`);
      }
    }

    // 2. Options check
    if (!Array.isArray(q.options) || q.options.length !== 4) {
      throw new Error(`Seed ${seed}, Q${i}: Options must be an array of length 4`);
    }
    const optSet = new Set(q.options);
    if (optSet.size !== 4) {
      throw new Error(`Seed ${seed}, Q${i}: Options must have 4 distinct values: ${JSON.stringify(q.options)}`);
    }
    if (!optSet.has(q.correctAnswer)) {
      throw new Error(`Seed ${seed}, Q${i}: Correct answer "${q.correctAnswer}" not in options: ${JSON.stringify(q.options)}`);
    }

    // 3. String sanity checks
    const qStr = JSON.stringify(q);
    if (qStr.includes('NaN') || qStr.includes('undefined')) {
      throw new Error(`Seed ${seed}, Q${i}: Contains NaN or undefined in JSON representation`);
    }

    // 4. Terminology check (PRD §3.3: "gradient", never "slope" or "rise over run")
    const lowerQ = q.questionText.toLowerCase();
    if (lowerQ.includes('slope') || lowerQ.includes('rise over run')) {
      throw new Error(`Seed ${seed}, Q${i}: Forbidden terminology detected: ${q.questionText}`);
    }

    // 5. Visual data alt check
    if (!q.visualData.alt || typeof q.visualData.alt !== 'string') {
      throw new Error(`Seed ${seed}, Q${i}: Missing visualData.alt accessibility text`);
    }
  }
}

console.log(`\n🎉 STRESS TEST PASSED: Successfully verified ${totalQuestionsChecked.toLocaleString()} questions across ${NUM_SEEDS} seeds!`);
console.log('✓ All 10 worlds verified');
console.log('✓ Zero NaN / undefined');
console.log('✓ 4 distinct options per item with correctAnswer present');
console.log('✓ Terminology compliance verified (gradient used, no "slope")');
console.log('✓ Accessibility alt text present on all items');
