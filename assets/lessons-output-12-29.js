/* نمایش خروجی‌های قابل انتظار برای درس‌های ۱۳، ۱۶، ۲۰، ۲۳، ۲۸ و ۲۹ */
(function () {
"use strict";
const outputs = {
13: "<h3>خروجی اجرای مثال‌ها</h3><pre><code>Mina\nنامشخص\n{'name': 'Mina', 'age': 20, 'city': 'Herat'}\nMina 90\nAli 78\nSara 85\nMina\nAli\nSara\n90</code></pre><p>دو خط نخست نام دانشجو و مقدار پیش‌فرض شهر را نشان می‌دهند. سپس دیکشنری پس از افزودن city، تغییر age و حذف active چاپ می‌شود. در پیمایش نخست، نام و نمره هر دانشجو در یک خط می‌آید؛ پیمایش دوم فقط کلیدها را چاپ می‌کند. عدد آخر نمره دانشجوی S01 است.</p>",
16: "<h3>خروجی اجرای حلقه نخست</h3><pre><code>1\n2\n3\n4\n5</code></pre><p>حلقه در هر دور یک عدد چاپ می‌کند. وقتی number به ۶ برسد، شرط number &lt;= 5 نادرست می‌شود و حلقه پایان می‌یابد.</p><h3>نمونه خروجی ورودی معتبر</h3><pre><code>یک عدد صحیح وارد کن: 7\nعدد ثبت‌شده: 7</code></pre><p>در این نمونه، کاربر عدد ۷ را وارد کرده است؛ isdigit مقدار True می‌دهد، int متن را به عدد تبدیل می‌کند و break حلقه را متوقف می‌سازد. اگر ورودی نامعتبر باشد، پیام خطا نمایش داده و پرسش تکرار می‌شود.</p>",
20: "<h3>خروجی حلقه‌های تو در تو</h3><p>مثال نخست شش خط زیر را چاپ می‌کند:</p><pre><code>row 1 column 1\nrow 1 column 2\nrow 2 column 1\nrow 2 column 2\nrow 3 column 1\nrow 3 column 2</code></pre><p>خروجی جدول ضرب مثال دوم:</p><pre><code>1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n---\n2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n---\n3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n---</code></pre><p>خروجی مثال سوم:</p><pre><code>1 2\n1 3\n2 3</code></pre><p>زوج‌هایی چاپ می‌شوند که مقدار first از second کوچک‌تر باشد؛ بنابراین زوج‌های معکوس و زوج‌های برابر حذف می‌شوند.</p>",
23: "<h3>خروجی مثال‌های متد رشته</h3><pre><code>python programming\n  PYTHON PROGRAMMING  \n  python programming  \n  Python programming  \nTrue\nTrue\nTrue\nMina 19 Software</code></pre><p>سه مقدار بولی به‌ترتیب نتیجه startswith، endswith و بررسی پسوند پس از lower هستند. خط آخر نتیجه جداکردن متن با split و تبدیل سن با int است. توجه کن capitalize در این مثال به‌دلیل وجود فاصله در ابتدای رشته، حرف نخست را تغییر نمی‌دهد.</p>",
28: "<h3>خروجی مرتب‌سازی و کپی</h3><pre><code>[70, 95, 60, 82]\n[60, 70, 82, 95]\n[95, 82, 70, 60]\n['Ali', 'Mina', 'Sara']\nNone\n[10, 20, 30]\n[10, 20, 30, 40]\nMina 95\nAli 80</code></pre><p>سه خط نخست به‌ترتیب فهرست اصلی، نسخه صعودی و نسخه نزولی هستند. پس از sort، نام‌ها در همان فهرست مرتب می‌شوند و result برابر None است. کپی اصلی بدون تغییر می‌ماند، درحالی‌که copy_one عضو ۴۰ را می‌گیرد. مرتب‌سازی دانشجویان نیز نمره ۹۵ را پیش از ۸۰ قرار می‌دهد.</p>",
29: "<h3>خروجی Tuple و Set</h3><pre><code>34.35\nTrue\n2\nTrue\nTrue</code></pre><p>Tuple مقدار نخست مختصات را با اندیس صفر برمی‌گرداند. Set مقدار تکراری python را فقط یک‌بار نگه می‌دارد؛ بنابراین تعداد اعضای آن ۲ است. دو بررسی عضویت در فهرست و مجموعه نیز هر دو True هستند. ترتیب نمایش اعضای Set را نباید ثابت فرض کرد.</p>"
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