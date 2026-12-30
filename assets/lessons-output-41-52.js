/* تکمیل خروجی‌ها و مثال‌های قابل مشاهده درس‌های ۴۱ تا ۵۲ */
(function () {
"use strict";
const outputs = {
41: "<h3>خروجی اجرای main.py</h3><pre><code>25\nTrue</code></pre><p>تابع square عدد ۵ را در خودش ضرب می‌کند و ۲۵ برمی‌گرداند. تابع is_even باقی‌مانده تقسیم ۸ بر ۲ را بررسی می‌کند؛ چون باقی‌مانده صفر است، نتیجه True می‌شود. اگر فایل‌ها در پوشه‌های متفاوت باشند، مسیر واردسازی نیز باید درست تنظیم شود.</p>",
43: "<h3>خروجی اجرای main.py</h3><pre><code>Sara Ahmadi</code></pre><p>تابع clean_name ابتدا فاصله‌های ابتدا و انتهای متن را حذف می‌کند. سپس title حرف آغازین هر واژه را بزرگ می‌سازد. بنابراین متن ورودی با فاصله‌های اضافی به Sara Ahmadi تبدیل می‌شود.</p><h3>نکته درباره ساختار پوشه</h3><p>نام پوشه my_tools و فایل text_tools.py باید دقیقاً با مسیر دستور import هماهنگ باشد. فایل main.py را از پوشه‌ای اجرا کن که بسته my_tools در آن قابل دسترسی باشد.</p>",
45: "<h3>نمونه خروجی ماژول random</h3><p>خروجی این برنامه ثابت نیست، چون choice و randint انتخاب تصادفی انجام می‌دهند. یک اجرای احتمالی می‌تواند چنین باشد:</p><pre><code>Sara\n4</code></pre><p>نام می‌تواند Ali یا Sara یا Mina باشد. عدد نیز می‌تواند هر عدد صحیح از ۱ تا ۶ باشد؛ خود عددهای ۱ و ۶ هم امکان انتخاب دارند. برای آزمایش تکرارپذیر می‌توان پیش از انتخاب‌ها random.seed(10) گذاشت، اما برای کاربردهای امنیتی نباید از random استفاده کرد.</p>",
46: "<h3>ترتیب خروجی و زمان مکث</h3><pre><code>شروع\n(تقریباً دو ثانیه مکث)\nدو ثانیه گذشت</code></pre><p>عبارت داخل پرانتز توضیح زمان‌بندی است و خروجی واقعی برنامه نیست. برنامه ابتدا شروع را چاپ می‌کند، سپس در sleep(2) تقریباً دو ثانیه منتظر می‌ماند و بعد متن دوم را چاپ می‌کند.</p><h3>اندازه‌گیری زمان اجرای کد</h3><pre><code>import time\n\nstart = time.perf_counter()\ntotal = sum(range(1_000_001))\nelapsed = time.perf_counter() - start\nprint(\"Total:\", total)\nprint(\"Seconds:\", elapsed)</code></pre><p>perf_counter ساعت مناسبی برای سنجش فاصله زمانی است. مقدار Seconds با توجه به رایانه و وضعیت اجرای برنامه تغییر می‌کند؛ اما Total باید 500000500000 باشد.</p>",
52: "<h3>نمونه اجرای ورودی معتبر</h3><pre><code>یک عدد صحیح وارد کن: 24\nعدد ثبت شد: 24</code></pre><p>در این نمونه کاربر ۲۴ را وارد می‌کند. تبدیل int موفق می‌شود، پس پیام ثبت عدد نمایش داده می‌شود و break حلقه را پایان می‌دهد.</p><h3>نمونه اجرای ورودی نامعتبر و سپس معتبر</h3><pre><code>یک عدد صحیح وارد کن: abc\nاین ورودی عدد صحیح نیست؛ دوباره تلاش کن.\nیک عدد صحیح وارد کن: 24\nعدد ثبت شد: 24</code></pre><p>در تلاش نخست int نمی‌تواند abc را به عدد صحیح تبدیل کند و ValueError رخ می‌دهد. continue باعث می‌شود حلقه دوباره از input آغاز شود. در تلاش دوم تبدیل موفق است.</p>"
};
const previousOpenLesson = window.openLesson;
if (typeof previousOpenLesson === "function") {
  window.openLesson = function(number) {
    previousOpenLesson(number);
    const html = outputs[Number(number)];
    const target = document.getElementById("lessonContent");
    if (!html || !target) return;
    const section = document.createElement("section");
    section.className = "lesson-depth-supplement";
    section.innerHTML = html;
    target.appendChild(section);
  };
}
})();