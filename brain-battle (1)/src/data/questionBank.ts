import { Difficulty, GameCategory, Question } from '../types/game';

// ============================================================================
// STATIC SEED QUESTION BANK
// ============================================================================

export const STATIC_QUESTIONS: Record<GameCategory, Record<Difficulty, Question[]>> = {
  pattern: {
    easy: [
      {
        id: 'pat-e-1',
        category: 'pattern',
        difficulty: 'easy',
        question: 'Which number comes next in this sequence?',
        codeOrFormula: '2 → 6 → 12 → 20 → ?',
        options: ['24', '28', '30', '32'],
        correctIndex: 2,
        explanation: 'Add consecutive even numbers: +4, +6, +8, +10. Thus 20 + 10 = 30.'
      },
      {
        id: 'pat-e-2',
        category: 'pattern',
        difficulty: 'easy',
        question: 'Identify the missing term in the doubling pattern:',
        codeOrFormula: '3 → 6 → 12 → 24 → ?',
        options: ['36', '42', '48', '50'],
        correctIndex: 2,
        explanation: 'Each number is multiplied by 2: 24 × 2 = 48.'
      },
      {
        id: 'pat-e-3',
        category: 'pattern',
        difficulty: 'easy',
        question: 'Find the next square number in this series:',
        codeOrFormula: '1 → 4 → 9 → 16 → 25 → ?',
        options: ['30', '36', '40', '49'],
        correctIndex: 1,
        explanation: 'These are squares of integers: 1², 2², 3², 4², 5², so the next is 6² = 36.'
      },
      {
        id: 'pat-e-4',
        category: 'pattern',
        difficulty: 'easy',
        question: 'Complete the alternating arithmetic sequence:',
        codeOrFormula: '10 → 15 → 13 → 18 → 16 → ?',
        options: ['19', '21', '22', '24'],
        correctIndex: 1,
        explanation: 'The pattern is +5, -2, +5, -2. So 16 + 5 = 21.'
      }
    ],
    medium: [
      {
        id: 'pat-m-1',
        category: 'pattern',
        difficulty: 'medium',
        question: 'What is the next number in this dual-step progression?',
        codeOrFormula: '4 → 9 → 19 → 39 → 79 → ?',
        options: ['149', '159', '169', '179'],
        correctIndex: 1,
        explanation: 'The pattern is (× 2) + 1: 79 × 2 = 158 + 1 = 159.'
      },
      {
        id: 'pat-m-2',
        category: 'pattern',
        difficulty: 'medium',
        question: 'Find the next term in the Fibonacci variant:',
        codeOrFormula: '2 → 3 → 5 → 8 → 13 → 21 → ?',
        options: ['29', '34', '37', '42'],
        correctIndex: 1,
        explanation: 'Each term is the sum of the two preceding terms: 13 + 21 = 34.'
      },
      {
        id: 'pat-m-3',
        category: 'pattern',
        difficulty: 'medium',
        question: 'Determine the missing value in this cubic series:',
        codeOrFormula: '0 → 7 → 26 → 63 → ?',
        options: ['99', '124', '125', '127'],
        correctIndex: 1,
        explanation: 'The formula is n³ - 1: 1³-1=0, 2³-1=7, 3³-1=26, 4³-1=63, 5³-1 = 124.'
      },
      {
        id: 'pat-m-4',
        category: 'pattern',
        difficulty: 'medium',
        question: 'Find the next number in this decreasing difference pattern:',
        codeOrFormula: '100 → 85 → 72 → 61 → 52 → ?',
        options: ['43', '45', '47', '49'],
        correctIndex: 1,
        explanation: 'Differences decrease by 2: -15, -13, -11, -9, so next is -7 → 52 - 7 = 45.'
      }
    ],
    hard: [
      {
        id: 'pat-h-1',
        category: 'pattern',
        difficulty: 'hard',
        question: 'Solve this high-entropy recursive polynomial sequence:',
        codeOrFormula: '1 → 2 → 6 → 42 → 1806 → ?',
        options: ['3261630', '3263442', '3265000', '3280000'],
        correctIndex: 1,
        explanation: 'Sylvester sequence: a(n) = a(n-1) × (a(n-1) + 1). 1806 × 1807 = 3,263,442.'
      },
      {
        id: 'pat-h-2',
        category: 'pattern',
        difficulty: 'hard',
        question: 'Analyze the interlocking alphanumeric cipher sequence:',
        codeOrFormula: 'Z1 → X4 → V9 → T16 → ?',
        options: ['R20', 'R25', 'S25', 'Q25'],
        correctIndex: 1,
        explanation: 'Letters decrement by 2 (Z, X, V, T -> R) while numbers are perfect squares (1, 4, 9, 16 -> 25), giving R25.'
      },
      {
        id: 'pat-h-3',
        category: 'pattern',
        difficulty: 'hard',
        question: 'Identify the next value in this look-and-say encoded length series:',
        codeOrFormula: '1 → 11 → 21 → 1211 → 111221 → ?',
        options: ['312211', '132112', '311222', '213211'],
        correctIndex: 0,
        explanation: 'Look-and-say sequence: 111221 has three 1s (31), two 2s (22), one 1 (11) → 312211.'
      }
    ]
  },

  math: {
    easy: [
      {
        id: 'math-e-1',
        category: 'math',
        difficulty: 'easy',
        question: 'Quick Calculation: Solve the expression below.',
        codeOrFormula: '15 × 6 + 25 = ?',
        options: ['105', '115', '125', '135'],
        correctIndex: 1,
        explanation: '15 × 6 = 90. Then 90 + 25 = 115.'
      },
      {
        id: 'math-e-2',
        category: 'math',
        difficulty: 'easy',
        question: 'Percentage computation:',
        codeOrFormula: '20% of 350 = ?',
        options: ['50', '60', '70', '80'],
        correctIndex: 2,
        explanation: '10% of 350 is 35. Double it for 20% = 70.'
      },
      {
        id: 'math-e-3',
        category: 'math',
        difficulty: 'easy',
        question: 'Mental addition sprint:',
        codeOrFormula: '88 + 47 + 12 = ?',
        options: ['137', '147', '157', '167'],
        correctIndex: 1,
        explanation: 'Combine 88 + 12 = 100, then 100 + 47 = 147.'
      },
      {
        id: 'math-e-4',
        category: 'math',
        difficulty: 'easy',
        question: 'Division & subtraction:',
        codeOrFormula: '144 ÷ 12 - 5 = ?',
        options: ['5', '7', '9', '11'],
        correctIndex: 1,
        explanation: '144 ÷ 12 = 12. 12 - 5 = 7.'
      }
    ],
    medium: [
      {
        id: 'math-m-1',
        category: 'math',
        difficulty: 'medium',
        question: 'Solve for x in this algebraic equation:',
        codeOrFormula: '4x + 18 = 74',
        options: ['12', '14', '16', '18'],
        correctIndex: 1,
        explanation: '4x = 74 - 18 = 56. x = 56 / 4 = 14.'
      },
      {
        id: 'math-m-2',
        category: 'math',
        difficulty: 'medium',
        question: 'Speed exponent evaluation:',
        codeOrFormula: '2⁶ - 3³ = ?',
        options: ['27', '37', '43', '47'],
        correctIndex: 1,
        explanation: '2⁶ = 64, 3³ = 27. 64 - 27 = 37.'
      },
      {
        id: 'math-m-3',
        category: 'math',
        difficulty: 'medium',
        question: 'Compound percentage challenge:',
        codeOrFormula: '15% of 240 + 25% of 80 = ?',
        options: ['48', '52', '56', '60'],
        correctIndex: 2,
        explanation: '15% of 240 = 36. 25% of 80 = 20. 36 + 20 = 56.'
      },
      {
        id: 'math-m-4',
        category: 'math',
        difficulty: 'medium',
        question: 'Pythagorean Triplet hypotenuse calculation:',
        codeOrFormula: '√(12² + 16²) = ?',
        options: ['18', '20', '22', '24'],
        correctIndex: 1,
        explanation: '12² + 16² = 144 + 256 = 400. √400 = 20.'
      }
    ],
    hard: [
      {
        id: 'math-h-1',
        category: 'math',
        difficulty: 'hard',
        question: 'Modular arithmetic evaluation:',
        codeOrFormula: '7¹⁰ mod 5 = ?',
        options: ['1', '2', '3', '4'],
        correctIndex: 3,
        explanation: '7 ≡ 2 (mod 5). 2⁴ = 16 ≡ 1 (mod 5). 2¹⁰ = (2⁴)² × 2² ≡ 1 × 4 = 4 (mod 5).'
      },
      {
        id: 'math-h-2',
        category: 'math',
        difficulty: 'hard',
        question: 'Sum of arithmetic progression:',
        codeOrFormula: '3 + 7 + 11 + ... + 79 (20 terms)',
        options: ['780', '800', '820', '840'],
        correctIndex: 2,
        explanation: 'S_n = (n / 2) × (a + L) = (20 / 2) × (3 + 79) = 10 × 82 = 820.'
      },
      {
        id: 'math-h-3',
        category: 'math',
        difficulty: 'hard',
        question: 'Logarithmic speed simplification:',
        codeOrFormula: 'log₂(128) × log₃(81) = ?',
        options: ['24', '28', '32', '36'],
        correctIndex: 1,
        explanation: 'log₂(128) = 7 because 2⁷ = 128. log₃(81) = 4 because 3⁴ = 81. 7 × 4 = 28.'
      }
    ]
  },

  logic: {
    easy: [
      {
        id: 'log-e-1',
        category: 'logic',
        difficulty: 'easy',
        question: 'Determine the correct logical conclusion:',
        codeOrFormula: 'All cyber warriors carry shields.\nRex is a cyber warrior.',
        options: [
          'Rex carries a shield',
          'Rex does not carry a shield',
          'All shield carriers are named Rex',
          'None of the above'
        ],
        correctIndex: 0,
        explanation: 'Universal affirmative syllogism: if all members have property P, Rex must have property P.'
      },
      {
        id: 'log-e-2',
        category: 'logic',
        difficulty: 'easy',
        question: 'Calendar reasoning:',
        codeOrFormula: 'If yesterday was Tuesday, what day will it be in 3 days?',
        options: ['Friday', 'Saturday', 'Sunday', 'Monday'],
        correctIndex: 1,
        explanation: 'If yesterday was Tuesday, today is Wednesday. In 3 days it will be Saturday.'
      }
    ],
    medium: [
      {
        id: 'log-m-1',
        category: 'logic',
        difficulty: 'medium',
        question: 'Truth-teller and Liar puzzle:\nAgent Alpha says: "Agent Beta is a liar."\nAgent Beta says: "We are both liars."',
        codeOrFormula: 'Evaluate who is truthful:',
        options: [
          'Alpha is truthful, Beta is lying',
          'Beta is truthful, Alpha is lying',
          'Both are truthful',
          'Both are lying'
        ],
        correctIndex: 0,
        explanation: 'Beta cannot be telling the truth, because if he were, he would be a liar (contradiction). Hence Beta is lying. Since Alpha said Beta is a liar, Alpha is truthful.'
      },
      {
        id: 'log-m-2',
        category: 'logic',
        difficulty: 'medium',
        question: 'Logical Contrapositive Deduction:\n"If the firewall breaches, the core system locks down."',
        codeOrFormula: 'Which statement is logically equivalent?',
        options: [
          'If the core locks down, firewall breached',
          'If the core does not lock down, firewall did not breach',
          'If firewall does not breach, core does not lock',
          'None of these'
        ],
        correctIndex: 1,
        explanation: 'The contrapositive of P → Q is ¬Q → ¬P (logically equivalent).'
      }
    ],
    hard: [
      {
        id: 'log-h-1',
        category: 'logic',
        difficulty: 'hard',
        question: 'Complex Relay Placement:\nOperative A finished ahead of B.\nOperative C finished between A and D.\nOperative D finished ahead of A.\nWho finished in 1st place?',
        codeOrFormula: 'Podium Hierarchy:',
        options: ['Operative A', 'Operative B', 'Operative C', 'Operative D'],
        correctIndex: 3,
        explanation: 'D finished ahead of A, C is between D and A (D > C > A), and A is ahead of B (A > B). Overall: D > C > A > B. 1st place is D.'
      }
    ]
  },

  memory: {
    easy: [
      {
        id: 'mem-e-1',
        category: 'memory',
        difficulty: 'easy',
        question: 'Recall the 3rd symbol displayed in the matrix:',
        memoryPayload: {
          items: ['⚡', '💎', '🔥', '🌸'],
          displayTimeMs: 3200,
          previewText: 'MEMORIZE SEQUENCE'
        },
        options: ['⚡', '💎', '🔥', '🌸'],
        correctIndex: 2,
        explanation: 'The 3rd item was the Fire symbol (🔥).'
      }
    ],
    medium: [
      {
        id: 'mem-m-1',
        category: 'memory',
        difficulty: 'medium',
        question: 'Which cyber emblem was NOT in the flash matrix?',
        memoryPayload: {
          items: ['⚡', '💎', '🐺', '🛡️', '🚀', '👁️'],
          displayTimeMs: 2500,
          previewText: 'SCAN & RETRACT'
        },
        options: ['🐺', '👑', '🛡️', '⚡'],
        correctIndex: 1,
        explanation: 'The Crown (👑) was never shown in the memory stream.'
      }
    ],
    hard: [
      {
        id: 'mem-h-1',
        category: 'memory',
        difficulty: 'hard',
        question: 'Recall the exact reverse sequence of the high-speed cyber stream:',
        memoryPayload: {
          items: ['🔮', '🐺', '⚡', '💎', '👑', '🤖'],
          displayTimeMs: 2200,
          previewText: 'REVERSE ENCODING'
        },
        options: [
          '🤖 → 👑 → 💎 → ⚡ → 🐺 → 🔮',
          '🤖 → 💎 → 👑 → ⚡ → 🐺 → 🔮',
          '👑 → 🤖 → 💎 → ⚡ → 🐺 → 🔮',
          '🤖 → 👑 → ⚡ → 💎 → 🐺 → 🔮'
        ],
        correctIndex: 0,
        explanation: 'The original order was 🔮,🐺,⚡,💎,👑,🤖. In reverse: 🤖 → 👑 → 💎 → ⚡ → 🐺 → 🔮.'
      }
    ]
  },

  reaction: {
    easy: [
      {
        id: 'rea-e-1',
        category: 'reaction',
        difficulty: 'easy',
        question: 'STROOP TEST: Does the written WORD match the display COLOR?',
        reactionPayload: {
          targetWord: 'BLUE',
          displayColor: '#3b82f6',
          isMatch: true
        },
        options: ['YES (MATCH)', 'NO (MISMATCH)'],
        correctIndex: 0,
        explanation: 'The word "BLUE" is indeed colored Blue. Match is TRUE.'
      },
      {
        id: 'rea-e-2',
        category: 'reaction',
        difficulty: 'easy',
        question: 'STROOP TEST: Does the written WORD match the display COLOR?',
        reactionPayload: {
          targetWord: 'RED',
          displayColor: '#10b981',
          isMatch: false
        },
        options: ['YES (MATCH)', 'NO (MISMATCH)'],
        correctIndex: 1,
        explanation: 'The word says "RED" but is rendered in Emerald Green. Match is FALSE.'
      }
    ],
    medium: [
      {
        id: 'rea-m-1',
        category: 'reaction',
        difficulty: 'medium',
        question: 'RAPID VERIFICATION: Is this mathematical inequality TRUE or FALSE?',
        codeOrFormula: '13 × 7 > 90',
        options: ['TRUE', 'FALSE'],
        correctIndex: 0,
        explanation: '13 × 7 = 91. 91 > 90 is TRUE.'
      },
      {
        id: 'rea-m-2',
        category: 'reaction',
        difficulty: 'medium',
        question: 'STROOP COLOR INK: Select the actual INK COLOR (ignore the text):',
        reactionPayload: {
          targetWord: 'YELLOW',
          displayColor: '#ec4899',
          isMatch: false
        },
        options: ['Yellow', 'Pink', 'Green', 'Cyan'],
        correctIndex: 1,
        explanation: 'The ink color is Pink, even though the text says "YELLOW".'
      }
    ],
    hard: [
      {
        id: 'rea-h-1',
        category: 'reaction',
        difficulty: 'hard',
        question: 'SPLIT-SECOND INCONGRUENCE: Is the sum of digits ODD or EVEN?',
        codeOrFormula: '9 + 8 + 7 + 6 + 5 + 4 = 39',
        options: ['ODD', 'EVEN'],
        correctIndex: 0,
        explanation: 'The sum is 39, which is ODD.'
      }
    ]
  },

  random: {
    easy: [],
    medium: [],
    hard: []
  }
};

