/* Shared completion requirements for all 100 detailed Python lessons.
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

  function writeQuizResult(lessonNumber, score) {
    const all = readAllTasks();
    const current = all[String(lessonNumber)] && typeof all[String(lessonNumber)] === "object"
      ? all[String(lessonNumber)] : {};
    current.quizScore = Number(score);
    current.quizPassed = Number(score) >= 70;
    current.quizAttempts = Array.isArray(current.quizAttempts) ? current.quizAttempts : [];
    current.quizAttempts.push({
      score: Number(score),
      passed: Number(score) >= 70,
      at: new Date().toISOString()
    });
    current.quizAttempts = current.quizAttempts.slice(-10);
    all[String(lessonNumber)] = current;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(all)); } catch (_) {}
  }

  function getLessonTaskSummary(lessonNumber) {
    const task = readAllTasks()[String(lessonNumber)] || {};
    return {
      projectOne: Boolean(task.projectOne),
      projectTwo: Boolean(task.projectTwo),
      exercises: Boolean(task.exercises),
      quizPassed: Boolean(task.quizPassed),
      quizScore: Number.isFinite(Number(task.quizScore)) ? Number(task.quizScore) : null
    };
  }

  function renderProgressReport() {
    const root = document.getElementById("taskProgressReport");
    if (!root || !Array.isArray(window.lessons) && typeof lessons === "undefined") return;
    const all = readAllTasks();
    const rows = Array.isArray(lessons) ? lessons : [];
    let p1 = 0, p2 = 0, ex = 0, quizzes = 0, attempts = 0, scoreTotal = 0, scoredAttempts = 0;
    rows.forEach((_, index) => {
      const t = all[String(index + 1)] || {};
      if (t.projectOne) p1++;
      if (t.projectTwo) p2++;
      if (t.exercises) ex++;
      if (t.quizPassed) quizzes++;
      const history = Array.isArray(t.quizAttempts) ? t.quizAttempts : [];
      attempts += history.length;
      history.forEach(item => {
        const value = Number(item && item.score);
        if (Number.isFinite(value) && value >= 0 && value <= 100) {
          scoreTotal += value;
          scoredAttempts++;
        }
      });
      if (!history.length && Number.isFinite(Number(t.quizScore))) {
        scoreTotal += Number(t.quizScore);
        scoredAttempts++;
        attempts++;
      }
    });
    const total = rows.length || 100;
    const averageScore = scoredAttempts ? Math.round(scoreTotal / scoredAttempts) : 0;
    const metrics = [
      ["پروژه اول", p1, total, Math.round(p1 / total * 100)],
      ["پروژه دوم", p2, total, Math.round(p2 / total * 100)],
      ["تمرین‌ها", ex, total, Math.round(ex / total * 100)],
      ["آزمون‌های قبول‌شده", quizzes, total, Math.round(quizzes / total * 100)],
      ["تلاش‌های ثبت‌شده", attempts, attempts || 1, attempts ? 100 : 0],
      ["میانگین نمره آزمون‌ها", averageScore, 100, averageScore]
    ];
    const metricHtml = metrics.map(([label, value, max, barPercent]) =>
      '<article class="task-metric"><span>' + label + '</span><b>' + fa(value) + ' / ' + fa(max) + '</b><div class="task-metric-bar"><i style="width:' + Math.min(100, barPercent) + '%"></i></div></article>'
    ).join("");
    const listHtml = rows.map((lesson, index) => {
      const n = index + 1;
      const t = all[String(n)] || {};
      const completed = Boolean(t.projectOne && t.projectTwo && t.exercises && t.quizPassed);
      const marks = [t.projectOne, t.projectTwo, t.exercises, t.quizPassed].filter(Boolean).length;
      const status = completed ? "آماده تکمیل" : marks ? "در حال انجام" : "شروع‌نشده";
      const scoreInfo = Number.isFinite(Number(t.quizScore))
        ? '<small>آخرین نمره: ' + fa(Number(t.quizScore)) + ' از ۱۰۰ · تلاش‌های ثبت‌شده: ' + fa((Array.isArray(t.quizAttempts) ? t.quizAttempts.length : 0) || (t.quizScore !== undefined ? 1 : 0)) + '</small>'
        : '';
      return '<article class="task-progress-row"><div class="task-progress-main"><b>' + fa(n) + '. ' + escapeHtml(String(lesson[0] || ("درس " + n))) + '</b><small>' + status + ' · ' + fa(marks) + ' از ۴ شرط</small>' + scoreInfo + '</div><div class="task-progress-badges"><span class="' + (t.projectOne ? "is-done" : "") + '">پ۱</span><span class="' + (t.projectTwo ? "is-done" : "") + '">پ۲</span><span class="' + (t.exercises ? "is-done" : "") + '">تمرین</span><span class="' + (t.quizPassed ? "is-done" : "") + '">آزمون</span></div><button type="button" class="secondary-button task-open-lesson" data-open-task-lesson="' + n + '">رفتن به درس</button></article>';
    }).join("");
    root.innerHTML = '<div class="task-metrics-grid">' + metricHtml + '</div><div class="task-progress-list-heading"><h3>گزارش جزئی هر درس</h3><p>پ۱ و پ۲ یعنی دو پروژه؛ علامت سبز یعنی انجام آن مورد ثبت شده است.</p></div><div class="task-progress-list">' + listHtml + '</div>';
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[character]));
  }

  function mountRequirements(lessonNumber) {
    const content = document.getElementById("lessonContent");
    if (!content || content.querySelector("[data-task-gate]")) return;

    const completion = content.querySelector(".lesson-completion");
    const completeButton = content.querySelector("#completeDetailedLesson, #completeLesson");
    if (!completion || !completeButton) return;

    const saved = getLessonTaskSummary(lessonNumber);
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
    intro.textContent = "هر مورد را پس از انجام واقعی کار علامت بزن. این چک‌لیست خوداظهاری است؛ برنامه هنوز کد پروژه‌ها را به‌صورت خودکار نمره‌دهی نمی‌کند.";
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
    let quizPassed = Boolean(saved.quizPassed);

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
      renderProgressReport();
    }

    checklist.addEventListener("change", event => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || input.type !== "checkbox") return;
      writeTask(lessonNumber, input.dataset.taskKey, input.checked);
      refresh();
      if (typeof window.renderTaskProgressReport === "function") window.renderTaskProgressReport();
    });

    if (submitButton && typeof submitButton.onclick === "function") {
      const originalSubmit = submitButton.onclick;
      submitButton.onclick = async function (event) {
        await originalSubmit.call(this, event);
        const result = content.querySelector("#detailedQuizResult");
        const match = result && result.textContent.match(/نمره(?: تو)?:\s*(\d+)\s*از\s*۱۰۰|نمره(?: تو)?:\s*(\d+)\s*از\s*100/);
        if (match) {
          const score = Number(match[1] || match[2]);
          quizPassed = score >= 70;
          writeQuizResult(lessonNumber, score);
        } else {
          quizPassed = false;
        }
        refresh();
      };
    }

    // Replace the lesson's original completion handler so a passed quiz
    // remains usable after the page is refreshed or the lesson is reopened.
    completeButton.onclick = function () {
      const checks = Array.from(panel.querySelectorAll('input[type="checkbox"]'));
      const allDone = checks.length === items.length && checks.every(input => input.checked);
      if (!quizPassed || !allDone) {
        refresh();
        return;
      }
      if (!state.done.includes(lessonNumber)) state.done.push(lessonNumber);
      state.unlocked = Math.max(state.unlocked, Math.min(TOTAL_LESSONS, lessonNumber + 1));
      save();
      renderLessons();
      toast("درس " + fa(lessonNumber) + " تکمیل شد.");
      showPage("courses");
    };

    refresh();
  }

  const previousOpenLesson = window.openLesson;
  if (typeof previousOpenLesson !== "function") return;

  document.addEventListener("click", event => {
    const reportButton = event.target.closest("[data-open-task-lesson]");
    if (reportButton) {
      const number = Number(reportButton.getAttribute("data-open-task-lesson"));
      if (typeof window.openLesson === "function") window.openLesson(number);
    }
    if (event.target.closest('[data-page="progress"]')) {
      window.setTimeout(renderProgressReport, 0);
    }
  });
  window.addEventListener("storage", event => {
    if (event.key === STORAGE_KEY) renderProgressReport();
  });
  window.renderTaskProgressReport = renderProgressReport;
  window.setTimeout(renderProgressReport, 0);

  window.openLesson = function (lessonNumber) {
    const result = previousOpenLesson.apply(this, arguments);
    window.setTimeout(() => mountRequirements(Number(lessonNumber)), 0);
    return result;
  };
})();
