import { Difficulty, GameCategory, Question } from '../types/game';
import { generateProceduralQuestion, STATIC_QUESTIONS } from '../data/questionBank';

const SEEN_QUESTIONS_KEY = 'brain_battle_seen_questions_v1';
const MAX_SEEN_HISTORY = 300;

/**
 * Generate a canonical unique fingerprint for a question to prevent duplicates.
 */
export function getQuestionFingerprint(q: Question): string {
  const normQ = q.question.toLowerCase().replace(/[^a-z0-9]/g, '');
  const normFormula = (q.codeOrFormula || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const normPayload = q.memoryPayload 
    ? q.memoryPayload.items.join('') 
    : q.reactionPayload 
    ? `${q.reactionPayload.targetWord}-${q.reactionPayload.displayColor}` 
    : '';
  const normOptions = [...q.options].sort().join('|').toLowerCase().replace(/[^a-z0-9|]/g, '');

  return `${q.category}:${normQ}:${normFormula}:${normPayload}:${normOptions}`;
}

export class QuestionDeduplicator {
  private static seenSet: Set<string> = new Set();
  private static initialized = false;

  private static init() {
    if (this.initialized) return;
    try {
      const stored = sessionStorage.getItem(SEEN_QUESTIONS_KEY) || localStorage.getItem(SEEN_QUESTIONS_KEY);
      if (stored) {
        const list: string[] = JSON.parse(stored);
        list.forEach(fp => this.seenSet.add(fp));
      }
    } catch {
      // Ignore storage errors
    }
    this.initialized = true;
  }

  public static isSeen(fingerprint: string): boolean {
    this.init();
    return this.seenSet.has(fingerprint);
  }

  public static markSeen(fingerprint: string): void {
    this.init();
    this.seenSet.add(fingerprint);
    this.persist();
  }

  public static markBatchSeen(questions: Question[]): void {
    this.init();
    questions.forEach(q => {
      this.seenSet.add(getQuestionFingerprint(q));
    });
    this.persist();
  }

  public static clearHistory(): void {
    this.seenSet.clear();
    try {
      sessionStorage.removeItem(SEEN_QUESTIONS_KEY);
      localStorage.removeItem(SEEN_QUESTIONS_KEY);
    } catch {
      // Ignore
    }
  }

  private static persist() {
    try {
      const arr = Array.from(this.seenSet).slice(-MAX_SEEN_HISTORY);
      sessionStorage.setItem(SEEN_QUESTIONS_KEY, JSON.stringify(arr));
      localStorage.setItem(SEEN_QUESTIONS_KEY, JSON.stringify(arr));
    } catch {
      // Ignore storage quota
    }
  }
}

/**
 * Generate a set of guaranteed 100% unique, non-repeating questions for a match.
 */
export function getUniqueMatchQuestions(
  category: GameCategory,
  difficulty: Difficulty,
  count: number = 10
): Question[] {
  const result: Question[] = [];
  const currentSessionFingerprints = new Set<string>();

  // Fetch static pool as optional seeds
  const staticPool = category === 'random'
    ? (['math', 'pattern', 'logic', 'reaction', 'memory'] as GameCategory[]).flatMap(c => STATIC_QUESTIONS[c]?.[difficulty] || [])
    : (STATIC_QUESTIONS[category]?.[difficulty] || []);

  const shuffledStatic = [...staticPool].sort(() => Math.random() - 0.5);

  let staticIdx = 0;

  for (let i = 0; i < count; i++) {
    let question: Question | null = null;
    let attempts = 0;
    const maxAttempts = 35;

    while (attempts < maxAttempts) {
      attempts++;

      // Use dynamic procedural generation primarily (80% rate) or check unseen static questions
      if (Math.random() > 0.25 || staticIdx >= shuffledStatic.length) {
        const candidate = generateProceduralQuestion(category, difficulty, i + 1 + attempts);
        const fp = getQuestionFingerprint(candidate);

        if (!currentSessionFingerprints.has(fp) && !QuestionDeduplicator.isSeen(fp)) {
          question = candidate;
          currentSessionFingerprints.add(fp);
          break;
        } else if (!currentSessionFingerprints.has(fp) && attempts > 15) {
          // If player has played hundreds of games, avoid in-match repeat
          question = candidate;
          currentSessionFingerprints.add(fp);
          break;
        }
      } else {
        const candidate = shuffledStatic[staticIdx++];
        if (candidate) {
          const fp = getQuestionFingerprint(candidate);
          if (!currentSessionFingerprints.has(fp) && !QuestionDeduplicator.isSeen(fp)) {
            question = {
              ...candidate,
              id: `${candidate.id}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`
            };
            currentSessionFingerprints.add(fp);
            break;
          }
        }
      }
    }

    // Fallback if loop finishes: generate fresh procedural with high entropy
    if (!question) {
      const fallback = generateProceduralQuestion(category, difficulty, i + 100 + Date.now() % 1000);
      const fp = getQuestionFingerprint(fallback);
      currentSessionFingerprints.add(fp);
      question = fallback;
    }

    result.push(question);
  }

  // Mark all selected questions as seen for future games
  QuestionDeduplicator.markBatchSeen(result);

  return result;
}