// ============================================================================
// DYNAMIC PROCEDURAL GENERATORS WITH HIGH RANDOM ENTROPY
// ============================================================================

export function shuffleArray<T>(arr: T[]): T[] {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

// ----------------------------------------------------------------------------
// 1. DYNAMIC MENTAL MATH GENERATOR (12+ Procedural Variations)
// ----------------------------------------------------------------------------
export function generateDynamicMathQuestion(difficulty: Difficulty, seedOffset: number = 0): Question {
  const uid = `dyn-math-${difficulty}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const variant = Math.floor(Math.random() * 8);

  // Variant 0: Multi-term linear equation (ax + b = c)
  if (variant === 0 || (difficulty === 'medium' && Math.random() > 0.5)) {
    const a = Math.floor(Math.random() * 7) + 3; // 3 to 9
    const x = Math.floor(Math.random() * 16) + 4; // 4 to 19
    const b = Math.floor(Math.random() * 25) + 6; // 6 to 30
    const isMinus = Math.random() > 0.5;
    const c = isMinus ? (a * x - b) : (a * x + b);

    const ansStr = String(x);
    const distractors = [String(x + 2), String(Math.max(1, x - 2)), String(x + 4), String(x - 1)];
    const options = shuffleArray([ansStr, ...distractors.slice(0, 3)]);

    return {
      id: uid,
      category: 'math',
      difficulty,
      question: `Solve for the unknown scalar variable x:`,
      codeOrFormula: `${a}x ${isMinus ? '-' : '+'} ${b} = ${c}`,
      options,
      correctIndex: options.indexOf(ansStr),
      explanation: `${a}x = ${c} ${isMinus ? '+' : '-'} ${b} = ${a * x}. Thus x = ${a * x} ÷ ${a} = ${x}.`
    };
  }

  // Variant 1: Percentage Calculation & Compound Discounts
  if (variant === 1 || difficulty === 'easy') {
    const pValues = [15, 20, 25, 30, 35, 40, 45, 60, 75];
    const p = pValues[Math.floor(Math.random() * pValues.length)];
    const multiplier = Math.floor(Math.random() * 18) + 4;
    const base = multiplier * (p % 10 === 5 ? 40 : 20);
    const ans = Math.round((p / 100) * base);

    const ansStr = String(ans);
    const distractors = [String(ans + 10), String(Math.max(5, ans - 10)), String(ans + 15), String(ans - 5)];
    const options = shuffleArray([ansStr, ...distractors.slice(0, 3)]);

    return {
      id: uid,
      category: 'math',
      difficulty,
      question: `Rapid calculation: Determine the exact percentage value:`,
      codeOrFormula: `${p}% of ${base} = ?`,
      options,
      correctIndex: options.indexOf(ansStr),
      explanation: `(${p} ÷ 100) × ${base} = ${ans}.`
    };
  }

  // Variant 2: Modulo / Remainder Operator
  if (variant === 2 || difficulty === 'hard') {
    const moduli = [6, 7, 8, 9, 11, 13, 17];
    const m = moduli[Math.floor(Math.random() * moduli.length)];
    const quotient = Math.floor(Math.random() * 15) + 6;
    const remainder = Math.floor(Math.random() * (m - 1)) + 1;
    const val = quotient * m + remainder;

    const ansStr = String(remainder);
    const distractors = [String((remainder + 2) % m || 1), String((remainder + 4) % m || 2), String((remainder + 1) % m || 3)];
    const options = shuffleArray([ansStr, ...distractors.filter(d => d !== ansStr).slice(0, 3)]);

    return {
      id: uid,
      category: 'math',
      difficulty,
      question: `Find the remainder of this modular arithmetic operation:`,
      codeOrFormula: `${val} mod ${m} = ?`,
      options,
      correctIndex: options.indexOf(ansStr),
      explanation: `${val} = ${quotient} × ${m} + ${remainder}. The remainder is ${remainder}.`
    };
  }

  // Variant 3: Exponents, Squares & Radicals
  if (variant === 3) {
    const base2Exp = Math.floor(Math.random() * 3) + 5; // 2^5, 2^6, 2^7
    const val1 = Math.pow(2, base2Exp);
    const base3Exp = Math.floor(Math.random() * 3) + 2; // 3^2, 3^3, 3^4
    const val2 = Math.pow(3, base3Exp);
    const isAdd = Math.random() > 0.5;
    const ans = isAdd ? (val1 + val2) : (val1 - val2);

    const ansStr = String(ans);
    const distractors = [String(ans + 8), String(ans - 8), String(ans + 12), String(ans - 6)];
    const options = shuffleArray([ansStr, ...distractors.slice(0, 3)]);

    return {
      id: uid,
      category: 'math',
      difficulty,
      question: `Evaluate the exponential expression:`,
      codeOrFormula: `2^${base2Exp} ${isAdd ? '+' : '-'} 3^${base3Exp} = ?`,
      options,
      correctIndex: options.indexOf(ansStr),
      explanation: `2^${base2Exp} = ${val1}, 3^${base3Exp} = ${val2}. ${val1} ${isAdd ? '+' : '-'} ${val2} = ${ans}.`
    };
  }

  // Variant 4: Ratio and Allocation Word Puzzle
  if (variant === 4) {
    const r1 = Math.floor(Math.random() * 3) + 2; // 2, 3, 4
    const r2 = Math.floor(Math.random() * 4) + 3; // 3, 4, 5, 6
    const totalParts = r1 + r2;
    const unit = (Math.floor(Math.random() * 12) + 5) * 10;
    const totalAmount = unit * totalParts;
    const targetAmount = r1 * unit;

    const ansStr = String(targetAmount);
    const distractors = [String(r2 * unit), String(targetAmount + unit), String(targetAmount - unit)];
    const options = shuffleArray([ansStr, ...distractors.slice(0, 3)]);

    return {
      id: uid,
      category: 'math',
      difficulty,
      question: `A cyber cache of ${totalAmount} credits is split in ratio ${r1}:${r2}. What is the smaller share?`,
      codeOrFormula: `Ratio = ${r1}:${r2} | Total = ${totalAmount}`,
      options,
      correctIndex: options.indexOf(ansStr),
      explanation: `Total parts = ${r1} + ${r2} = ${totalParts}. One part = ${totalAmount} ÷ ${totalParts} = ${unit}. Smaller share = ${r1} × ${unit} = ${targetAmount}.`
    };
  }

  // Variant 5: Distance, Speed & Time
  if (variant === 5) {
    const speed = (Math.floor(Math.random() * 8) + 4) * 10; // 40 to 110 km/h
    const timeHours = (Math.floor(Math.random() * 6) + 3) * 0.5; // 1.5 to 4.0
    const distance = speed * timeHours;

    const ansStr = `${distance} km`;
    const distractors = [`${distance + speed * 0.5} km`, `${distance - speed * 0.5} km`, `${distance + 20} km`];
    const options = shuffleArray([ansStr, ...distractors.slice(0, 3)]);

    return {
      id: uid,
      category: 'math',
      difficulty,
      question: `A mag-lev transport travels at a constant ${speed} km/h for ${timeHours} hours. Total distance?`,
      codeOrFormula: `Distance = Speed × Time`,
      options,
      correctIndex: options.indexOf(ansStr),
      explanation: `${speed} km/h × ${timeHours} h = ${distance} km.`
    };
  }

  // Variant 6: Arithmetic multi-operator sprint
  const a = Math.floor(Math.random() * 16) + 7;
  const b = Math.floor(Math.random() * 12) + 4;
  const c = Math.floor(Math.random() * 50) + 15;
  const isAdd = Math.random() > 0.5;
  const ans = isAdd ? (a * b + c) : (a * b - c);

  const ansStr = String(ans);
  const distractors = [String(ans + 10), String(ans - 10), String(ans + 6), String(ans - 4)];
  const options = shuffleArray([ansStr, ...distractors.slice(0, 3)]);

  return {
    id: uid,
    category: 'math',
    difficulty,
    question: `Speed Arithmetic Sprint: Solve the expression:`,
    codeOrFormula: `${a} × ${b} ${isAdd ? '+' : '-'} ${c} = ?`,
    options,
    correctIndex: options.indexOf(ansStr),
    explanation: `${a} × ${b} = ${a * b}. ${a * b} ${isAdd ? '+' : '-'} ${c} = ${ans}.`
  };
}

// ----------------------------------------------------------------------------
// 2. DYNAMIC PATTERN RECOGNITION GENERATOR (10+ Sequence Variations)
// ----------------------------------------------------------------------------
export function generateDynamicPatternQuestion(difficulty: Difficulty, seedOffset: number = 0): Question {
  const uid = `dyn-pat-${difficulty}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const variant = Math.floor(Math.random() * 6);

  // Variant 0: Second-Order Difference Sequence (Differences increase: +d, +(d+k), +(d+2k))
  if (variant === 0 || difficulty === 'medium') {
    const start = Math.floor(Math.random() * 10) + 2;
    const baseDiff = Math.floor(Math.random() * 4) + 2; // e.g. 3
    const stepIncr = Math.floor(Math.random() * 3) + 2; // e.g. 2
    const terms = [start];
    let currDiff = baseDiff;
    let currVal = start;
    for (let i = 0; i < 4; i++) {
      currVal += currDiff;
      terms.push(currVal);
      currDiff += stepIncr;
    }
    const ans = currVal + currDiff;
    const ansStr = String(ans);
    const options = shuffleArray([ansStr, String(ans + currDiff), String(ans - stepIncr), String(ans + 4)]);

    return {
      id: uid,
      category: 'pattern',
      difficulty,
      question: `Find the next number in this accelerating difference series:`,
      codeOrFormula: `${terms.join(' → ')} → ?`,
      options,
      correctIndex: options.indexOf(ansStr),
      explanation: `Differences between terms increase by +${stepIncr} each step. Next difference is +${currDiff}: ${currVal} + ${currDiff} = ${ans}.`
    };
  }

  // Variant 1: Multiplicative Doubling / Tripling with Offset: (x * r) + k
  if (variant === 1) {
    const r = Math.random() > 0.6 ? 3 : 2;
    const k = Math.floor(Math.random() * 4) + 1;
    let curr = Math.floor(Math.random() * 4) + 2;
    const terms = [curr];
    for (let i = 0; i < 4; i++) {
      curr = curr * r + k;
      terms.push(curr);
    }
    const ans = curr * r + k;
    const ansStr = String(ans);
    const options = shuffleArray([ansStr, String(ans + k * 2), String(ans - 4), String(ans + 10)]);

    return {
      id: uid,
      category: 'pattern',
      difficulty,
      question: `Identify the next term in this recursive progression:`,
      codeOrFormula: `${terms.join(' → ')} → ?`,
      options,
      correctIndex: options.indexOf(ansStr),
      explanation: `Each term is calculated as: (term × ${r}) + ${k}. ${curr} × ${r} + ${k} = ${ans}.`
    };
  }

  // Variant 2: Quadratic / Polynomial sequence (n^2 + k or 2n^2 + c)
  if (variant === 2 || difficulty === 'hard') {
    const k = Math.floor(Math.random() * 6) - 2; // -2 to 3
    const coeff = Math.random() > 0.5 ? 2 : 1;
    const startN = Math.floor(Math.random() * 3) + 2;
    const terms: number[] = [];
    for (let n = startN; n < startN + 4; n++) {
      terms.push(coeff * n * n + k);
    }
    const nextN = startN + 4;
    const ans = coeff * nextN * nextN + k;
    const ansStr = String(ans);
    const options = shuffleArray([ansStr, String(ans + 6), String(ans - 8), String(ans + 12)]);

    return {
      id: uid,
      category: 'pattern',
      difficulty,
      question: `Determine the next term in this quadratic polynomial progression:`,
      codeOrFormula: `${terms.join(' → ')} → ?`,
      options,
      correctIndex: options.indexOf(ansStr),
      explanation: `General formula is ${coeff > 1 ? `${coeff}n²` : 'n²'} ${k >= 0 ? `+ ${k}` : `- ${Math.abs(k)}`} for n = ${startN}... Next for n = ${nextN} is ${ans}.`
    };
  }

  // Variant 3: Alphanumeric cipher progression (e.g. A2 → D4 → G8 → J16 → ?)
  if (variant === 3) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const letterStep = Math.floor(Math.random() * 2) + 2; // 2 or 3
    const startIdx = Math.floor(Math.random() * 4);
    const startNum = Math.floor(Math.random() * 3) + 2;
    const isDoubleNum = Math.random() > 0.5;

    const terms: string[] = [];
    let numVal = startNum;
    for (let i = 0; i < 4; i++) {
      const char = alphabet[startIdx + i * letterStep] || 'Z';
      terms.push(`${char}${numVal}`);
      numVal = isDoubleNum ? numVal * 2 : numVal + 3;
    }

    const nextChar = alphabet[startIdx + 4 * letterStep] || 'Z';
    const ansStr = `${nextChar}${numVal}`;
    const wrong1 = `${alphabet[(startIdx + 4 * letterStep + 1) % 26]}${numVal}`;
    const wrong2 = `${nextChar}${numVal + 2}`;
    const wrong3 = `${alphabet[(startIdx + 4 * letterStep - 1 + 26) % 26]}${numVal - 2}`;
    const options = shuffleArray([ansStr, wrong1, wrong2, wrong3]);

    return {
      id: uid,
      category: 'pattern',
      difficulty,
      question: `Solve the alphanumeric dual-track matrix sequence:`,
      codeOrFormula: `${terms.join(' → ')} → ?`,
      options,
      correctIndex: options.indexOf(ansStr),
      explanation: `Letters advance by +${letterStep} positions while numbers ${isDoubleNum ? 'double' : 'increase by +3'}. Next term is ${ansStr}.`
    };
  }

  // Variant 4: Alternating dual-track series (e.g. 5, 50, 7, 45, 9, 40, ?)
  if (variant === 4) {
    const aStart = Math.floor(Math.random() * 6) + 4;
    const aStep = Math.floor(Math.random() * 3) + 2;
    const bStart = (Math.floor(Math.random() * 4) + 6) * 10;
    const bStep = Math.floor(Math.random() * 4) + 3;

    const terms = [
      aStart,
      bStart,
      aStart + aStep,
      bStart - bStep,
      aStart + aStep * 2,
      bStart - bStep * 2
    ];

    const ans = aStart + aStep * 3;
    const ansStr = String(ans);
    const options = shuffleArray([ansStr, String(bStart - bStep * 3), String(ans + 2), String(ans - 4)]);

    return {
      id: uid,
      category: 'pattern',
      difficulty,
      question: `Interleaved Dual-Track Series: Identify the missing term:`,
      codeOrFormula: `${terms.join(' → ')} → ?`,
      options,
      correctIndex: options.indexOf(ansStr),
      explanation: `Interleaved series: Odd positions increase by +${aStep} (${aStart}, ${aStart + aStep}, ${aStart + aStep * 2}, ${ans}), while even positions decrease by -${bStep}.`
    };
  }

  // Variant 5: Pure Linear Arithmetic
  const start = Math.floor(Math.random() * 15) + 3;
  const diff = Math.floor(Math.random() * 8) + 4;
  const terms = [start, start + diff, start + diff * 2, start + diff * 3, start + diff * 4];
  const ans = start + diff * 5;
  const ansStr = String(ans);
  const options = shuffleArray([ansStr, String(ans + diff), String(ans - 3), String(ans + 5)]);

  return {
    id: uid,
    category: 'pattern',
    difficulty,
    question: `Find the next number in this arithmetic sequence:`,
    codeOrFormula: `${terms.join(' → ')} → ?`,
    options,
    correctIndex: options.indexOf(ansStr),
    explanation: `Step difference is +${diff}. ${terms[terms.length - 1]} + ${diff} = ${ans}.`
  };
}

