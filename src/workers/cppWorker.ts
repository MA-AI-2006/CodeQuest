/// <reference lib="webworker" />
import { WASI, File, OpenFile, ConsoleStdout, PreopenDirectory } from '@bjorn3/browser_wasi_shim';

type ClangRunOptions = {
  stderr?: (bytes: Uint8Array | null) => void;
  fetchProgress?: (event: { totalLength: number; doneLength: number }) => void;
};

type ClangCommands = {
  'clang++': (
    args: string[],
    files: Record<string, string | Uint8Array>,
    options?: ClangRunOptions
  ) => Promise<Record<string, Uint8Array>>;
};

let clangModulePromise: Promise<ClangCommands> | null = null;

async function ensureClang(): Promise<ClangCommands> {
  if (clangModulePromise) return clangModulePromise;

  clangModulePromise = (async () => {
    self.postMessage({
      type: 'status',
      phase: 'loading',
      message: 'Loading WebAssembly C++ (Clang/LLVM) compiler toolchain...',
    });

    const bundleUrl = `${self.location.origin}/yowasp-clang/bundle.js`;
    const mod = (await import(/* @vite-ignore */ bundleUrl)) as {
      commands: ClangCommands;
    };

    self.postMessage({
      type: 'status',
      phase: 'ready',
      message: 'WebAssembly C++ (Clang++) compiler ready.',
    });
    return mod.commands;
  })().catch((err) => {
    clangModulePromise = null;
    const message = err instanceof Error ? err.message : String(err);
    self.postMessage({
      type: 'status',
      phase: 'error',
      message: `Failed to load C++ compiler: ${message}`,
    });
    throw err;
  });

  return clangModulePromise;
}

function formatClangErrors(rawStderr: string): string {
  const clean = rawStderr.trim();
  if (!clean) return 'C++ compilation failed.';
  return clean;
}

self.onmessage = async (event: MessageEvent) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;

  if (data.type === 'warmup') {
    try {
      const commands = await ensureClang();
      // Trigger lazy Wasm download + resource unpack during warmup with minimal program
      await commands['clang++'](
        ['warmup.cpp', '-o', 'warmup.wasm', '-fno-exceptions'],
        { 'warmup.cpp': 'int main() { return 0; }' },
        {
          fetchProgress: (ev) => {
            if (ev.totalLength > 0) {
              const percent = Math.min(100, Math.round((ev.doneLength / ev.totalLength) * 100));
              self.postMessage({
                type: 'progress',
                percent,
                message: `Downloading C++ Wasm compiler (${percent}%)...`,
              });
            }
          },
        }
      );
      self.postMessage({
        type: 'status',
        phase: 'ready',
        message: 'C++ (Clang++ Wasm) compiler warmed up and ready!',
      });
    } catch {
      // ignore warmup errors; real run reports clearly
    }
    return;
  }

  if (data.type === 'run') {
    const { id, code, harnessCode } = data as {
      id: string;
      code: string;
      harnessCode?: string;
    };
    const started = performance.now();

    try {
      const commands = await ensureClang();

      // If a challenge supplies a harnessCode (containing its own int main() that invokes player's function/class)
      // and player's code does not already define int main, append the harness cleanly.
      let sourceToCompile = code;
      const hasMain = /\bint\s+main\s*\(/.test(code);
      if (harnessCode && harnessCode.trim() && !hasMain) {
        sourceToCompile = `${code}\n\n// --- CodeQuest Validator ---\n${harnessCode}`;
      }

      const dec = new TextDecoder('utf-8', { fatal: false });
      let compileStderr = '';
      let outFiles: Record<string, Uint8Array>;

      try {
        outFiles = await commands['clang++'](
          ['main.cpp', '-o', 'main.wasm', '-std=c++20', '-O1', '-fno-exceptions'],
          { 'main.cpp': sourceToCompile },
          {
            stderr: (bytes) => {
              if (bytes) {
                compileStderr += dec.decode(bytes, { stream: true });
              }
            },
            fetchProgress: (ev) => {
              if (ev.totalLength > 0) {
                const percent = Math.min(100, Math.round((ev.doneLength / ev.totalLength) * 100));
                self.postMessage({
                  type: 'progress',
                  percent,
                  message: `Downloading C++ Wasm compiler (${percent}%)...`,
                });
              }
            },
          }
        );
        compileStderr += dec.decode();
      } catch (compileErr: unknown) {
        compileStderr += dec.decode();
        const fallbackMsg = compileErr instanceof Error ? compileErr.message : String(compileErr);
        const formatted = formatClangErrors(compileStderr || fallbackMsg);
        self.postMessage({
          type: 'result',
          id,
          result: {
            ok: false,
            language: 'cpp',
            stdout: '',
            harnessStdout: '',
            stderr: formatted,
            error: formatted,
            phase: 'compile',
            durationMs: Math.round(performance.now() - started),
          },
        });
        return;
      }

      const wasmBinary = outFiles['main.wasm'];
      if (!wasmBinary) {
        self.postMessage({
          type: 'result',
          id,
          result: {
            ok: false,
            language: 'cpp',
            stdout: '',
            harnessStdout: '',
            stderr: compileStderr || 'Compiler did not emit main.wasm binary.',
            error: compileStderr || 'Compiler did not emit main.wasm binary.',
            phase: 'compile',
            durationMs: Math.round(performance.now() - started),
          },
        });
        return;
      }

      // Execute compiled WASI binary in browser WASI shim
      let rawStdout = '';
      let rawStderr = '';
      const stdoutDec = new TextDecoder('utf-8', { fatal: false });
      const stderrDec = new TextDecoder('utf-8', { fatal: false });

      const fds = [
        new OpenFile(new File([])),
        new ConsoleStdout((buf) => {
          rawStdout += stdoutDec.decode(buf, { stream: true });
        }),
        new ConsoleStdout((buf) => {
          rawStderr += stderrDec.decode(buf, { stream: true });
        }),
        new PreopenDirectory('.', new Map()),
      ];

      const wasi = new WASI(['main.wasm'], [], fds);
      const wasmModule = await WebAssembly.compile(wasmBinary as BufferSource);
      const instance = await WebAssembly.instantiate(wasmModule, {
        wasi_snapshot_preview1: wasi.wasiImport,
      });

      const exitCode = wasi.start(instance as unknown as Parameters<WASI['start']>[0]);
      rawStdout += stdoutDec.decode();
      rawStderr += stderrDec.decode();

      // Split any validator marker output (__CQ_HARNESS__...) from player stdout
      let playerStdout = rawStdout;
      let harnessStdout = '';
      const markerIdx = rawStdout.indexOf('__CQ_HARNESS__:');
      if (markerIdx !== -1) {
        playerStdout = rawStdout.slice(0, markerIdx);
        harnessStdout = rawStdout.slice(markerIdx);
      }

      const ok = exitCode === 0;
      self.postMessage({
        type: 'result',
        id,
        result: {
          ok,
          language: 'cpp',
          stdout: playerStdout,
          harnessStdout,
          stderr: [compileStderr.trim(), rawStderr.trim()].filter(Boolean).join('\n'),
          error: ok ? null : rawStderr.trim() || `Program exited with non-zero code ${exitCode}.`,
          phase: ok ? 'success' : 'runtime',
          durationMs: Math.round(performance.now() - started),
        },
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      self.postMessage({
        type: 'result',
        id,
        result: {
          ok: false,
          language: 'cpp',
          stdout: '',
          harnessStdout: '',
          stderr: msg,
          error: msg,
          phase: 'runtime',
          durationMs: Math.round(performance.now() - started),
        },
      });
    }
  }
};
