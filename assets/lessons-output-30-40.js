/* خروجی‌ها و تشریح تکمیلی درس‌های ۳۳ تا ۳۸ */
(function () {
"use strict";
const outputs = {
33: "<h3>تکمیل خروجی مثال Set</h3><pre><code>5\n3\nTrue</code></pre><p>عدد ۵ تعداد همه نام‌های فهرست است. عدد ۳ تعداد نام‌های یکتاست. پس از افزودن Omid و حذف Ali، نام Sara هنوز در مجموعه وجود دارد؛ بنابراین نتیجه بررسی عضویت True است. ترتیب اعضای Set در این مثال چاپ نشده و نباید برای آن ترتیب ثابتی فرض کرد.</p>",
34: "<h3>نمونه‌ای از خروجی عملیات مجموعه‌ها</h3><p>چون Set ترتیب ثابتی برای نمایش ندارد، ممکن است ترتیب نام‌ها در خروجی رایانه شما متفاوت باشد. محتوای چهار نتیجه چنین است:</p><pre><code>اجتماع: Ali, Sara, Mina, Omid\nاشتراک: Sara\nتفاضل گروه Python: Ali, Mina\nتفاضل متقارن: Ali, Mina, Omid</code></pre><p>علامت | همه اعضای دو گروه را بدون تکرار می‌گیرد. علامت & فقط عضو مشترک را می‌دهد. علامت - اعضای گروه نخست را که در گروه دوم نیستند نگه می‌دارد. علامت ^ اعضایی را می‌دهد که فقط در یکی از دو گروه حضور دارند.</p><p>برای دیدن خروجی مرتب و قابل مقایسه، می‌توانی به‌جای چاپ مستقیم مجموعه از sorted استفاده کنی؛ برای نمونه print(sorted(python_students | ai_students)).</p>",
36: "<h3>خروجی کامل مثال‌های Scope</h3><pre><code>داخل تابع\nبیرون تابع\nPython\n105.0</code></pre><p>تابع نخست متغیر محلی message را چاپ می‌کند؛ پس از پایان تابع، print بیرونی مقدار جداگانه message را نشان می‌دهد. تابع inner متغیر topic را از تابع بیرونی می‌خواند. در مثال پایانی، مالیات ۵ درصدِ ۱۰۰ برابر ۵ است و قیمت نهایی ۱۰۵٫۰ برگردانده می‌شود.</p>",
37: "<h3>خروجی اجرای مثال‌های تابع</h3><pre><code>80.0\n85.0\nهمه بررسی‌ها موفق بود</code></pre><p>میانگین ۸۰، ۹۰ و ۷۰ برابر ۸۰٫۰ است. در مثال دوم، نمره‌های معتبر ۸۰ و ۹۰ هستند؛ ۱۱۰ و منفی ۲ کنار گذاشته می‌شوند، پس میانگین ۸۵٫۰ می‌شود. سه دستور assert نیز درست هستند و در نتیجه پیام موفقیت چاپ می‌شود.</p>",
38: "<h3>خروجی مثال پیدا کردن بزرگ‌ترین عدد</h3><pre><code>9</code></pre><p>ابتدا largest برابر ۴ می‌شود. سپس ۹ از ۴ بزرگ‌تر است و مقدار largest به ۹ تغییر می‌کند. عددهای ۲ و ۷ از ۹ بزرگ‌تر نیستند؛ پس مقدار نهایی ۹ برگردانده می‌شود. اگر فهرست خالی باشد، تابع به‌جای دسترسی به عضو نخست، ValueError ایجاد می‌کند.</p>"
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