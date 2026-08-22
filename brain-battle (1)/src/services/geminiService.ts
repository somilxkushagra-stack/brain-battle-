import { AIAnalysisResult, Difficulty, GameCategory, GameStats, Question } from '../types/game';
import { generateProceduralQuestion } from '../data/questionBank';
import { getQuestionFingerprint, QuestionDeduplicator } from './questionService';

/**
 * Fetch dynamic AI Question from server with deduplication
 */
export async function fetchAIQuestion(
  category: GameCategory,
  difficulty: Difficulty,
  roundNumber: number
): Promise<Question> {
  try {
    const res = await fetch('/api/generate-question', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category, difficulty, roundNumber })
    });

    if (!res.ok) {
      throw new Error(`API status ${res.status}`);
    }

    const data = await res.json();
    if (data.success && data.question) {
      const q: Question = data.question;
      const fp = getQuestionFingerprint(q);
      QuestionDeduplicator.markSeen(fp);
      return q;
    }
    throw new Error(data.error || 'Failed to parse AI question');
  } catch {
    // Graceful procedural fallback
    const fallback = generateProceduralQuestion(category, difficulty, roundNumber);
    QuestionDeduplicator.markSeen(getQuestionFingerprint(fallback));
    return fallback;
  }
}

/**
 * Fetch dynamic AI Performance Analysis from server
 */
export async function fetchAIAnalysis(stats: GameStats): Promise<AIAnalysisResult> {
  const accuracy = Math.round((stats.correctAnswers / stats.totalRounds) * 100);
  const avgResponseTime = stats.responseTimes.length > 0
    ? Number((stats.responseTimes.reduce((a, b) => a + b, 0) / stats.responseTimes.length).toFixed(2))
    : 3.0;

  try {
    const res = await fetch('/api/analyze-performance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        score: stats.score,
        accuracy,
        correctCount: stats.correctAnswers,
        totalRounds: stats.totalRounds,
        maxStreak: stats.maxStreak,
        avgResponseTime,
        categoryStats: stats.categoryStats
      })
    });

    if (!res.ok) {
      throw new Error(`API status ${res.status}`);
    }

    const data = await res.json();
    if (data.success && data.analysis) {
      return data.analysis;
    }
    throw new Error(data.error || 'Failed to parse analysis');
  } catch {
    // Intelligent algorithmic fallback based on player metrics
    let rank = 'Neural Novice';
    if (stats.score > 8000) rank = 'Quantum Overmind ⚡';
    else if (stats.score > 5000) rank = 'Synaptic Prodigy 🧠';
    else if (stats.score > 2500) rank = 'Cyber Tactician ⚔️';

    let strongest = 'Pattern Recognition';
    let weakest = 'Reaction Reflex';

    const catScores = Object.entries(stats.categoryStats);
    if (catScores.length > 0) {
      const sorted = catScores.sort((a, b) => (b[1].correct / Math.max(1, b[1].total)) - (a[1].correct / Math.max(1, a[1].total)));
      strongest = sorted[0][0].toUpperCase();
      weakest = sorted[sorted.length - 1][0].toUpperCase();
    }

    return {
      summary: `You scored ${stats.score.toLocaleString()} points with a ${accuracy}% accuracy rate and a peak streak of ×${stats.maxStreak}.`,
      strongestSkill: `${strongest} Cognitive Flow`,
      weakestSkill: `${weakest} Precision under Speed`,
      coachingTip: avgResponseTime < 2.5 
        ? 'Your synaptic reflex speed is elite! Double check multi-step logic before locking in.'
        : 'Focus on pattern rhythm to shave milliseconds off your average response latency.',
      brainRank: rank
    };
  }
}
