import type { CodeExecutionResult, ProgrammingLanguage } from '../types/game';

export interface RuntimeStatus {
  phase: 'idle' | 'loading' | 'ready' | 'error';
  message: string;
  progressPercent?: number;
}

type StatusListener = (lang: ProgrammingLanguage, status: RuntimeStatus) => void;

class CodeExecutorService {
  private pythonWorker: Worker | null = null;
  private cppWorker: Worker | null = null;
  private pythonReady = false;
  private cppReady = false;
  private listeners = new Set<StatusListener>();
  private statuses: Record<ProgrammingLanguage, RuntimeStatus> = {
    python: { phase: 'idle', message: 'Python (Pyodide) initializes on first run.' },
    cpp: { phase: 'idle', message: 'C++ (Wasm Clang++) initializes on first run.' },
  };

  subscribe(listener: StatusListener): () => void {
    this.listeners.add(listener);
    listener('python', this.statuses.python);
    listener('cpp', this.statuses.cpp);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private updateStatus(lang: ProgrammingLanguage, status: RuntimeStatus) {
    this.statuses[lang] = status;
    for (const listener of this.listeners) {
      listener(lang, status);
    }
  }

  private createWorker(lang: ProgrammingLanguage): Worker {
    if (lang === 'python') {
      return new Worker(new URL('../workers/pythonWorker.ts', import.meta.url), {
        type: 'module',
      });
    }
    return new Worker(new URL('../workers/cppWorker.ts', import.meta.url), {
      type: 'module',
    });
  }

  private getOrCreateWorker(lang: ProgrammingLanguage): Worker {
    if (lang === 'python') {
      if (!this.pythonWorker) {
        this.pythonWorker = this.createWorker('python');
        this.attachStatusHandler('python', this.pythonWorker);
      }
      return this.pythonWorker;
    }
    if (!this.cppWorker) {
      this.cppWorker = this.createWorker('cpp');
      this.attachStatusHandler('cpp', this.cppWorker);
    }
    return this.cppWorker;
  }

  private attachStatusHandler(lang: ProgrammingLanguage, worker: Worker) {
    worker.addEventListener('message', (ev: MessageEvent) => {
      const msg = ev.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'status') {
        if (msg.phase === 'ready') {
          if (lang === 'python') this.pythonReady = true;
          else this.cppReady = true;
        }
        this.updateStatus(lang, {
          phase: msg.phase,
          message: msg.message,
        });
      } else if (msg.type === 'progress') {
        this.updateStatus(lang, {
          phase: 'loading',
          message: msg.message,
          progressPercent: msg.percent,
        });
      }
    });
  }

  warmup(lang: ProgrammingLanguage) {
    const worker = this.getOrCreateWorker(lang);
    worker.postMessage({ type: 'warmup' });
  }

  private terminateWorker(lang: ProgrammingLanguage) {
    if (lang === 'python' && this.pythonWorker) {
      this.pythonWorker.terminate();
      this.pythonWorker = null;
      this.pythonReady = false;
      this.updateStatus('python', {
        phase: 'idle',
        message: 'Python worker reset after timeout.',
      });
    } else if (lang === 'cpp' && this.cppWorker) {
      this.cppWorker.terminate();
      this.cppWorker = null;
      this.cppReady = false;
      this.updateStatus('cpp', {
        phase: 'idle',
        message: 'C++ worker reset after timeout.',
      });
    }
  }

  async execute(
    lang: ProgrammingLanguage,
    code: string,
    harnessCode?: string
  ): Promise<CodeExecutionResult> {
    const worker = this.getOrCreateWorker(lang);
    const id = `${lang}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    // Allow longer timeout if first-time Wasm/Pyodide download is still warming up
    const isAlreadyReady = lang === 'python' ? this.pythonReady : this.cppReady;
    const timeoutMs = isAlreadyReady ? 6000 : lang === 'cpp' ? 45000 : 25000;
    const started = performance.now();

    return new Promise<CodeExecutionResult>((resolve) => {
      let settled = false;

      const timer = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        worker.removeEventListener('message', onMessage);
        this.terminateWorker(lang);
        resolve({
          ok: false,
          language: lang,
          stdout: '',
          harnessStdout: '',
          stderr: `Execution exceeded ${(timeoutMs / 1000).toFixed(1)}s limit.`,
          error:
            `Execution timed out after ${(timeoutMs / 1000).toFixed(1)} seconds! Check your loop condition — it looks like your code may have an infinite loop.`,
          phase: 'timeout',
          durationMs: Math.round(performance.now() - started),
        });
      }, timeoutMs);

      const onMessage = (ev: MessageEvent) => {
        const msg = ev.data;
        if (!msg || typeof msg !== 'object') return;
        if (msg.type === 'result' && msg.id === id) {
          if (settled) return;
          settled = true;
          window.clearTimeout(timer);
          worker.removeEventListener('message', onMessage);
          resolve(msg.result as CodeExecutionResult);
        }
      };

      worker.addEventListener('message', onMessage);
      worker.postMessage({ type: 'run', id, code, harnessCode });
    });
  }
}

export const codeExecutor = new CodeExecutorService();