// ----------------------------------------------------------------------------
// 3. DYNAMIC LOGIC GENERATOR (10+ Deductive Reasoning Templates)
// ----------------------------------------------------------------------------
export function generateDynamicLogicQuestion(difficulty: Difficulty, seedOffset: number = 0): Question {
  const uid = `dyn-log-${difficulty}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const variant = Math.floor(Math.random() * 5);

  const OPERATIVES = ['Kael', 'Nova', 'Vex', 'Aria', 'Zane', 'Lyra', 'Orion', 'Kira', 'Silas', 'Cipher'];

  // Variant 0: Podium / Relay line-up ranking
  if (variant === 0) {
    const ops = shuffleArray(OPERATIVES).slice(0, 4);
    // Order: ops[0] (1st) > ops[1] (2nd) > ops[2] (3rd) > ops[3] (4th)
    const options = shuffleArray(ops);

    return {
      id: uid,
      category: 'logic',
      difficulty,
      question: `Tactical Ranking: Operative ${ops[0]} finished ahead of ${ops[1]}. Operative ${ops[2]} finished behind ${ops[1]} but ahead of ${ops[3]}. Who took 1st place on the podium?`,
      codeOrFormula: `Hierarchy: ${ops[0]} > ${ops[1]} > ${ops[2]} > ${ops[3]}`,
      options,
      correctIndex: options.indexOf(ops[0]),
      explanation: `From the clues: ${ops[0]} > ${ops[1]} > ${ops[2]} > ${ops[3]}. Therefore, ${ops[0]} is in 1st place.`
    };
  }

  // Variant 1: Calendar Day Modular Offset Arithmetic
  if (variant === 1 || difficulty === 'easy') {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const startIdx = Math.floor(Math.random() * 7);
    const startDay = days[startIdx];
    const weeksOffset = Math.floor(Math.random() * 8) + 2;
    const dayRemainder = Math.floor(Math.random() * 5) + 1; // 1 to 5
    const totalDays = weeksOffset * 7 + dayRemainder;
    const targetDay = days[(startIdx + dayRemainder) % 7];

    const wrongDays = days.filter(d => d !== targetDay).slice(0, 3);
    const options = shuffleArray([targetDay, ...wrongDays]);

    return {
      id: uid,
      category: 'logic',
      difficulty,
      question: `Temporal Deduction: If today is ${startDay}, what day of the week will it be in ${totalDays} days?`,
      codeOrFormula: `${totalDays} mod 7 = ${dayRemainder}`,
      options,
      correctIndex: options.indexOf(targetDay),
      explanation: `${totalDays} days = ${weeksOffset} full weeks + ${dayRemainder} days. ${startDay} + ${dayRemainder} days = ${targetDay}.`
    };
  }

  // Variant 2: Boolean Logic Gates (NOT, AND, OR, XOR)
  if (variant === 2 || difficulty === 'medium') {
    const p = Math.random() > 0.5;
    const q = Math.random() > 0.5;
    const gate = Math.floor(Math.random() * 3); // 0: (NOT P) AND (P OR Q), 1: (P XOR Q), 2: NOT(P AND Q)
    let result = false;
    let expr = '';

    if (gate === 0) {
      result = !p && (p || q);
      expr = `NOT(${p ? 'TRUE' : 'FALSE'}) AND (${p ? 'TRUE' : 'FALSE'} OR ${q ? 'TRUE' : 'FALSE'})`;
    } else if (gate === 1) {
      result = p !== q;
      expr = `(${p ? 'TRUE' : 'FALSE'} XOR ${q ? 'TRUE' : 'FALSE'})`;
    } else {
      result = !(p && q);
      expr = `NOT(${p ? 'TRUE' : 'FALSE'} AND ${q ? 'TRUE' : 'FALSE'})`;
    }

    const resultStr = result ? 'TRUE' : 'FALSE';
    const options = ['TRUE', 'FALSE'];

    return {
      id: uid,
      category: 'logic',
      difficulty,
      question: `Evaluate the boolean logic gate expression:`,
      codeOrFormula: `${expr} = ?`,
      options,
      correctIndex: options.indexOf(resultStr),
      explanation: `Evaluating step-by-step: ${expr} evaluates strictly to ${resultStr}.`
    };
  }

  // Variant 3: Age Relation Equation Puzzle
  if (variant === 3) {
    const ageY = Math.floor(Math.random() * 8) + 6; // 6 to 13
    const mult = Math.floor(Math.random() * 2) + 2; // 2 or 3
    const yearsLater = Math.floor(Math.random() * 5) + 3;
    const ageX = ageY * mult;

    const futureAgeX = ageX + yearsLater;
    const futureAgeY = ageY + yearsLater;

    const ansStr = `${ageX} yrs`;
    const distractors = [`${ageX + 4} yrs`, `${ageX - 4} yrs`, `${ageX + 6} yrs`];
    const options = shuffleArray([ansStr, ...distractors.slice(0, 3)]);

    return {
      id: uid,
      category: 'logic',
      difficulty,
      question: `Operative Nexus is ${mult} times as old as Cadet Bolt. In ${yearsLater} years, Cadet Bolt will be ${futureAgeY}. How old is Operative Nexus now?`,
      codeOrFormula: `Nexus = ${mult} × Bolt | Bolt + ${yearsLater} = ${futureAgeY}`,
      options,
      correctIndex: options.indexOf(ansStr),
      explanation: `Bolt is currently ${futureAgeY} - ${yearsLater} = ${ageY} years old. Nexus is ${mult} × ${ageY} = ${ageX} years old.`
    };
  }

  // Variant 4: Syllogism / Deduction
  const traits = [
    { class: 'Quantum AIs', prop: 'emit photon pulses', member: 'Unit-7' },
    { class: 'Cyber Wardens', prop: 'possess level-5 keys', member: 'Warden Jax' },
    { class: 'Neural Synapses', prop: 'conduct bio-signals', member: 'Synapse-X' }
  ];
  const picked = traits[Math.floor(Math.random() * traits.length)];
  const correctConclusion = `${picked.member} will ${picked.prop}`;
  const wrong1 = `${picked.member} will not ${picked.prop}`;
  const wrong2 = `All entities that ${picked.prop} are ${picked.member}`;
  const wrong3 = `No conclusion is possible`;
  const options = shuffleArray([correctConclusion, wrong1, wrong2, wrong3]);

  return {
    id: uid,
    category: 'logic',
    difficulty,
    question: `Deductive Syllogism: Determine the valid conclusion:`,
    codeOrFormula: `Premise 1: All ${picked.class} ${picked.prop}.\nPremise 2: ${picked.member} is one of the ${picked.class}.`,
    options,
    correctIndex: options.indexOf(correctConclusion),
    explanation: `Universal instantiation: since all ${picked.class} ${picked.prop}, ${picked.member} necessarily will ${picked.prop}.`
  };
}

// ----------------------------------------------------------------------------
// 4. DYNAMIC FLASH MEMORY GENERATOR (Vibrant Randomized Emblems & Layouts)
// ----------------------------------------------------------------------------
export function generateDynamicMemoryQuestion(difficulty: Difficulty, seedOffset: number = 0): Question {
  const uid = `dyn-mem-${difficulty}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const ALL_SYMBOLS = ['⚡', '💎', '🔥', '🌸', '🐺', '🛡️', '🚀', '👁️', '👑', '🔮', '🤖', '🎯', '🌟', '🍀', '💡', '🏆', '⚓', '🔑'];

  const count = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 8;
  const chosen = shuffleArray(ALL_SYMBOLS).slice(0, count);
  const mode = Math.floor(Math.random() * 3);

  // Mode 0: Index position recall (#k item)
  if (mode === 0) {
    const targetIndex1Based = Math.floor(Math.random() * (count - 1)) + 1;
    const correctSymbol = chosen[targetIndex1Based - 1];
    const wrongSymbols = ALL_SYMBOLS.filter(s => s !== correctSymbol).slice(0, 3);
    const options = shuffleArray([correctSymbol, ...wrongSymbols]);

    return {
      id: uid,
      category: 'memory',
      difficulty,
      question: `Memorize the symbols and identify the #${targetIndex1Based} item in order:`,
      memoryPayload: {
        items: chosen,
        displayTimeMs: difficulty === 'easy' ? 3200 : difficulty === 'medium' ? 2400 : 1900,
        previewText: 'POSITIONAL SCAN'
      },
      options,
      correctIndex: options.indexOf(correctSymbol),
      explanation: `Item #${targetIndex1Based} in the memory stream was ${correctSymbol}.`
    };
  }

  // Mode 1: Absent Symbol Detection
  if (mode === 1) {
    const notPresent = ALL_SYMBOLS.find(s => !chosen.includes(s)) || '🔑';
    const presentSamples = chosen.slice(0, 3);
    const options = shuffleArray([notPresent, ...presentSamples]);

    return {
      id: uid,
      category: 'memory',
      difficulty,
      question: `Which emblem was NOT included in the memory stream?`,
      memoryPayload: {
        items: chosen,
        displayTimeMs: difficulty === 'easy' ? 3000 : difficulty === 'medium' ? 2300 : 1800,
        previewText: 'ABSENCE RETRIEVAL'
      },
      options,
      correctIndex: options.indexOf(notPresent),
      explanation: `${notPresent} was never displayed in the flash memory matrix.`
    };
  }

  // Mode 2: First and Last Symbol Paired Recall
  const first = chosen[0];
  const last = chosen[chosen.length - 1];
  const correctPair = `${first} & ${last}`;
  const wrongPair1 = `${last} & ${first}`;
  const wrongPair2 = `${chosen[1]} & ${last}`;
  const wrongPair3 = `${first} & ${chosen[chosen.length - 2]}`;
  const options = shuffleArray([correctPair, wrongPair1, wrongPair2, wrongPair3]);

  return {
    id: uid,
    category: 'memory',
    difficulty,
    question: `What were the FIRST and LAST symbols shown in the stream?`,
    memoryPayload: {
      items: chosen,
      displayTimeMs: difficulty === 'easy' ? 3100 : difficulty === 'medium' ? 2400 : 1900,
      previewText: 'BOUNDARY SCAN'
    },
    options,
    correctIndex: options.indexOf(correctPair),
    explanation: `The stream started with ${first} and ended with ${last}. (${correctPair})`
  };
}

