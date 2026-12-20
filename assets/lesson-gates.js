/* Shared completion requirements for all 95 detailed Python lessons.
   Project/exercise checkboxes are learner attestations, not automatic code grading. */
(function () {
  "use strict";

  const STORAGE_KEY = "pythonLibraryLessonTasks";

  function readAllTasks() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return value && typeof value === "object" && !Array.isArray(value) ? value : {};
    } catch (_) {
      return {};
    }
  }

  function writeTask(lessonNumber, taskKey, checked) {
    const all = readAllTasks();
    const current = all[String(lessonNumber)] && typeof all[String(lessonNumber)] === "object"
      ? all[String(lessonNumber)] : {};
    current[taskKey] = Boolean(checked);
    all[String(lessonNumber)] = current;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch (_) {
      if (typeof toast === "function") toast("ذخیره تمرین‌ها در مرورگر ممکن نشد؛ فضای ذخیره‌سازی را بررسی کن.");
    }
    return current;
  }

  function mountRequirements(lessonNumber) {
    const content = document.getElementById("lessonContent");
    if (!content || content.querySelector("[data-task-gate]")) return;

    const completion = content.querySelector(".lesson-completion");
    const completeButton = content.querySelector("#completeDetailedLesson, #completeLesson");
    if (!completion || !completeButton) return;

    const saved = readAllTasks()[String(lessonNumber)] || {};
    const items = [
      ["projectOne", "پروژه اول را در VS Code از نو نوشته و اجرا کرده‌ام."],
      ["projectTwo", "پروژه دوم را در VS Code از نو نوشته و اجرا کرده‌ام."],
      ["exercises", "تمرین‌های عملی و پرسش‌های مفهومی این درس را حل کرده‌ام."]
    ];

    const panel = document.createElement("div");
    panel.className = "lesson-task-gate";
    panel.setAttribute("data-task-gate", String(lessonNumber));

    const heading = document.createElement("h3");
    heading.textContent = "چک‌لیست الزامی پیش از تکمیل درس";
    panel.appendChild(heading);

    const intro = document.createElement("p");
    intro.className = "lesson-task-intro";
    intro.textContent = "هر سه مورد را پس از انجام واقعی کار علامت بزن. این چک‌لیست خوداظهاری است؛ برنامه کد پروژه‌ها را به‌صورت خودکار ارزیابی نمی‌کند.";
    panel.appendChild(intro);

    const checklist = document.createElement("div");
    checklist.className = "lesson-task-list";

    items.forEach(([key, labelText]) => {
      const label = document.createElement("label");
      label.className = "lesson-task-item";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = Boolean(saved[key]);
      input.setAttribute("data-task-key", key);
      const text = document.createElement("span");
      text.textContent = labelText;
      label.append(input, text);
      checklist.appendChild(label);
    });

    panel.appendChild(checklist);

    const status = document.createElement("p");
    status.className = "lesson-task-status";
    status.setAttribute("aria-live", "polite");
    panel.appendChild(status);

    completion.insertBefore(panel, completeButton);

    const submitButton = content.querySelector("#submitDetailedQuiz");
    let quizPassed = false;

    function refresh() {
      const checks = Array.from(panel.querySelectorAll('input[type="checkbox"]'));
      const doneCount = checks.filter(input => input.checked).length;
      const allDone = doneCount === items.length;
      status.textContent = "وضعیت چک‌لیست: " + doneCount + " از ۳ مورد انجام شده است.";
      completeButton.disabled = !(quizPassed && allDone);
      const hint = content.querySelector("#completionHint");
      if (hint) {
        if (!quizPassed) hint.textContent = "ابتدا آزمون پایان درس را با حداقل ۷۰ امتیاز قبول شو.";
        else if (!allDone) hint.textContent = "برای بازشدن درس بعدی، هر دو پروژه و تمام تمرین‌ها را تکمیل و علامت بزن.";
        else hint.textContent = "آزمون قبول شده و چک‌لیست کامل است؛ اکنون می‌توانی درس را تکمیل کنی.";
      }
    }

    checklist.addEventListener("change", event => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || input.type !== "checkbox") return;
      writeTask(lessonNumber, input.dataset.taskKey, input.checked);
      refresh();
    });

    if (submitButton && typeof submitButton.onclick === "function") {
      const originalSubmit = submitButton.onclick;
      submitButton.onclick = async function (event) {
        await originalSubmit.call(this, event);
        quizPassed = !completeButton.disabled;
        refresh();
      };
    }

    refresh();
  }

  const previousOpenLesson = window.openLesson;
  if (typeof previousOpenLesson !== "function") return;

  window.openLesson = function (lessonNumber) {
    const result = previousOpenLesson.apply(this, arguments);
    window.setTimeout(() => mountRequirements(Number(lessonNumber)), 0);
    return result;
  };
})();
