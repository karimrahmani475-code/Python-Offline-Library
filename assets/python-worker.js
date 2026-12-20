import { loadPyodide } from "./pyodide/pyodide.mjs";

let pyodideInstance = null;
let initPromise = null;

async function ensurePython() {
  if (pyodideInstance) return pyodideInstance;
  if (!initPromise) {
    initPromise = (async () => {
      const indexURL = new URL("./pyodide/", self.location.href).href;
      pyodideInstance = await loadPyodide({ indexURL });
      pyodideInstance.setStdout({ batched: (message) => self.postMessage({ type: "output", text: message + "\n" }) });
      pyodideInstance.setStderr({ batched: (message) => self.postMessage({ type: "error-output", text: message + "\n" }) });
      self.postMessage({ type: "ready", version: pyodideInstance.version });
      return pyodideInstance;
    })();
  }
  return initPromise;
}

self.onmessage = async (event) => {
  const data = event.data || {};
  if (data.type === "init") {
    try { await ensurePython(); }
    catch (error) { self.postMessage({ type: "fatal", message: String(error && error.message || error) }); }
    return;
  }
  if (data.type !== "run") return;
  try {
    const py = await ensurePython();
    const code = String(data.code || "");
    const lines = Array.isArray(data.inputs) ? data.inputs.map(String) : [];
    const inputProxy = py.toPy(lines);
    py.globals.set("__library_code", code);
    py.globals.set("__library_inputs", inputProxy);
    try {
      await py.runPythonAsync([
        "import builtins as __library_builtins",
        "__library_original_input = __library_builtins.input",
        "def __library_input(prompt=''):",
        "    if prompt:",
        "        print(prompt, end='', flush=True)",
        "    if not __library_inputs:",
        "        raise EOFError('ورودی کافی نیست؛ برای هر input() یک خط در بخش ورودی‌ها بنویس.')",
        "    return __library_inputs.pop(0)",
        "__library_builtins.input = __library_input",
        "try:",
        "    exec(compile(__library_code, '<student-code>', 'exec'), {'__name__': '__main__'})",
        "finally:",
        "    __library_builtins.input = __library_original_input",
        "    import sys as __library_sys",
        "    __library_sys.stdout.flush()",
        "    __library_sys.stderr.flush()"
      ].join("\n"));
      self.postMessage({ type: "finished" });
    } finally {
      py.globals.delete("__library_code");
      py.globals.delete("__library_inputs");
      inputProxy.destroy();
    }
  } catch (error) {
    self.postMessage({ type: "run-error", message: String(error && error.message || error) });
  }
};