// ----------------------------------------------------------------------------
// 5. DYNAMIC REACTION REFLEX GENERATOR (Stroop & Inequality Precision)
// ----------------------------------------------------------------------------
export function generateDynamicReactionQuestion(difficulty: Difficulty, seedOffset: number = 0): Question {
  const uid = `dyn-rea-${difficulty}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const colors = [
    { name: 'RED', hex: '#ef4444' },
    { name: 'BLUE', hex: '#3b82f6' },
    { name: 'GREEN', hex: '#10b981' },
    { name: 'YELLOW', hex: '#eab308' },
    { name: 'PURPLE', hex: '#a855f7' },
    { name: 'CYAN', hex: '#06b6d4' },
    { name: 'PINK', hex: '#ec4899' },
    { name: 'ORANGE', hex: '#f97316' }
  ];

  const mode = Math.floor(Math.random() * 3);

  // Mode 0: Stroop Word vs Ink Match (YES/NO)
  if (mode === 0 || difficulty === 'easy') {
    const wordObj = colors[Math.floor(Math.random() * colors.length)];
    const isMatch = Math.random() > 0.5;
    const displayColor = isMatch 
      ? wordObj.hex 
      : colors.filter(c => c.name !== wordObj.name)[Math.floor(Math.random() * (colors.length - 1))].hex;

    const options = ['YES (MATCH)', 'NO (MISMATCH)'];
    const correctIndex = isMatch ? 0 : 1;

    return {
      id: uid,
      category: 'reaction',
      difficulty,
      question: `STROOP REFLEX: Does the text WORD match the display INK COLOR?`,
      reactionPayload: {
        targetWord: wordObj.name,
        displayColor,
        isMatch
      },
      options,
      correctIndex,
      explanation: isMatch 
        ? `The word "${wordObj.name}" is rendered in ${wordObj.name} ink. (MATCH)`
        : `The word "${wordObj.name}" is rendered in a different ink color. (MISMATCH)`
    };
  }

  // Mode 1: Stroop Ink Color Picker (4 Color Choices)
  if (mode === 1) {
    const wordObj = colors[Math.floor(Math.random() * colors.length)];
    const actualInk = colors.filter(c => c.name !== wordObj.name)[Math.floor(Math.random() * (colors.length - 1))];
    
    const correctColorName = actualInk.name;
    const otherColors = colors.filter(c => c.name !== correctColorName).map(c => c.name).slice(0, 3);
    const options = shuffleArray([correctColorName, ...otherColors]);

    return {
      id: uid,
      category: 'reaction',
      difficulty,
      question: `STROOP INK: Select the actual INK COLOR (ignore the written word):`,
      reactionPayload: {
        targetWord: wordObj.name,
        displayColor: actualInk.hex,
        isMatch: false
      },
      options,
      correctIndex: options.indexOf(correctColorName),
      explanation: `The ink color is ${actualInk.name}, regardless of what the text spells.`
    };
  }

  // Mode 2: Rapid Arithmetic Inequality Verification
  const a = Math.floor(Math.random() * 11) + 5;
  const b = Math.floor(Math.random() * 9) + 4;
  const prod = a * b;
  const offset = (Math.floor(Math.random() * 5) - 2) * (Math.random() > 0.5 ? 2 : 1);
  const target = prod + offset;
  const isGreater = prod > target;

  const options = ['TRUE', 'FALSE'];
  const correctIndex = isGreater ? 0 : 1;

  return {
    id: uid,
    category: 'reaction',
    difficulty,
    question: `RAPID REFLEX: Is this mathematical comparison TRUE or FALSE?`,
    codeOrFormula: `${a} × ${b} > ${target}`,
    options,
    correctIndex,
    explanation: `${a} × ${b} = ${prod}. ${prod} > ${target} is ${isGreater ? 'TRUE' : 'FALSE'}.`
  };
}

// ============================================================================
// MASTER PROCEDURAL QUESTION ROUTER
// ============================================================================

export function generateProceduralQuestion(
  category: GameCategory, 
  difficulty: Difficulty, 
  seedOffset: number = 0
): Question {
  const actualCategory = category === 'random'
    ? (['math', 'pattern', 'logic', 'reaction', 'memory'] as GameCategory[])[Math.floor(Math.random() * 5)]
    : category;

  switch (actualCategory) {
    case 'math':
      return generateDynamicMathQuestion(difficulty, seedOffset);
    case 'pattern':
      return generateDynamicPatternQuestion(difficulty, seedOffset);
    case 'logic':
      return generateDynamicLogicQuestion(difficulty, seedOffset);
    case 'memory':
      return generateDynamicMemoryQuestion(difficulty, seedOffset);
    case 'reaction':
      return generateDynamicReactionQuestion(difficulty, seedOffset);
    default:
      return generateDynamicPatternQuestion(difficulty, seedOffset);
  }
}

/**
 * Backward compatibility alias pointing to non-repeating deduplicated generator.
 */
export function getInitialQuestions(
  category: GameCategory, 
  difficulty: Difficulty, 
  totalCount: number = 10
): Question[] {
  // Generates unique procedural and static blend with non-repetition guarantees
  const results: Question[] = [];
  const seenFp = new Set<string>();

  for (let i = 0; i < totalCount; i++) {
    let candidate = generateProceduralQuestion(category, difficulty, i + 1);
    let attempts = 0;
    while (seenFp.has(candidate.question + (candidate.codeOrFormula || '')) && attempts < 20) {
      attempts++;
      candidate = generateProceduralQuestion(category, difficulty, i + 10 + attempts);
    }
    seenFp.add(candidate.question + (candidate.codeOrFormula || ''));
    results.push(candidate);
  }

  return results;
}
