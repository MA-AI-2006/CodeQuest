/// <reference lib="webworker" />

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    get: (name: string) => unknown;
    set: (name: string, value: unknown) => void;
  };
}

let pyodideInstance: PyodideInstance | null = null;
let initPromise: Promise<PyodideInstance> | null = null;

async function ensurePyodide(): Promise<PyodideInstance> {
  if (pyodideInstance) return pyodideInstance;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    self.postMessage({
      type: 'status',
      phase: 'loading',
      message: 'Loading Python (Pyodide) WebAssembly runtime...',
    });

    const baseUrl = `${self.location.origin}/pyodide/`;
    // Dynamic ESM import from our local Express static route
    const pyodideModule = (await import(
      /* @vite-ignore */ `${baseUrl}pyodide.mjs`
    )) as {
      loadPyodide: (opts: { indexURL: string }) => Promise<PyodideInstance>;
    };

    const instance = await pyodideModule.loadPyodide({
      indexURL: baseUrl,
    });

    pyodideInstance = instance;
    self.postMessage({
      type: 'status',
      phase: 'ready',
      message: 'Python (Pyodide) runtime ready.',
    });
    return instance;
  })().catch((err) => {
    initPromise = null;
    const message = err instanceof Error ? err.message : String(err);
    self.postMessage({
      type: 'status',
      phase: 'error',
      message: `Failed to load Pyodide: ${message}`,
    });
    throw err;
  });

  return initPromise;
}

self.onmessage = async (event: MessageEvent) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;

  if (data.type === 'warmup') {
    try {
      await ensurePyodide();
    } catch {
      // Status already posted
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
      const py = await ensurePyodide();

      // Pass code strings safely via globals rather than string interpolation
      py.globals.set('__cq_user_code', code);
      py.globals.set('__cq_harness_code', harnessCode || '');

      const runnerScript = `
import io, sys, traceback

__cq_out = io.StringIO()
__cq_err = io.StringIO()
__cq_harness_out = io.StringIO()
__cq_ok = True
__cq_error_msg = ""
__cq_ns = {"__name__": "__main__"}

_orig_stdout = sys.stdout
_orig_stderr = sys.stderr

try:
    sys.stdout = __cq_out
    sys.stderr = __cq_err
    exec(compile(__cq_user_code, "quest.py", "exec"), __cq_ns)
    if __cq_harness_code.strip():
        sys.stdout = __cq_harness_out
        exec(compile(__cq_harness_code, "validator.py", "exec"), __cq_ns)
except Exception:
    __cq_ok = False
    __cq_error_msg = traceback.format_exc()
finally:
    sys.stdout = _orig_stdout
    sys.stderr = _orig_stderr

(__cq_ok, __cq_out.getvalue(), __cq_harness_out.getvalue(), __cq_err.getvalue(), __cq_error_msg)
`;

      const resultProxy = (await py.runPythonAsync(runnerScript)) as {
        toJs?: () => unknown[];
        destroy?: () => void;
      };
      const tuple = typeof resultProxy?.toJs === 'function' ? resultProxy.toJs() : [false, '', '', '', 'Invalid Python result'];
      if (typeof resultProxy?.destroy === 'function') {
        resultProxy.destroy();
      }

      const [ok, stdout, harnessStdout, stderr, errorMsg] = tuple as [
        boolean,
        string,
        string,
        string,
        string,
      ];

      self.postMessage({
        type: 'result',
        id,
        result: {
          ok: Boolean(ok),
          language: 'python',
          stdout: String(stdout ?? ''),
          harnessStdout: String(harnessStdout ?? ''),
          stderr: String(stderr ?? ''),
          error: ok ? null : String(errorMsg || stderr || 'Python execution failed.'),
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
          language: 'python',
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
