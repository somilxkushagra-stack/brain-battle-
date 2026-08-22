import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

/**
 * Endpoint: POST /api/generate-question
 * Generates custom AI Game Master questions using gemini-3.7-flash
 */
app.post('/api/generate-question', async (req, res) => {
  try {
    const { category = 'pattern', difficulty = 'medium', roundNumber = 1 } = req.body;

    const prompt = `You are the AI Game Master for "BRAIN BATTLE", a futuristic brain challenge arena.
Generate 1 unique, high-quality, clever question for the category "${category}" at difficulty "${difficulty}" for round ${roundNumber}.

Categories explanation:
- math: Rapid mental math tricks, algebraic shortcuts, percentages, or sequence calculations.
- logic: Deductive reasoning, truth statements, riddles, or boolean logic.
- pattern: Sequences, number series, visual alphanumeric patterns (e.g., "2 → 6 → 12 → 20 → ?").
- memory: Memorization challenge with a sequence/symbols and a recall question.
- reaction: Rapid reflex, Stroop color-word test, or quick truth verification.

Respond strictly in JSON adhering to this schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING, description: 'Clear question prompt' },
            codeOrFormula: { type: Type.STRING, description: 'Formula, sequence, or formatted puzzle representation' },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Exactly 4 distinct multiple choice options'
            },
            correctIndex: { type: Type.INTEGER, description: '0-based index of correct option (0, 1, 2, or 3)' },
            explanation: { type: Type.STRING, description: 'Short concise futuristic explanation of the solution' }
          },
          required: ['question', 'options', 'correctIndex', 'explanation']
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error('No content returned from AI');
    }

    const data = JSON.parse(text);
    return res.json({
      success: true,
      question: {
        id: `ai-${category}-${difficulty}-${roundNumber}-${Date.now()}`,
        category,
        difficulty,
        question: data.question,
        codeOrFormula: data.codeOrFormula || undefined,
        options: data.options,
        correctIndex: data.correctIndex,
        explanation: data.explanation
      }
    });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : 'Unknown AI generation error';
    return res.status(500).json({
      success: false,
      error: errMsg
    });
  }
});

/**
 * Endpoint: POST /api/analyze-performance
 * Generates personalized AI coaching diagnosis and brain rating
 */
app.post('/api/analyze-performance', async (req, res) => {
  try {
    const { score, accuracy, correctCount, totalRounds, maxStreak, avgResponseTime, categoryStats } = req.body;

    const prompt = `You are the AI Game Master evaluating a player's performance in "BRAIN BATTLE".
Stats:
- Total Score: ${score}
- Accuracy: ${accuracy}% (${correctCount}/${totalRounds} correct)
- Best Streak: ${maxStreak}x
- Average Response Time: ${avgResponseTime}s
- Category Performance: ${JSON.stringify(categoryStats)}

Provide an insightful, futuristic, sharp, and encouraging AI performance diagnostic report.
Adhere strictly to the JSON schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: '1-2 sentence high-impact summary analysis' },
            strongestSkill: { type: Type.STRING, description: 'Player greatest cognitive strength demonstrated' },
            weakestSkill: { type: Type.STRING, description: 'Cognitive area needing optimization' },
            coachingTip: { type: Type.STRING, description: '1 practical neural training tip for next battle' },
            brainRank: { type: Type.STRING, description: 'Futuristic title like Quantum Overmind, Synaptic Ninja, Cyber Prodigy' }
          },
          required: ['summary', 'strongestSkill', 'weakestSkill', 'coachingTip', 'brainRank']
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error('No content returned from AI');
    }

    const data = JSON.parse(text);
    return res.json({
      success: true,
      analysis: data
    });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : 'Unknown AI analysis error';
    return res.status(500).json({
      success: false,
      error: errMsg
    });
  }
});

// Serve Vite build in production
app.use(express.static(path.join(__dirname, 'dist')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`BRAIN BATTLE server running on http://localhost:${PORT}`);
});
