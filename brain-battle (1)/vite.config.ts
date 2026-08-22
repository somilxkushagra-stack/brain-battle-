import { GoogleGenAI, Type } from '@google/genai';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import dotenv from 'dotenv';
import path from 'path';
import { defineConfig, Plugin } from 'vite';

dotenv.config();

function geminiDevApiPlugin(): Plugin {
  return {
    name: 'gemini-dev-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/generate-question' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk: Buffer) => { body += chunk; });
          req.on('end', async () => {
            try {
              const { category = 'pattern', difficulty = 'medium', roundNumber = 1 } = JSON.parse(body || '{}');
              
              if (!process.env.GEMINI_API_KEY) {
                res.statusCode = 503;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: false, error: 'GEMINI_API_KEY not configured' }));
                return;
              }

              const ai = new GoogleGenAI({
                apiKey: process.env.GEMINI_API_KEY,
                httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
              });

              const prompt = `You are the AI Game Master for "BRAIN BATTLE", a futuristic brain challenge arena.
Generate 1 unique, clever question for the category "${category}" at difficulty "${difficulty}" for round ${roundNumber}.

Respond strictly in JSON according to this schema.`;

              const response = await ai.models.generateContent({
                model: 'gemini-3.7-flash',
                contents: prompt,
                config: {
                  responseMimeType: 'application/json',
                  responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                      question: { type: Type.STRING },
                      codeOrFormula: { type: Type.STRING },
                      options: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: 'Exactly 4 distinct multiple choice options'
                      },
                      correctIndex: { type: Type.INTEGER },
                      explanation: { type: Type.STRING }
                    },
                    required: ['question', 'options', 'correctIndex', 'explanation']
                  }
                }
              });

              const text = response.text;
              const data = JSON.parse(text || '{}');
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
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
              }));
            } catch (err: unknown) {
              const error = err as Error;
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: error?.message || 'Server error' }));
            }
          });
          return;
        }

        if (req.url === '/api/analyze-performance' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk: Buffer) => { body += chunk; });
          req.on('end', async () => {
            try {
              const parsed = JSON.parse(body || '{}');
              
              if (!process.env.GEMINI_API_KEY) {
                res.statusCode = 503;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: false, error: 'GEMINI_API_KEY not configured' }));
                return;
              }

              const ai = new GoogleGenAI({
                apiKey: process.env.GEMINI_API_KEY,
                httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
              });

              const prompt = `You are the AI Game Master evaluating a player's performance in "BRAIN BATTLE".
Stats:
- Total Score: ${parsed.score}
- Accuracy: ${parsed.accuracy}% (${parsed.correctCount}/${parsed.totalRounds} correct)
- Best Streak: ${parsed.maxStreak}x
- Average Response Time: ${parsed.avgResponseTime}s
- Category Performance: ${JSON.stringify(parsed.categoryStats)}

Provide a sharp, futuristic, and encouraging AI performance diagnostic report.`;

              const response = await ai.models.generateContent({
                model: 'gemini-3.7-flash',
                contents: prompt,
                config: {
                  responseMimeType: 'application/json',
                  responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                      summary: { type: Type.STRING },
                      strongestSkill: { type: Type.STRING },
                      weakestSkill: { type: Type.STRING },
                      coachingTip: { type: Type.STRING },
                      brainRank: { type: Type.STRING }
                    },
                    required: ['summary', 'strongestSkill', 'weakestSkill', 'coachingTip', 'brainRank']
                  }
                }
              });

              const text = response.text;
              const data = JSON.parse(text || '{}');
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, analysis: data }));
            } catch (err: unknown) {
              const error = err as Error;
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: error?.message || 'Server error' }));
            }
          });
          return;
        }

        next();
      });
    }
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), geminiDevApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
