(() => {
  const runButton = document.getElementById("runPythonCode");
  if (!runButton) return;
  const stopButton = document.createElement("button");
  stopButton.type = "button";
  stopButton.className = "secondary-button";
  stopButton.id = "stopPythonCode";
  stopButton.textContent = "توقف اجرا";
  stopButton.disabled = true;
  runButton.insertAdjacentElement("afterend", stopButton);

  const status = document.getElementById("pythonRuntimeStatus");
  const output = document.getElementById("pythonOutput");
  const editor = document.getElementById("codeEditor");
  const inputBox = document.getElementById("pythonInputLines");
  const clearOutput = document.getElementById("clearPythonOutput");
  let worker = null;
  let ready = false;
  let busy = false;
  let pendingRun = null;
  let watchdog = 0;

  function setStatus(message, kind) {
    status.textContent = message;
    status.className = "runtime-status" + (kind ? " " + kind : "");
  }
  function writeOutput(text) {
    if (output.textContent === "هنوز برنامه‌ای اجرا نشده است.") output.textContent = "";
    output.textContent += text;
    output.scrollTop = output.scrollHeight;
  }
  function terminateWorker(message) {
    if (worker) worker.terminate();
    worker = null;
    ready = false;
    busy = false;
    pendingRun = null;
    clearTimeout(watchdog);
    runButton.disabled = false;
    stopButton.disabled = true;
    if (message) setStatus(message, "error");
  }
  function createWorker() {
    if (worker) return;
    if (!("Worker" in window)) {
      setStatus("این مرورگر از Worker پشتیبانی نمی‌کند.", "error");
      return;
    }
    try {
      worker = new Worker(new URL("./assets/python-worker.js", document.baseURI), { type: "module" });
      worker.onmessage = (event) => {
        const data = event.data || {};
        if (data.type === "ready") {
          ready = true;
          setStatus("پایتون آماده است · نسخه " + data.version, "ready");
          if (pendingRun) startPendingRun();
          return;
        }
        if (data.type === "output" || data.type === "error-output") {
          writeOutput(data.text || "");
          return;
        }
        if (data.type === "finished") {
          clearTimeout(watchdog);
          busy = false;
          runButton.disabled = false;
          stopButton.disabled = true;
          setStatus("اجرا پایان یافت", "ready");
          return;
        }
        if (data.type === "run-error") {
          writeOutput("\nخطای اجرا:\n" + data.message + "\n");
          clearTimeout(watchdog);
          busy = false;
          runButton.disabled = false;
          stopButton.disabled = true;
          setStatus("برنامه با خطا پایان یافت", "error");
          return;
        }
        if (data.type === "fatal") {
          writeOutput("\nخطای آماده‌سازی محیط:\n" + data.message + "\n");
          terminateWorker("موتور پایتون در این نسخه نصب نشده است؛ بخش‌های درس و بانک کد همچنان قابل استفاده‌اند.");
        }
      };
      worker.onerror = (event) => {
        writeOutput("\nخطای Worker: " + (event.message || "خطای ناشناخته") + "\n");
        terminateWorker("فایل‌های موتور پایتون پیدا نشد یا بارگذاری نشد؛ یک‌بار فایل setup_pyodide.ps1 را در حالت آنلاین اجرا کن. درس‌ها و بانک کد همچنان قابل استفاده‌اند.");
      };
      setStatus("در حال بارگذاری محیط پایتون…");
      worker.postMessage({ type: "init" });
    } catch (error) {
      terminateWorker("ساخت محیط اجرا ناموفق بود");
      writeOutput(String(error));
    }
  }
  function startPendingRun() {
    if (!worker || !ready || busy || !pendingRun) return;
    const task = pendingRun;
    pendingRun = null;
    output.textContent = "";
    busy = true;
    runButton.disabled = true;
    stopButton.disabled = false;
    setStatus("کد در حال اجرا است…");
    worker.postMessage({ type: "run", code: task.code, inputs: task.inputs });
    watchdog = setTimeout(() => {
      terminateWorker("زمان اجرا تمام شد؛ احتمالاً حلقهٔ بی‌پایان وجود دارد.");
      writeOutput("\nاجرا پس از ۱۲ ثانیه متوقف شد. کد را بررسی کن و دوباره تلاش کن.\n");
    }, 12000);
  }

  runButton.addEventListener("click", () => {
    if (busy) return;
    const code = editor.value;
    if (!code.trim()) {
      setStatus("ابتدا کد پایتون بنویس.", "error");
      return;
    }
    const rawInputs = inputBox.value.replace(/\r\n/g, "\n");
    const inputs = rawInputs.length === 0 ? [] : rawInputs.split("\n");
    pendingRun = { code, inputs };
    if (!worker) createWorker();
    if (!worker) { pendingRun = null; return; }
    if (!ready) {
      setStatus("در حال آماده‌سازی پایتون؛ پس از آماده‌شدن کد اجرا می‌شود.");
      return;
    }
    startPendingRun();
  });
  stopButton.addEventListener("click", () => {
    if (!busy) return;
    terminateWorker("اجرا توسط کاربر متوقف شد");
    writeOutput("\nاجرای برنامه متوقف شد.\n");
  });
  clearOutput.addEventListener("click", () => {
    output.textContent = "خروجی پاک شد.";
  });
})();