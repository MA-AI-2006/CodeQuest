import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import type { Request, Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

type HintLevel = '1' | '2' | '3' | 'solution' | 'explain_error' | 'chat';

interface CodeBuddyRequestBody {
  language?: string;
  worldTitle?: string;
  lessonTitle?: string;
  challengeTitle?: string;
  challengeObjective?: string;
  playerCode?: string;
  executionOutput?: string;
  executionError?: string;
  hintLevel?: string;
  previousHints?: string[];
  userMessage?: string;
  experienceLevel?: string;
}

const VALID_HINT_LEVELS = new Set<HintLevel>([
  '1',
  '2',
  '3',
  'solution',
  'explain_error',
  'chat',
]);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildHintInstruction(hintLevel: HintLevel): string {
  switch (hintLevel) {
    case '1':
      return 'MODE: HINT 1 (Small Clue). Give a gentle, 2-3 sentence clue pointing in the right direction without writing the answer code.';
    case '2':
      return 'MODE: HINT 2 (Concept Explanation). Explain the relevant programming concept clearly with a quick everyday analogy, and show a tiny unrelated syntax example if helpful, without solving the exact challenge.';
    case '3':
      return 'MODE: HINT 3 (Logic Walkthrough). Break down the exact step-by-step logic the player needs to write in 3-4 short steps, leaving the final typing to them.';
    case 'solution':
      return 'MODE: SOLUTION (Requested by Player). Provide the complete, clean, working code solution for the selected language and briefly explain why each line works.';
    case 'explain_error':
      return 'MODE: ERROR EXPLANATION. Translate the compiler or runtime error into warm, beginner-friendly language. Explain what caused it and exactly which line or detail to check, without shaming the player.';
    case 'chat':
    default:
      return 'MODE: COMPANION CHAT. Answer the player question warmly, clearly, and concisely in the context of their current adventure battle. Do not give away the full solution unless they explicitly ask for it.';
  }
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  // Serve Pyodide local runtime files (both dev and production)
  const pyodideDir = path.resolve(__dirname, 'node_modules/pyodide');
  if (fs.existsSync(pyodideDir)) {
    app.use(
      '/pyodide',
      express.static(pyodideDir, {
        maxAge: '1d',
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.wasm')) {
            res.setHeader('Content-Type', 'application/wasm');
          } else if (filePath.endsWith('.mjs') || filePath.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
          }
        },
      })
    );
  }

  // Serve @yowasp/clang Wasm & resource tarball locally
  const clangDir = path.resolve(__dirname, 'node_modules/@yowasp/clang/gen');
  if (fs.existsSync(clangDir)) {
    app.use(
      '/yowasp-clang',
      express.static(clangDir, {
        maxAge: '1d',
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.wasm')) {
            res.setHeader('Content-Type', 'application/wasm');
          } else if (filePath.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
          }
        },
      })
    );
  }

  // Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      geminiConfigured: Boolean(
        process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
      ),
    });
  });

  // Code Buddy AI Tutor Endpoint
  app.post('/api/code-buddy', async (req: Request, res: Response) => {
    try {
      const body = (req.body ?? {}) as CodeBuddyRequestBody;

      const language = body.language === 'cpp' ? 'C++' : 'Python';
      const hintLevelRaw = String(body.hintLevel ?? '1') as HintLevel;
      const hintLevel: HintLevel = VALID_HINT_LEVELS.has(hintLevelRaw) ? hintLevelRaw : '1';

      const worldTitle = String(body.worldTitle ?? 'The Fundamentals Realm').slice(0, 120);
      const lessonTitle = String(body.lessonTitle ?? 'Coding Basics').slice(0, 120);
      const challengeTitle = String(body.challengeTitle ?? 'Battle Challenge').slice(0, 120);
      const challengeObjective = String(body.challengeObjective ?? '').slice(0, 800);
      const playerCode = String(body.playerCode ?? '').slice(0, 4000);
      const executionOutput = String(body.executionOutput ?? '').slice(0, 1200);
      const executionError = String(body.executionError ?? '').slice(0, 1200);
      const experienceLevel = String(body.experienceLevel ?? 'Complete Beginner').slice(0, 60);
      const userMessage = String(body.userMessage ?? '').slice(0, 600);
      const previousHints = Array.isArray(body.previousHints)
        ? body.previousHints.slice(-4).map((h) => String(h).slice(0, 400))
        : [];

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Code Buddy AI requires a Gemini API key configured in Settings > Secrets (GEMINI_API_KEY).',
          code: 'GEMINI_NOT_CONFIGURED',
        });
        return;
      }

      const systemInstruction = [
        'You are Code Buddy, a cheerful, wise, and encouraging little clockwork owl companion in the fantasy programming RPG "CodeQuest".',
        'Speak warmly and concisely like a friendly RPG companion, never condescending, and NEVER shame the player for mistakes.',
        'Keep responses under 140 words unless providing a full solution or step-by-step error fix.',
        'Use markdown inline code or fenced code blocks cleanly for syntax.',
        `Adapt your tone to the player experience level: ${experienceLevel}.`,
        buildHintInstruction(hintLevel),
      ].join('\n');

      const promptParts = [
        `Language: ${language}`,
        `World: ${worldTitle}`,
        `Lesson: ${lessonTitle}`,
        `Challenge: ${challengeTitle}`,
        `Objective: ${challengeObjective}`,
        `Player's Current Code:\n\`\`\`${language === 'C++' ? 'cpp' : 'python'}\n${playerCode || '(empty)'}\n\`\`\``,
      ];

      if (executionOutput) {
        promptParts.push(`Last Program Output:\n${executionOutput}`);
      }
      if (executionError) {
        promptParts.push(`Last Error:\n${executionError}`);
      }
      if (previousHints.length > 0) {
        promptParts.push(`Previous Hints Given:\n- ${previousHints.join('\n- ')}`);
      }
      if (userMessage) {
        promptParts.push(`Player says: "${userMessage}"`);
      }

      let response;
      let lastErr: unknown;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          response = await ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: promptParts.join('\n\n'),
            config: {
              systemInstruction,
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            },
          });
          break;
        } catch (err: unknown) {
          lastErr = err;
          const msg = err instanceof Error ? err.message : String(err);
          const isTransient = msg.includes('503') || msg.includes('429') || msg.includes('UNAVAILABLE');
          if (!isTransient || attempt === 2) {
            throw err;
          }
          await new Promise((r) => setTimeout(r, 600 * Math.pow(2, attempt)));
        }
      }
      if (!response) {
        throw lastErr ?? new Error('No response from Gemini API');
      }

      const reply = (response.text ?? '').trim();
      if (!reply) {
        res.status(502).json({
          error: 'Code Buddy could not generate a response right now. Please try again.',
          code: 'EMPTY_RESPONSE',
        });
        return;
      }

      res.json({ reply, hintLevel });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected server error';
      console.error('Code Buddy API error:', message);
      res.status(500).json({
        error: `Code Buddy ran into an issue: ${message}`,
        code: 'GEMINI_ERROR',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CodeQuest server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start CodeQuest server:', err);
  process.exit(1);
});
